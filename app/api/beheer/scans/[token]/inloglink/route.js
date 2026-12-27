import { isBeheerder } from "@/src/lib/beheer-auth";
import { haalScan, bewaarScan } from "@/src/lib/opslag";
import { stuurWelkom } from "@/src/lib/toegang";
export const dynamic = "force-dynamic";
export async function POST(req, { params }) {
  if (!(await isBeheerder())) return Response.json({ fout: "Niet aangemeld" }, { status: 401 });
  const { token } = await params;
  const scan = await haalScan(token);
  if (!scan?.email) return Response.json({ fout: "Dit dossier heeft geen e-mailadres." }, { status: 400 });
  if (!scan.toegangTot) { const d = new Date(); d.setMonth(d.getMonth() + 12); scan.toegangTot = d.toISOString(); await bewaarScan(scan); }
  const r = await stuurWelkom(scan, new URL(req.url).origin);
  return Response.json(r.ok ? { ok: true } : { fout: "De mail kon niet vertrekken." }, { status: r.ok ? 200 : 502 });
}
