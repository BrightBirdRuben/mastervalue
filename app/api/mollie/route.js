// Webhook van Mollie. Mollie stuurt alleen een id; de status vragen we altijd zelf op.
// In Mollie: https://www.mastervalue.be/api/mollie/ (met schuine streep, anders volgt een doorverwijzing).
import { haalBetaling, mollieModus } from "@/src/lib/mollie";
import { verwerkBetaling } from "@/src/lib/betaling";
import { haalBestelling } from "@/src/lib/opslag";

export const dynamic = "force-dynamic";

export async function POST(req) {
  let id = "";
  try {
    const t = await req.text();
    id = new URLSearchParams(t).get("id") || (t.startsWith("{") ? JSON.parse(t).id : "");
  } catch {}
  if (!/^tr_[A-Za-z0-9]+$/.test(id) || mollieModus() === "uit" || mollieModus() === "fout") return new Response("ok");
  try {
    const p = await haalBetaling(id);
    const nr = p.metadata?.bestelling;
    const b = await haalBestelling(nr);
    if (!b || b.mollieId !== id) return new Response("ok"); // onbekende betaling: niets doen
    await verwerkBetaling(nr, p);
    return new Response("ok");
  } catch (e) {
    if (e.status === 404) return new Response("ok"); // betaling bestaat niet bij Mollie: niets doen
    console.error("Mollie-webhook", id, e.message);
    return new Response("fout", { status: 500 }); // Mollie probeert later opnieuw
  }
}
