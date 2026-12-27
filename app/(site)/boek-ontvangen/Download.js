"use client";
import { useEffect, useState } from "react";

export default function Download() {
  const [link, setLink] = useState(null);
  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get("d");
    setLink(d ? `/api/boek/download/?d=${encodeURIComponent(d)}` : "");
    // Token uit de adresbalk halen, zodat het niet in de geschiedenis of bij het delen meegaat.
    if (d) window.history.replaceState(null, "", "/boek-ontvangen/");
  }, []);
  if (link === null) return null;
  if (!link) {
    return (
      <p className="mv-lead">
        Uw downloadlink staat in de mail die we u net stuurden. Geen mail ontvangen? <a href="/the-sellable-company/">Vraag het boek opnieuw aan</a>.
      </p>
    );
  }
  return (
    <>
      <p className="mv-lead">Bedankt voor de bevestiging. U kunt <i>De essentie</i> nu downloaden. We stuurden u de link ook per mail; ze blijft dertig dagen geldig.</p>
      <div className="mv-acties"><a className="mv-btn mv-btn-goud" href={link}>Download De essentie (PDF)</a></div>
    </>
  );
}
