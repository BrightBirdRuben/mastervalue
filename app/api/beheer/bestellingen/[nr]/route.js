import { isBeheerder } from "@/src/lib/beheer-auth";
import { haalBestelling, bewaarBestelling, verwijderBestelling, haalScan, verwijderScan, ontkoppelKlant } from "@/src/lib/opslag";
import { geefToegang } from "@/src/lib/toegang";
export const dynamic = "force-dynamic";
export async function POST(req, { params }) {
  if (!(await isBeheerder())) return Response.json({ fout: "Niet aangemeld" }, { status: 401 });
  const { nr } = await params;
  const { actie } = await req.json().catch(() => ({}));
  if (actie === "betaald") {
    const r = await geefToegang(nr, new URL(req.url).origin);
    return Response.json(r, { status: r.fout ? 404 : 200 });
  }
  if (actie === "geannuleerd" || actie === "open") {
    const b = await haalBestelling(nr);
    if (!b) return Response.json({ fout: "Niet gevonden" }, { status: 404 });
    b.status = actie;
    await bewaarBestelling(b);
    return Response.json({ ok: true });
  }
  return Response.json({ fout: "Onbekende actie" }, { status: 400 });
}

// Alleen testbestellingen mogen gewist worden, samen met hun testdossier.
export async function DELETE(req, { params }) {
  if (!(await isBeheerder())) return Response.json({ fout: "Niet aangemeld" }, { status: 401 });
  const { nr } = await params;
  const b = await haalBestelling(nr);
  if (!b) return Response.json({ fout: "Niet gevonden" }, { status: 404 });
  if (!b.test) return Response.json({ fout: "Alleen testbestellingen kunnen gewist worden." }, { status: 400 });
  if (b.token) {
    const s = await haalScan(b.token);
    if (s?.test) { await verwijderScan(b.token); await ontkoppelKlant(s.email, b.token); }
  }
  await verwijderBestelling(nr);
  return Response.json({ ok: true });
}
