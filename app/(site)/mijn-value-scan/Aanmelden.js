"use client";
import { useState } from "react";

export default function Aanmelden({ link, afgemeld, terug }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("klaar");
  const [fout, setFout] = useState("");

  async function verstuur(e) {
    e.preventDefault();
    if (status === "bezig") return;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setFout("Vul een geldig e-mailadres in.");
      document.getElementById("a-email")?.focus();
      return;
    }
    setStatus("bezig");
    setFout("");
    const r = await fetch("/api/inloggen/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, terug }) }).catch(() => null);
    const d = r ? await r.json().catch(() => ({})) : {};
    if (r?.ok && d.ok) setStatus("verstuurd");
    else {
      setStatus("klaar");
      setFout(d.fout || "Aanmelden lukte niet. Probeer opnieuw.");
    }
  }

  return (
    <section className="mv-smal mv-sectie">
      <span className="mv-note">Mijn Value Scan</span>
      <h1>Aanmelden</h1>
      {link === "verlopen" && <p className="mv-foutblok">Deze aanmeldlink is verlopen. Vraag hieronder een nieuwe aan.</p>}
      {link === "gebruikt" && <p className="mv-foutblok">Deze aanmeldlink werd al gebruikt. Vraag hieronder een nieuwe aan.</p>}
      {afgemeld && <p className="mv-okblok">U bent afgemeld.</p>}
      {status === "verstuurd" ? (
        <div className="mv-card" aria-live="polite">
          <h3>Kijk in uw mailbox</h3>
          <p>Als <b>{email}</b> bij ons bekend is, ontvangt u binnen enkele minuten een link om aan te melden. De link werkt 15 minuten en één keer.</p>
          <p className="mv-klein" style={{ marginBottom: 0 }}>Niets ontvangen? Kijk ook in uw spam, of <button className="mv-link" style={{ background: "none", border: 0, padding: 0, cursor: "pointer", font: "inherit" }} onClick={() => setStatus("klaar")}>probeer opnieuw</button>.</p>
        </div>
      ) : (
        <form className="mv-form mv-card" onSubmit={verstuur} noValidate>
          <p style={{ margin: 0 }}>Vul het e-mailadres in waarmee u bestelde. U krijgt een link om aan te melden; een wachtwoord is niet nodig.</p>
          <div className="mv-veld">
            <label htmlFor="a-email">E-mailadres</label>
            <input id="a-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!fout} />
            {fout && <span className="mv-fout">{fout}</span>}
          </div>
          <button className="mv-btn" type="submit" disabled={status === "bezig"}>{status === "bezig" ? "Even geduld…" : "Stuur mij een aanmeldlink"}</button>
        </form>
      )}
      <div className="mv-card" style={{ marginTop: 20 }}>
        <h3 style={{ marginBottom: 6 }}>Lukt aanmelden niet?</h3>
        <p className="mv-klein" style={{ margin: 0 }}>
          Komt de mail niet aan, gebruikt u intussen een ander e-mailadres, of loopt er iets anders mis? Mail{" "}
          <a href="mailto:deruyck@masterma.be">deruyck@masterma.be</a> of bel <a href="tel:+32475954681">+32 475 95 46 81</a>. We sturen u een nieuwe
          link of passen uw e-mailadres aan. Uw antwoorden en werkpunten blijven bewaard.
        </p>
      </div>
      <p className="mv-klein" style={{ marginTop: 20 }}>Nog geen Value Scan Compleet? <a href="/value-scan/">Bekijk de mogelijkheden</a> of doe eerst de <a href="/scan/">gratis Essentie</a>.</p>
    </section>
  );
}
