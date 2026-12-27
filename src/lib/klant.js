// Persoonlijke ruimte: inloggen met een link per e-mail, en wie welk dossier mag openen.
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { maakToken, leesToken } from "./token";
import { isBeheerder } from "./beheer-auth";

const COOKIE = "mv_klant";
const DAGEN = 30;

export const normEmail = (e) => String(e || "").trim().toLowerCase();

export function maakInloglink(origin, email, uren = 0.25) {
  const t = maakToken({ s: "login", e: normEmail(email), n: crypto.randomBytes(9).toString("base64url") }, uren);
  return `${origin}/api/inloggen/bevestig/?t=${t}`;
}

export async function zetKlantSessie(email) {
  const c = await cookies();
  c.set(COOKIE, maakToken({ s: "sessie", e: normEmail(email) }, DAGEN * 24), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: DAGEN * 24 * 3600,
  });
}

export async function wisKlantSessie() {
  (await cookies()).delete(COOKIE);
}

export async function huidigeKlant() {
  const v = (await cookies()).get(COOKIE)?.value;
  const d = v ? leesToken(v, "sessie") : null;
  return d?.e || null;
}

export const toegangActief = (scan) => !scan?.toegangTot || new Date(scan.toegangTot) > new Date();

// Klant (eigen dossier, toegang niet verlopen) of beheerder.
export async function magDossier(scan, { schrijven = false } = {}) {
  if (!scan) return false;
  if (await isBeheerder()) return true;
  const e = await huidigeKlant();
  if (!e || !scan.email || normEmail(scan.email) !== e) return false;
  if (schrijven && !toegangActief(scan)) return false;
  return true;
}
