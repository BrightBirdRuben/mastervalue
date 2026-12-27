"use client";
import { useEffect, useState } from "react";
import { PRODUCTEN, incl, euro } from "@/src/lib/producten";
import { BEDRIJF } from "./data";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const LEEG = {
  pakket: "compleet", upgrade: false, voornaam: "", naam: "", email: "", telefoon: "",
  bedrijf: "", btw: "", straat: "", postcode: "", gemeente: "", land: "België",
  opmerking: "", voorwaarden: false, website: "",
};

export default function BestelFormulier() {
  const [v, setV] = useState(LEEG);
  const [fouten, setFouten] = useState({});
  const [status, setStatus] = useState("klaar");
  const [melding, setMelding] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("pakket");
    if (p === "expert" || p === "compleet") setV((o) => ({ ...o, pakket: p }));
  }, []);

  const code = v.pakket === "expert" ? (v.upgrade ? "expert-upgrade" : "expert") : "compleet";
  const prod = PRODUCTEN[code];
  const zet = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  async function verstuur(e) {
    e.preventDefault();
    if (status === "bezig") return;
    const f = {};
    for (const [k, t] of [["voornaam", "Vul uw voornaam in."], ["naam", "Vul uw naam in."], ["bedrijf", "Vul de naam van uw bedrijf in."], ["straat", "Vul straat en nummer in."], ["postcode", "Vul de postcode in."], ["gemeente", "Vul de gemeente in."]]) {
      if (!v[k].trim()) f[k] = t;
    }
    if (!EMAIL.test(v.email.trim())) f.email = "Vul een geldig e-mailadres in.";
    if (!/^[A-Za-z]{2}[\s.]*[0-9A-Za-z.\s]{8,14}$/.test(v.btw.trim())) f.btw = "Vul een geldig btw-nummer in, bijvoorbeeld BE0123.456.789.";
    if (!v.voorwaarden) f.voorwaarden = "Aanvaard de voorwaarden om te bestellen.";
    setFouten(f);
    const eerste = Object.keys(f)[0];
    if (eerste) {
      document.getElementById(`o-${eerste}`)?.focus();
      return;
    }
    setStatus("bezig");
    setMelding("");
    try {
      const r = await fetch("/api/bestelling/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, product: code }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.fout || "");
      if (d.betaalUrl) window.location.href = d.betaalUrl;
      else window.location.href = `/bestelling-ontvangen/?pakket=${v.pakket}`;
    } catch (err) {
      setStatus("fout");
      setMelding(err.message || "De bestelling kon niet verstuurd worden. Uw gegevens staan nog in het formulier; probeer opnieuw of mail ons.");
    }
  }

  const veld = (k, label, props = {}) => (
    <div className="mv-veld">
      <label htmlFor={`o-${k}`}>{label}</label>
      <input id={`o-${k}`} type="text" value={v[k]} onChange={zet(k)} aria-invalid={!!fouten[k]} aria-describedby={fouten[k] ? `o-${k}-f` : undefined} {...props} />
      {fouten[k] && <span id={`o-${k}-f`} className="mv-fout">{fouten[k]}</span>}
    </div>
  );

  return (
    <form className="mv-form" onSubmit={verstuur} noValidate>
      <fieldset className="mv-card">
        <legend className="mv-legend" style={{ fontSize: "1.1rem", marginBottom: 8 }}>Uw keuze</legend>
        <label className="mv-vink"><input type="radio" name="pakket" value="compleet" checked={v.pakket === "compleet"} onChange={zet("pakket")} /><span><b>Value Scan Compleet</b> · € 495 excl. btw</span></label>
        <label className="mv-vink"><input type="radio" name="pakket" value="expert" checked={v.pakket === "expert"} onChange={zet("pakket")} /><span><b>Value Scan Expert</b> · € 1.500 excl. btw</span></label>
        {v.pakket === "expert" && (
          <label className="mv-vink" style={{ marginTop: 6 }}>
            <input type="checkbox" checked={v.upgrade} onChange={zet("upgrade")} />
            <span>Ik kocht Value Scan Compleet in de voorbije twaalf maanden. U betaalt dan € 1.005 excl. btw; wij controleren uw eerdere bestelling.</span>
          </label>
        )}
        <p style={{ margin: "10px 0 0" }}>
          Totaal: <b>{euro(prod.excl)} excl. btw</b> · {euro(incl(prod.excl))} incl. 21% btw
        </p>
      </fieldset>

      <div className="mv-card mv-form">
        <h3 style={{ margin: 0 }}>Uw gegevens</h3>
        <div className="mv-grid mv-grid-2" style={{ gap: 16 }}>
          {veld("voornaam", "Voornaam", { autoComplete: "given-name" })}
          {veld("naam", "Naam", { autoComplete: "family-name" })}
          {veld("email", "E-mailadres", { type: "email", autoComplete: "email" })}
          <div className="mv-veld">
            <label htmlFor="o-telefoon">Telefoon <span className="mv-hulp">(optioneel)</span></label>
            <input id="o-telefoon" type="tel" autoComplete="tel" value={v.telefoon} onChange={zet("telefoon")} />
          </div>
        </div>
      </div>

      <div className="mv-card mv-form">
        <h3 style={{ margin: 0 }}>Facturatie</h3>
        <div className="mv-grid mv-grid-2" style={{ gap: 16 }}>
          {veld("bedrijf", "Bedrijfsnaam", { autoComplete: "organization" })}
          {veld("btw", "Btw-nummer", { placeholder: "BE0123.456.789" })}
          {veld("straat", "Straat en nummer", { autoComplete: "address-line1" })}
          {veld("postcode", "Postcode", { autoComplete: "postal-code" })}
          {veld("gemeente", "Gemeente", { autoComplete: "address-level2" })}
          {veld("land", "Land", { autoComplete: "country-name" })}
        </div>
        <div className="mv-veld">
          <label htmlFor="o-opm">Opmerking <span className="mv-hulp">(optioneel, bv. een referentie voor de factuur)</span></label>
          <textarea id="o-opm" value={v.opmerking} onChange={zet("opmerking")} maxLength={1000} style={{ minHeight: 80 }} />
        </div>
      </div>

      <div className="mv-honing" aria-hidden="true">
        <label htmlFor="o-website">Website</label>
        <input id="o-website" tabIndex={-1} autoComplete="off" value={v.website} onChange={zet("website")} />
      </div>

      <label className="mv-vink">
        <input id="o-voorwaarden" type="checkbox" checked={v.voorwaarden} onChange={zet("voorwaarden")} aria-invalid={!!fouten.voorwaarden} />
        <span>
          Ik bestel als onderneming en aanvaard de <a href="/voorwaarden/" target="_blank" rel="noopener">voorwaarden</a> en de{" "}
          <a href="/privacy/" target="_blank" rel="noopener">privacyverklaring</a>.
        </span>
      </label>
      {fouten.voorwaarden && <span className="mv-fout">{fouten.voorwaarden}</span>}

      <div aria-live="polite">{status === "fout" && <p className="mv-foutblok" style={{ margin: 0 }}>{melding} <a href={`mailto:${BEDRIJF.email}`}>{BEDRIJF.email}</a></p>}</div>
      <button className="mv-btn" type="submit" disabled={status === "bezig"}>{status === "bezig" ? "Even geduld…" : `Bestel ${prod.naam.replace(" (upgrade vanaf Compleet)", "")}`}</button>
    </form>
  );
}
