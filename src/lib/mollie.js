// Mollie: betalingen voor Value Scan Compleet.
// MOLLIE_API_KEY = test_... (testmodus: alleen de aangemelde beheerder gaat langs Mollie) of live_... (iedereen).
// MOLLIE_API_URL alleen voor lokale tests met een nagebootste Mollie.
const API = (process.env.MOLLIE_API_URL || "https://api.mollie.com/v2").replace(/\/$/, "");

export const mollieSleutel = () => String(process.env.MOLLIE_API_KEY || "").trim();

// "live", "test", "fout" (iets ingevuld, maar geen geldige sleutel) of "uit" (niets ingevuld)
export function mollieModus() {
  const k = mollieSleutel();
  if (!k) return "uit";
  if (/^live_[A-Za-z0-9]{20,}$/.test(k)) return "live";
  if (/^test_[A-Za-z0-9]{20,}$/.test(k)) return "test";
  return "fout";
}

async function oproep(pad, opties = {}) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 15000);
  try {
    const r = await fetch(`${API}${pad}`, {
      ...opties,
      headers: { Authorization: `Bearer ${mollieSleutel()}`, "Content-Type": "application/json", ...(opties.headers || {}) },
      cache: "no-store",
      signal: ctl.signal,
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(`Mollie ${r.status}: ${j.detail || j.title || "onbekende fout"}`), { status: r.status });
    return j;
  } finally {
    clearTimeout(t);
  }
}

// Bedrag altijd incl. btw, als tekst met twee decimalen ("598.95").
export const mollieBedrag = (n) => (Math.round(Number(n) * 100) / 100).toFixed(2);

export function maakBetaling({ nr, bedragIncl, omschrijving, redirectUrl, webhookUrl }) {
  return oproep("/payments", {
    method: "POST",
    body: JSON.stringify({
      amount: { currency: "EUR", value: mollieBedrag(bedragIncl) },
      description: omschrijving,
      redirectUrl,
      webhookUrl,
      locale: "nl_BE",
      metadata: { bestelling: nr },
    }),
  });
}

export const haalBetaling = (id) => {
  if (!/^tr_[A-Za-z0-9]+$/.test(id || "")) throw new Error("Ongeldig betalings-ID");
  return oproep(`/payments/${id}`);
};
