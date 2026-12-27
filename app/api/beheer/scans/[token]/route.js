import { isBeheerder } from "@/src/lib/beheer-auth";
import { haalScan, bewaarScan, verwijderScan, koppelKlant } from "@/src/lib/opslag";
import { schoonValidatie, schoonTeksten, geldigKopertype } from "@/src/lib/scan-validatie";

export const dynamic = "force-dynamic";

export async function GET(_req, { params }) {
  if (!(await isBeheerder())) return Response.json({ fout: "Niet aangemeld" }, { status: 401 });
  const { token } = await params;
  const scan = await haalScan(token);
  if (!scan) return Response.json({ fout: "Niet gevonden" }, { status: 404 });
  return Response.json(scan);
}

export async function PATCH(req, { params }) {
  if (!(await isBeheerder())) return Response.json({ fout: "Niet aangemeld" }, { status: 401 });
  const { token } = await params;
  const scan = await haalScan(token);
  if (!scan) return Response.json({ fout: "Niet gevonden" }, { status: 404 });
  const b = await req.json().catch(() => ({}));
  if (b.validatie) scan.validatie = { ...scan.validatie, ...schoonValidatie(b.validatie) };
  if (b.notities) scan.notities = { ...scan.notities, ...schoonTeksten(b.notities) };
  if ("kopertype" in b && geldigKopertype(b.kopertype)) scan.kopertype = b.kopertype || null;
  if (["open", "ingediend", "gevalideerd"].includes(b.status)) scan.status = b.status;
  if (typeof b.rapportVrijgegeven === "boolean") scan.rapportVrijgegeven = b.rapportVrijgegeven;
  for (const k of ["bedrijf", "contactnaam", "email"]) if (typeof b[k] === "string") scan[k] = b[k].trim().slice(0, 200);
  if (typeof b.email === "string" && scan.email) { scan.email = scan.email.toLowerCase(); await koppelKlant(scan.email, scan.token); }
  if (["compleet", "expert"].includes(b.product)) scan.product = b.product;
  if (b.toegangTot === null || b.toegangTot === "") delete scan.toegangTot;
  else if (typeof b.toegangTot === "string" && !isNaN(Date.parse(b.toegangTot))) scan.toegangTot = new Date(b.toegangTot).toISOString();
  if (b.verlengMaanden === 12) {
    const basis = scan.toegangTot && new Date(scan.toegangTot) > new Date() ? new Date(scan.toegangTot) : new Date();
    basis.setMonth(basis.getMonth() + 12); scan.toegangTot = basis.toISOString();
  }
  if (b.intrekken === true) scan.toegangTot = new Date().toISOString();
  await bewaarScan(scan);
  return Response.json({ ok: true });
}

export async function DELETE(_req, { params }) {
  if (!(await isBeheerder())) return Response.json({ fout: "Niet aangemeld" }, { status: 401 });
  const { token } = await params;
  await verwijderScan(token);
  return Response.json({ ok: true });
}
