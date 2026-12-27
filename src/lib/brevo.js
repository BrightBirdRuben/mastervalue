// Brevo: contacten en transactionele mails. Elke functie geeft { ok, status } terug
// en controleert het HTTP-antwoord, zodat een fout van Brevo nooit als succes telt.
const BREVO = process.env.BREVO_API_URL || "https://api.brevo.com/v3"; // BREVO_API_URL alleen voor tests

export function esc(s) {
  return String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

export const brevoKlaar = () => Boolean(process.env.BREVO_API_KEY && process.env.SENDER_EMAIL);

async function oproep(pad, body) {
  let r;
  try {
    r = await fetch(`${BREVO}${pad}`, {
      method: "POST",
      headers: { "api-key": process.env.BREVO_API_KEY, "Content-Type": "application/json", accept: "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });
  } catch (e) {
    console.error(`Brevo ${pad}: niet bereikbaar (${e.name})`);
    return { ok: false, status: 0 };
  }
  if (!r.ok) {
    // Alleen status en foutcode loggen, nooit persoonsgegevens.
    let code = "";
    try { code = (await r.json()).code || ""; } catch {}
    console.error(`Brevo ${pad}: status ${r.status} ${code}`);
  }
  return { ok: r.ok, status: r.status };
}

const lijst = (naam) => (process.env[naam] ? [Number(process.env[naam])] : []);

// Contact aanmaken of bijwerken en op de gevraagde lijsten zetten.
// Bestaat een eigen attribuut (nog) niet in Brevo, dan volgt een tweede poging met alleen de naam,
// zodat het contact toch op de lijst komt.
export async function bewaarContact({ email, naam, lijsten = [], attributen = {} }) {
  const listIds = lijsten.flatMap(lijst);
  const basis = { email, updateEnabled: true, ...(listIds.length ? { listIds } : {}) };
  const voornaam = naam ? { FIRSTNAME: naam } : {};
  const r = await oproep("/contacts", { ...basis, attributes: { ...voornaam, ...attributen } });
  if (r.ok || r.status !== 400 || !Object.keys(attributen).length) return r;
  return oproep("/contacts", { ...basis, attributes: voornaam });
}

export function stuurMail({ aan, naam, onderwerp, html, antwoordAan, tags }) {
  return oproep("/smtp/email", {
    sender: { email: process.env.SENDER_EMAIL, name: "MASTER VALUE" },
    to: [{ email: aan, ...(naam ? { name: naam } : {}) }],
    ...(antwoordAan ? { replyTo: antwoordAan } : {}),
    subject: onderwerp,
    htmlContent: html,
    ...(tags ? { tags } : {}),
  });
}

// Eenvoudige, rustige mail in de huisstijl.
export function mailOpmaak({ aanhef, alineas = [], knop, naKnop = [] }) {
  const p = (t) => `<p style="margin:0 0 14px;font:15px/1.6 Arial,sans-serif;color:#2c2c2c">${t}</p>`;
  return `<!doctype html><html lang="nl"><body style="margin:0;background:#f5f2eb;padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fffdf8;border:1px solid #e8dfc9;border-radius:10px">
<tr><td style="padding:22px 28px;border-bottom:1px solid #e8dfc9;font:bold 12px Arial,sans-serif;letter-spacing:.16em;color:#2c2c2c">MASTER <span style="color:#9a7b32">VALUE</span></td></tr>
<tr><td style="padding:26px 28px 10px">
${p(aanhef)}${alineas.map(p).join("")}
${knop ? `<p style="margin:22px 0"><a href="${esc(knop.url)}" style="display:inline-block;background:#2c2c2c;color:#ffffff;text-decoration:none;font:bold 15px Arial,sans-serif;padding:13px 22px;border-radius:6px">${esc(knop.tekst)}</a></p>` : ""}
${naKnop.map(p).join("")}
${p("Ruben De Ruyck<br>MASTER VALUE")}
</td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #e8dfc9;font:12px/1.5 Arial,sans-serif;color:#6b6760">RC2 BV · Aimé Behaeghestraat 15, 8870 Kachtem · BE0469.155.841 · <a href="https://www.mastervalue.be/privacy/" style="color:#70551e">Privacy</a></td></tr>
</table></td></tr></table></body></html>`;
}

// Interne melding naar MASTER VALUE (gebruikt door de volledige scan).
export async function stuurMelding({ onderwerp, html, antwoordAan }) {
  if (!brevoKlaar() || !process.env.NOTIFY_EMAIL) {
    console.error("Melding niet verstuurd: Brevo of NOTIFY_EMAIL ontbreekt.");
    return false;
  }
  const r = await stuurMail({ aan: process.env.NOTIFY_EMAIL, onderwerp, html, antwoordAan });
  return r.ok;
}
