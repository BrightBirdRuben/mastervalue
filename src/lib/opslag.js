// Opslag van de volledige scans.
// Op Vercel: Upstash Redis via de REST-API (variabelen KV_REST_API_URL en KV_REST_API_TOKEN,
// of UPSTASH_REDIS_REST_URL en UPSTASH_REDIS_REST_TOKEN). Lokaal zonder die variabelen: een JSON-bestand.
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const LOKAAL = path.join(process.env.LOCAL_STORE_DIR || "/tmp", "master-value-scans.json");

export const heeftDatabase = Boolean(URL_ && TOKEN);

async function redis(...cmd) {
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`Database-fout ${r.status}`);
  return (await r.json()).result;
}

async function leesLokaal() {
  try {
    return JSON.parse(await fs.readFile(LOKAAL, "utf8"));
  } catch {
    return {};
  }
}
async function schrijfLokaal(alles) {
  await fs.writeFile(LOKAAL, JSON.stringify(alles));
}

export function nieuwToken() {
  return crypto.randomBytes(12).toString("base64url");
}

export function geldigToken(t) {
  return typeof t === "string" && /^[A-Za-z0-9_-]{12,40}$/.test(t);
}

export async function haalScan(token) {
  if (!geldigToken(token)) return null;
  if (heeftDatabase) {
    const v = await redis("GET", `scan:${token}`);
    return v ? JSON.parse(v) : null;
  }
  return (await leesLokaal())[token] || null;
}

export async function bewaarScan(scan) {
  scan.bijgewerkt = new Date().toISOString();
  if (heeftDatabase) {
    await redis("SET", `scan:${scan.token}`, JSON.stringify(scan));
    await redis("SADD", "scans", scan.token);
    return scan;
  }
  const alles = await leesLokaal();
  alles[scan.token] = scan;
  await schrijfLokaal(alles);
  return scan;
}

export async function alleScans() {
  if (heeftDatabase) {
    const tokens = (await redis("SMEMBERS", "scans")) || [];
    if (!tokens.length) return [];
    const waarden = await redis("MGET", ...tokens.map((t) => `scan:${t}`));
    return waarden.filter(Boolean).map((v) => JSON.parse(v));
  }
  return Object.values(await leesLokaal());
}

export async function verwijderScan(token) {
  if (!geldigToken(token)) return;
  if (heeftDatabase) {
    await redis("DEL", `scan:${token}`);
    await redis("SREM", "scans", token);
    return;
  }
  const alles = await leesLokaal();
  delete alles[token];
  await schrijfLokaal(alles);
}

// ---------- Bestellingen, klanten en inloggen ----------
const EXTRA = path.join(process.env.LOCAL_STORE_DIR || "/tmp", "master-value-extra.json");
async function leesExtra() {
  try { return JSON.parse(await fs.readFile(EXTRA, "utf8")); } catch { return { kv: {}, sets: {} }; }
}
async function schrijfExtra(x) { await fs.writeFile(EXTRA, JSON.stringify(x)); }

async function kvGet(k) {
  if (heeftDatabase) { const v = await redis("GET", k); return v ? JSON.parse(v) : null; }
  return (await leesExtra()).kv[k] ?? null;
}
async function kvSet(k, v) {
  if (heeftDatabase) return redis("SET", k, JSON.stringify(v));
  const x = await leesExtra(); x.kv[k] = v; await schrijfExtra(x);
}
async function sAdd(k, lid) {
  if (heeftDatabase) return redis("SADD", k, lid);
  const x = await leesExtra(); x.sets[k] = [...new Set([...(x.sets[k] || []), lid])]; await schrijfExtra(x);
}
async function sMembers(k) {
  if (heeftDatabase) return (await redis("SMEMBERS", k)) || [];
  return (await leesExtra()).sets[k] || [];
}

const sleutelEmail = (e) => String(e || "").trim().toLowerCase();

export async function bewaarBestelling(b) {
  b.bijgewerkt = new Date().toISOString();
  await kvSet(`bestelling:${b.nr}`, b);
  await sAdd("bestellingen", b.nr);
  return b;
}
export const haalBestelling = (nr) => (/^MV-\d{8}-[0-9A-F]{4}$/.test(nr || "") ? kvGet(`bestelling:${nr}`) : null);
export async function alleBestellingen() {
  const nrs = await sMembers("bestellingen");
  const lijst = await Promise.all(nrs.map((n) => kvGet(`bestelling:${n}`)));
  return lijst.filter(Boolean);
}

// Welke dossiers horen bij een e-mailadres
export const koppelKlant = (email, token) => sAdd(`klant:${sleutelEmail(email)}`, token);
export const dossiersVanKlant = (email) => sMembers(`klant:${sleutelEmail(email)}`);

// Een inloglink mag maar één keer gebruikt worden.
export async function eenmaligGebruikt(nonce, seconden) {
  if (heeftDatabase) return (await redis("SET", `login:${nonce}`, "1", "NX", "EX", String(seconden))) === null;
  const x = await leesExtra();
  if (x.kv[`login:${nonce}`]) return true;
  x.kv[`login:${nonce}`] = 1; await schrijfExtra(x); return false;
}

// Slot om te voorkomen dat twee meldingen tegelijk dezelfde bestelling verwerken (SET NX EX).
export async function neemSlot(naam, seconden = 60) {
  if (heeftDatabase) return (await redis("SET", `slot:${naam}`, "1", "NX", "EX", String(seconden))) === "OK";
  const x = await leesExtra();
  const nu = Date.now(), k = `slot:${naam}`;
  if (x.kv[k] && x.kv[k] > nu) return false;
  x.kv[k] = nu + seconden * 1000; await schrijfExtra(x); return true;
}
export async function geefSlotVrij(naam) {
  if (heeftDatabase) return redis("DEL", `slot:${naam}`);
  const x = await leesExtra(); delete x.kv[`slot:${naam}`]; await schrijfExtra(x);
}

// Alleen voor testbestellingen: volledig wissen.
export async function verwijderBestelling(nr) {
  if (!/^MV-\d{8}-[0-9A-F]{4}$/.test(nr || "")) return;
  if (heeftDatabase) { await redis("DEL", `bestelling:${nr}`); await redis("SREM", "bestellingen", nr); return; }
  const x = await leesExtra(); delete x.kv[`bestelling:${nr}`]; x.sets.bestellingen = (x.sets.bestellingen || []).filter((n) => n !== nr); await schrijfExtra(x);
}

// Een dossier loskoppelen van een klant (bij het wissen van een testbestelling).
export async function ontkoppelKlant(email, token) {
  const k = `klant:${sleutelEmail(email)}`;
  if (heeftDatabase) return redis("SREM", k, token);
  const x = await leesExtra(); x.sets[k] = (x.sets[k] || []).filter((t) => t !== token); await schrijfExtra(x);
}
