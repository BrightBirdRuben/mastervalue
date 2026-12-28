// Bestanden uit /private in stukken versturen: Vercel weigert antwoorden boven 4,5 MB die in één keer vertrekken.
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";

export async function stuurBestand(relatief, naam, type) {
  const pad = path.join(process.cwd(), "private", relatief);
  await stat(pad); // gooit een fout als het bestand ontbreekt
  return new Response(Readable.toWeb(createReadStream(pad)), {
    headers: {
      "Content-Type": type,
      "Content-Disposition": `attachment; filename="${naam}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
