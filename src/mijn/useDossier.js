"use client";
// Gedeelde gegevens voor de tools in Mijn Value Scan (werkpunten, jaarplan, bewijsmap).
import { useEffect, useMemo, useState } from "react";
import { vDomeinen, WEET_NIET } from "@/src/data/volledig-config";
import { geldt } from "@/src/lib/volledig-scoring";
import ACTIES from "@/src/data/acties.json";

export function useDossier(token) {
  const [d, setD] = useState(null);
  const [fout, setFout] = useState("");
  useEffect(() => {
    fetch(`/api/mijn/${token}/werkpunten/`, { cache: "no-store" }).then(async (r) => {
      const j = await r.json().catch(() => ({}));
      if (r.status === 401) { location.href = `/mijn-value-scan/?terug=${encodeURIComponent(location.pathname)}`; return; }
      if (!r.ok) return setFout(j.fout || "Dit dossier kunnen we niet openen.");
      setD(j);
    });
  }, [token]);

  const werkpunten = useMemo(() => {
    if (!d) return [];
    return vDomeinen.flatMap((dm) => dm.werkpunten.filter((w) => geldt(w, d.sector)).map((w) => {
      const val = d.validatie?.[w.id];
      const score = val !== undefined && val !== "" && val !== "nvt" ? Number(val) : d.scores[w.id];
      return { ...w, domeinNr: dm.nr, domeinNaam: dm.naam, score, ingevuld: d.scores[w.id] !== undefined, opOrde: score === 2, volg: { status: "open", wie: "", deadline: "", notitie: "", bewijs: false, ...d.werkpunten[w.id] }, actie: ACTIES[w.id] };
    }));
  }, [d]);

  return { d, fout, werkpunten, WEET_NIET };
}
