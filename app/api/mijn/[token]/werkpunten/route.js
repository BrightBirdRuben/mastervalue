// Opvolging van werkpunten in Mijn Value Scan.
import { haalScan, bewaarScan } from "@/src/lib/opslag";
import { magDossier, toegangActief } from "@/src/lib/klant";
import { alleWerkpunten } from "@/src/data/volledig-config";

export const dynamic = "force-dynamic";
const WP = new Set(alleWerkpunten.map((w) => w.id));
const STATUS = ["open", "bezig", "klaar"];

export async function GET(_req, { params }) {
  const { token } = await params;
  const scan = await haalScan(token);
  if (!(await magDossier(scan))) return Response.json({ fout: "Meld u aan.", aanmelden: true }, { status: 401 });
  return Response.json({
    bedrijf: scan.bedrijf, product: scan.product || "expert", status: scan.status, toegangTot: scan.toegangTot || null,
    toegangActief: toegangActief(scan), sector: scan.antwoorden?.P1 || null, scores: scan.scores || {},
    validatie: scan.rapportVrijgegeven ? scan.validatie || {} : {}, werkpunten: scan.werkpunten || {},
  });
}

export async function PUT(req, { params }) {
  const { token } = await params;
  const scan = await haalScan(token);
  if (!(await magDossier(scan, { schrijven: true }))) return Response.json({ fout: "Uw sessie of toegang is verlopen.", aanmelden: true }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const t = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");
  scan.werkpunten = scan.werkpunten || {};
  for (const [id, w] of Object.entries(b.werkpunten || {})) {
    if (!WP.has(id) || typeof w !== "object" || !w) continue;
    scan.werkpunten[id] = {
      status: STATUS.includes(w.status) ? w.status : "open",
      wie: t(w.wie, 120),
      deadline: /^\d{4}-\d{2}-\d{2}$/.test(w.deadline || "") ? w.deadline : "",
      notitie: t(w.notitie, 2000),
      bewijs: w.bewijs === true,
      bijgewerkt: new Date().toISOString(),
    };
  }
  await bewaarScan(scan);
  return Response.json({ ok: true });
}
