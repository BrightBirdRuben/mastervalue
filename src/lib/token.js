// Versleutelde, tijdelijk geldige tokens voor bevestigings- en downloadlinks.
// Geen database nodig: de inhoud zit versleuteld in de link (AES-256-GCM) en is
// onleesbaar en onvervalsbaar zonder TOKEN_SECRET. Persoonsgegevens staan dus
// nooit leesbaar in een URL.
import crypto from "node:crypto";

function sleutel() {
  const geheim = process.env.TOKEN_SECRET;
  if (!geheim || geheim.length < 24) throw new Error("TOKEN_SECRET ontbreekt of is te kort (minstens 24 tekens).");
  return crypto.createHash("sha256").update(geheim).digest();
}

export function maakToken(inhoud, geldigUren) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", sleutel(), iv);
  const data = JSON.stringify({ ...inhoud, exp: Date.now() + geldigUren * 3600 * 1000 });
  const versleuteld = Buffer.concat([c.update(data, "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), versleuteld]).toString("base64url");
}

export function leesToken(token, soort) {
  try {
    const buf = Buffer.from(String(token || ""), "base64url");
    if (buf.length < 29) return null;
    const d = crypto.createDecipheriv("aes-256-gcm", sleutel(), buf.subarray(0, 12));
    d.setAuthTag(buf.subarray(12, 28));
    const data = JSON.parse(Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString("utf8"));
    if (!data.exp || data.exp < Date.now()) return null;
    if (soort && data.s !== soort) return null;
    return data;
  } catch {
    return null;
  }
}
