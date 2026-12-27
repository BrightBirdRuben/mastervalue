import { wisKlantSessie } from "@/src/lib/klant";
export async function POST(req) {
  await wisKlantSessie();
  return Response.redirect(new URL("/mijn-value-scan/?afgemeld=1", req.url), 303);
}
