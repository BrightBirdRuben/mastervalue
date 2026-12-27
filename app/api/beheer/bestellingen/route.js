import { isBeheerder } from "@/src/lib/beheer-auth";
import { alleBestellingen } from "@/src/lib/opslag";
export const dynamic = "force-dynamic";
export async function GET() {
  if (!(await isBeheerder())) return Response.json({ fout: "Niet aangemeld" }, { status: 401 });
  const lijst = (await alleBestellingen()).sort((a, b) => (b.aangemaakt || "").localeCompare(a.aangemaakt || ""));
  return Response.json({ bestellingen: lijst });
}
