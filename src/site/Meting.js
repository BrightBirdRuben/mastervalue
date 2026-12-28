"use client";
// Cookiemelding en Google Analytics. Zonder geldige GA_ID: geen meting en geen melding.
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { keuze, bewaar, magMeten, start, stop, pauze, bekeken, OPEN_EVENT } from "./meet";
import "./cookies.css";

export default function Meting({ id }) {
  const pad = usePathname();
  const [toon, setToon] = useState(false);
  const [ja, setJa] = useState(undefined); // undefined = nog niet gelezen

  useEffect(() => {
    setJa(keuze());
    const open = () => setToon(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  useEffect(() => {
    if (ja === undefined) return;
    if (ja === null && magMeten(pad)) setToon(true);
    if (ja === true && magMeten(pad)) { start(id); bekeken(); }
    else if (window.gtag) pauze(id);
  }, [pad, ja, id]);

  function kies(waarde) {
    bewaar(waarde);
    setJa(waarde);
    setToon(false);
    if (!waarde) stop(id);
  }

  if (!toon) return null;
  return (
    <div className="mv-cookie" role="dialog" aria-live="polite" aria-labelledby="mv-cookie-titel">
      <p id="mv-cookie-titel"><b>Mogen we meten hoe deze website gebruikt wordt?</b></p>
      <p>
        Met uw toestemming gebruiken we Google Analytics om te tellen welke pagina's bezocht worden. We meten nooit in uw persoonlijke ruimte en sturen
        geen antwoorden, scores of e-mailadressen door. <a href="/cookies/">Meer over cookies</a>
      </p>
      <div className="mv-cookie-knoppen">
        <button type="button" onClick={() => kies(false)}>Weigeren</button>
        <button type="button" onClick={() => kies(true)}>Aanvaarden</button>
      </div>
    </div>
  );
}
