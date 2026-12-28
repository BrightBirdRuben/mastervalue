"use client";
import { useEffect, useState } from "react";
import { FORMSPREE, BEDRIJF } from "./data";
import { tel } from "@/src/site/meet";

const VRAGEN = [
  { waarde: "kennismaking", tekst: "Een kennismakingsgesprek" },
  { waarde: "expert", tekst: "Value Scan Expert" },
  { waarde: "compleet", tekst: "Value Scan Compleet" },
  { waarde: "traject", tekst: "Een begeleidingstraject" },
  { waarde: "rapport", tekst: "Mijn rapport van de Value Scan bespreken" },
  { waarde: "boek", tekst: "Het boek" },
  { waarde: "partner", tekst: "Samenwerking als accountant of adviseur" },
  { waarde: "andere", tekst: "Iets anders" },
];
const VOORKEUREN = ["E-mail", "Bellen", "Eerst een moment afspreken"];
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function ContactFormulier() {
  const [v, setV] = useState({ naam: "", email: "", telefoon: "", vraag: "kennismaking", voorkeur: "E-mail", geen_voicemail: false, neutrale_mail: false, toelichting: "", _gotcha: "" });
  const [fouten, setFouten] = useState({});
  const [status, setStatus] = useState("klaar");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("vraag");
    if (q && VRAGEN.some((x) => x.waarde === q)) setV((o) => ({ ...o, vraag: q }));
  }, []);

  const zet = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  async function verstuur(e) {
    e.preventDefault();
    if (status === "bezig") return;
    const f = {};
    if (!v.naam.trim()) f.naam = "Vul uw naam in.";
    if (!v.email.trim() && !v.telefoon.trim()) f.bereik = "Vul een e-mailadres of een telefoonnummer in.";
    if (v.email.trim() && !EMAIL.test(v.email.trim())) f.email = "Dit e-mailadres lijkt niet te kloppen.";
    setFouten(f);
    if (Object.keys(f).length) {
      document.getElementById(f.naam ? "c-naam" : "c-email")?.focus();
      return;
    }
    setStatus("bezig");
    const vraagTekst = VRAGEN.find((x) => x.waarde === v.vraag)?.tekst || v.vraag;
    const data = {
      ...v,
      vraag: vraagTekst,
      geen_voicemail: v.geen_voicemail ? "Ja" : "Nee",
      neutrale_mail: v.neutrale_mail ? "Ja" : "Nee",
      _subject: v.neutrale_mail ? "Nieuwe aanvraag via de website" : `MASTER VALUE · ${vraagTekst} · ${v.naam}`,
      ...(v.email.trim() ? { _replyto: v.email.trim() } : {}),
    };
    try {
      const r = await fetch(FORMSPREE, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok) throw new Error();
      tel("contact_verstuurd");
      window.location.href = "/bedankt/";
    } catch {
      setStatus("fout");
    }
  }

  return (
    <form className="mv-form mv-card" onSubmit={verstuur} noValidate>
      <h2 style={{ fontSize: "1.4rem", marginBottom: 0 }}>Hoe mogen we u bereiken?</h2>
      <p className="mv-klein" style={{ margin: 0 }}>Uw naam en één contactmogelijkheid volstaan. Laat gevoelige bedrijfsinformatie gerust achterwege.</p>

      <div className="mv-veld">
        <label htmlFor="c-naam">Naam</label>
        <input id="c-naam" type="text" autoComplete="name" value={v.naam} onChange={zet("naam")} aria-invalid={!!fouten.naam} aria-describedby={fouten.naam ? "c-naam-f" : undefined} />
        {fouten.naam && <span id="c-naam-f" className="mv-fout">{fouten.naam}</span>}
      </div>
      <div className="mv-veld">
        <label htmlFor="c-email">E-mailadres</label>
        <input id="c-email" type="email" autoComplete="email" value={v.email} onChange={zet("email")} aria-invalid={!!(fouten.email || fouten.bereik)} aria-describedby="c-bereik-h" />
        {fouten.email && <span className="mv-fout">{fouten.email}</span>}
      </div>
      <div className="mv-veld">
        <label htmlFor="c-tel">Telefoon</label>
        <input id="c-tel" type="tel" autoComplete="tel" value={v.telefoon} onChange={zet("telefoon")} aria-invalid={!!fouten.bereik} aria-describedby="c-bereik-h" />
        <span id="c-bereik-h" className={fouten.bereik ? "mv-fout" : "mv-hulp"}>{fouten.bereik || "E-mail of telefoon is voldoende."}</span>
      </div>
      <div className="mv-veld">
        <label htmlFor="c-vraag">Waarover gaat het?</label>
        <select id="c-vraag" value={v.vraag} onChange={zet("vraag")}>
          {VRAGEN.map((x) => <option key={x.waarde} value={x.waarde}>{x.tekst}</option>)}
        </select>
      </div>
      <fieldset>
        <legend className="mv-legend">Hoe neemt u liefst contact?</legend>
        <div className="mv-keuzes">
          {VOORKEUREN.map((x) => (
            <label className="mv-vink" key={x}>
              <input type="radio" name="voorkeur" value={x} checked={v.voorkeur === x} onChange={zet("voorkeur")} /> <span>{x}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mv-vink"><input type="checkbox" checked={v.geen_voicemail} onChange={zet("geen_voicemail")} /><span>Spreek geen bericht in op mijn voicemail.</span></label>
      <label className="mv-vink"><input type="checkbox" checked={v.neutrale_mail} onChange={zet("neutrale_mail")} /><span>Gebruik een neutrale onderwerpregel als u mij mailt.</span></label>
      <div className="mv-veld">
        <label htmlFor="c-toel">Korte toelichting <span className="mv-hulp">(optioneel)</span></label>
        <textarea id="c-toel" value={v.toelichting} onChange={zet("toelichting")} maxLength={2000} />
        <span className="mv-hulp">Een paar zinnen volstaan. Stuur hier geen financiële stukken, scores of namen van tegenpartijen.</span>
      </div>
      <div className="mv-honing" aria-hidden="true">
        <label htmlFor="c-got">Laat dit veld leeg</label>
        <input id="c-got" tabIndex={-1} autoComplete="off" value={v._gotcha} onChange={zet("_gotcha")} />
      </div>
      <div aria-live="polite">
        {status === "fout" && (
          <p className="mv-foutblok" style={{ margin: 0 }}>
            Het versturen lukte niet. Uw gegevens staan nog in het formulier: probeer het opnieuw, of bel{" "}
            <a href={`tel:${BEDRIJF.telefoonLink}`}>{BEDRIJF.telefoon}</a> of mail <a href={`mailto:${BEDRIJF.email}`}>{BEDRIJF.email}</a>.
          </p>
        )}
      </div>
      <button className="mv-btn" type="submit" disabled={status === "bezig"}>{status === "bezig" ? "Even geduld…" : "Vraag een discreet gesprek aan"}</button>
      <p className="mv-klein" style={{ margin: 0 }}>
        We gebruiken uw gegevens alleen om op uw vraag te antwoorden. Het formulier wordt verwerkt via Formspree. Meer in de <a href="/privacy/">privacyverklaring</a>.
      </p>
    </form>
  );
}
