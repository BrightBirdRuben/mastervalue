import { leesToken } from "@/src/lib/token";
import { eenmaligGebruikt } from "@/src/lib/opslag";
import { zetKlantSessie } from "@/src/lib/klant";

export async function GET(req) {
  const u = new URL(req.url);
  const d = leesToken(u.searchParams.get("t"), "login");
  const naar = (p) => Response.redirect(new URL(p, req.url), 303);
  if (!d?.e || !d.n) return naar("/mijn-value-scan/?link=verlopen");
  if (await eenmaligGebruikt(d.n, 8 * 24 * 3600)) return naar("/mijn-value-scan/?link=gebruikt");
  await zetKlantSessie(d.e);
  const terug = u.searchParams.get("terug");
  return naar(terug && /^\/(volledig|mijn-value-scan)\/[A-Za-z0-9_\-/]*$/.test(terug) ? terug : "/mijn-value-scan/");
}
