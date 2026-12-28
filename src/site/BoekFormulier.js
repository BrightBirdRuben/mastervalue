"use client";
import { useState } from "react";
import { tel } from "@/src/site/meet";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function BoekFormulier() {
  const [v, setV] = useState({ naam: "", email: "", nieuwsbrief: false, website: "" });
  const [fouten, setFouten] = useState({});
  const [status, setStatus] = useState("klaar"); // klaar | bezig | fout
  const [melding, setMelding] = useState("");

  async function verstuur(e) {
    e.preventDefault();
    if (status === "bezig") return;
    const f = {};
    if (!v.naam.trim()) f.naam = "Vul uw voornaam in.";
    if (!EMAIL.test(v.email.trim())) f.email = "Vul een geldig e-mailadres in.";
    setFouten(f);
    if (Object.keys(f).length) {
      document.getElementById(f.naam ? "b-naam" : "b-email")?.focus();
      return;
    }
    setStatus("bezig");
    setMelding("");
    try {
      const r = await fetch("/api/boek/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.fout || "");
      tel("boek_aangevraagd");
      window.location.href = "/boek-aangevraagd/";
    } catch (err) {
      setStatus("fout");
      setMelding(err.message || "Het versturen lukte niet. Probeer het opnieuw, of mail ons.");
    }
  }

  return (
    <form className="mv-form mv-card" onSubmit={verstuur} noValidate>
      <h3 style={{ marginBottom: 0 }}>Ontvang De essentie gratis</h3>
      <p className="mv-klein" style={{ margin: 0 }}>U krijgt een mail om uw adres te bevestigen. Daarna downloadt u het boek meteen.</p>
      <div className="mv-veld">
        <label htmlFor="b-naam">Voornaam</label>
        <input id="b-naam" type="text" autoComplete="given-name" value={v.naam} aria-invalid={!!fouten.naam} aria-describedby={fouten.naam ? "b-naam-f" : undefined}
          onChange={(e) => setV({ ...v, naam: e.target.value })} />
        {fouten.naam && <span id="b-naam-f" className="mv-fout">{fouten.naam}</span>}
      </div>
      <div className="mv-veld">
        <label htmlFor="b-email">E-mailadres</label>
        <input id="b-email" type="email" autoComplete="email" value={v.email} aria-invalid={!!fouten.email} aria-describedby={fouten.email ? "b-email-f" : undefined}
          onChange={(e) => setV({ ...v, email: e.target.value })} />
        {fouten.email && <span id="b-email-f" className="mv-fout">{fouten.email}</span>}
      </div>
      <div className="mv-honing" aria-hidden="true">
        <label htmlFor="b-website">Website</label>
        <input id="b-website" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => setV({ ...v, website: e.target.value })} />
      </div>
      <label className="mv-vink">
        <input type="checkbox" checked={v.nieuwsbrief} onChange={(e) => setV({ ...v, nieuwsbrief: e.target.checked })} />
        <span>Ja, ik ontvang graag praktische inzichten van MASTER VALUE over bedrijfswaarde en overdraagbaarheid. Ik kan mij altijd uitschrijven.</span>
      </label>
      <div aria-live="polite">{status === "fout" && <p className="mv-foutblok" style={{ margin: 0 }}>{melding}</p>}</div>
      <button className="mv-btn" type="submit" disabled={status === "bezig"}>{status === "bezig" ? "Even geduld…" : "Ontvang De essentie"}</button>
      <p className="mv-klein" style={{ margin: 0 }}>
        We gebruiken uw gegevens om u het boek te bezorgen{v.nieuwsbrief ? " en, na uw bevestiging, de inzichten" : ""}. Meer in de <a href="/privacy/">privacyverklaring</a>.
      </p>
    </form>
  );
}
