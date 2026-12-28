"use client";

import "@/app/volledig/volledig.css";
import "./beheer.css";
import { useEffect, useState } from "react";
import { STATUS, BeheerKop, Login } from "./onderdelen";

const BSTATUS = { open: "Te betalen", betaald: "Betaald, toegang gegeven", geannuleerd: "Geannuleerd" };
const dt = (d) => (d ? new Date(d).toLocaleString("nl-BE", { dateStyle: "short", timeStyle: "short" }) : "");
const dag = (d) => (d ? new Date(d).toLocaleDateString("nl-BE") : "–");

export default function Beheer() {
  const [staat, setStaat] = useState({ laden: true });
  const [best, setBest] = useState([]);
  const [nieuw, setNieuw] = useState({ bedrijf: "", contactnaam: "", email: "", product: "expert" });
  const [melding, setMelding] = useState("");
  const [bezig, setBezig] = useState("");
  const [mollie, setMollie] = useState("");

  async function laad() {
    const r = await fetch("/api/beheer/scans", { cache: "no-store" });
    if (r.status === 401) return setStaat({ login: true });
    setStaat({ ...(await r.json()) });
    const b = await fetch("/api/beheer/bestellingen", { cache: "no-store" });
    if (b.ok) { const j = await b.json(); setBest(j.bestellingen || []); setMollie(j.mollie || "uit"); }
  }
  useEffect(() => { laad(); }, []);

  async function maak(e) {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(nieuw.email)) return setMelding("Geef een geldig e-mailadres: de klant meldt zich daarmee aan.");
    const r = await fetch("/api/beheer/scans", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(nieuw) });
    const j = await r.json();
    if (!r.ok) return setMelding(j.fout);
    const m = await fetch(`/api/beheer/scans/${j.token}/inloglink`, { method: "POST" });
    setMelding(m.ok ? `Dossier aangemaakt voor ${nieuw.bedrijf}. ${nieuw.email} kreeg een mail met de link naar zijn persoonlijke ruimte.` : `Dossier aangemaakt, maar de mail kon niet vertrekken. Controleer Brevo en gebruik later "Stuur aanmeldlink".`);
    setNieuw({ bedrijf: "", contactnaam: "", email: "", product: "expert" });
    laad();
  }

  async function bestelActie(nr, actie, vraag) {
    if (vraag && !confirm(vraag)) return;
    setBezig(nr);
    const r = await fetch(`/api/beheer/bestellingen/${nr}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ actie }) });
    const j = await r.json().catch(() => ({}));
    setBezig("");
    if (!r.ok) return setMelding(j.fout || "Dat lukte niet.");
    if (actie === "betaald") setMelding(j.alBestaand ? `Bestelling ${nr} had al een dossier.` : j.mail ? `Toegang gegeven voor ${nr}. De klant kreeg een mail met zijn aanmeldlink.` : `Toegang gegeven voor ${nr}, maar de mail kon niet vertrekken. Gebruik "Stuur aanmeldlink" in het dossier.`);
    laad();
  }

  async function wisTest(nr) {
    if (!confirm(`Testbestelling ${nr} en het bijhorende testdossier wissen?`)) return;
    const r = await fetch(`/api/beheer/bestellingen/${nr}`, { method: "DELETE" });
    const j = await r.json().catch(() => ({}));
    setMelding(r.ok ? `Testbestelling ${nr} gewist.` : j.fout || "Wissen lukte niet.");
    laad();
  }

  async function afmelden() {
    await fetch("/api/beheer/login", { method: "DELETE" });
    setStaat({ login: true });
  }

  const open = best.filter((b) => b.status === "open" && !b.test);
  const MOLLIE = {
    live: ["gevalideerd", "Mollie: live. Klanten betalen online en krijgen automatisch toegang."],
    test: ["ingediend", "Mollie: testmodus. Alleen u (aangemeld als beheerder) gaat langs Mollie; bezoekers bestellen zonder online betaling. Testbestellingen tellen niet mee en kunt u wissen."],
    fout: ["", "Mollie: de sleutel in MOLLIE_API_KEY is ongeldig (geen live_ of test_). Bestellingen lopen zonder online betaling."],
    uit: ["", "Mollie: niet ingesteld. Bestellingen lopen zonder online betaling; geef toegang met de knop bij de bestelling."],
  };

  return (
    <>
      <BeheerKop>{!staat.login && !staat.laden && <button className="vs-link" onClick={afmelden}>Afmelden</button>}</BeheerKop>
      <main style={{ maxWidth: 1200 }}>
        {staat.login && <Login onOk={laad} />}
        {staat.scans && (
          <>
            <div className="label">Beheer</div>
            <h1>Bestellingen en dossiers</h1>
            {!staat.heeftDatabase && (
              <p className="fout">Er is nog geen database gekoppeld. Koppel Upstash Redis aan dit Vercel-project (Storage), anders gaan gegevens verloren.</p>
            )}
            {melding && <p className="bh-melding">{melding}</p>}

            {mollie && <p className="klein" style={{ marginTop: 16 }}><span className={`bh-status ${MOLLIE[mollie][0]}`}>{mollie === "fout" ? "Mollie: fout" : `Mollie: ${mollie}`}</span> {MOLLIE[mollie][1]}</p>}
            <h2 style={{ marginTop: 24 }}>Bestellingen {open.length > 0 && <span className="bh-status ingediend">{open.length} te betalen</span>}</h2>
            <table className="bh-tabel">
              <thead><tr><th>Bestelling</th><th>Klant</th><th>Facturatie</th><th>Bedrag</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {best.length === 0 && <tr><td colSpan={6} className="klein">Nog geen bestellingen.</td></tr>}
                {best.map((b) => (
                  <tr key={b.nr}>
                    <td><b>{b.nr}</b>{b.test && <> <span className="bh-status ingediend">TEST</span></>}<br /><span className="klein">{dt(b.aangemaakt)}</span></td>
                    <td>{b.voornaam} {b.naam}<br /><span className="klein">{b.email}{b.telefoon && ` · ${b.telefoon}`}</span></td>
                    <td><b>{b.bedrijf}</b><br /><span className="klein">{b.btw}<br />{b.straat}, {b.postcode} {b.gemeente}</span>{b.opmerking && <div className="bh-opm">{b.opmerking}</div>}</td>
                    <td>€ {b.bedragExcl} excl.<br /><span className="klein">€ {b.bedragIncl} incl.</span></td>
                    <td><span className={`bh-status ${b.status === "betaald" ? "gevalideerd" : ""}`}>{BSTATUS[b.status] || b.status}</span>{b.betaaldOp && <><br /><span className="klein">{dt(b.betaaldOp)}{b.betaaldVia === "mollie" ? " · Mollie" : ""}</span></>}{b.mollieId && b.status !== "betaald" && <><br /><span className="klein">Mollie: {b.betaalstatus || "open"}</span></>}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {b.status === "open" && (
                        <>
                          <button className="knop goud" style={{ padding: "8px 12px", fontSize: ".82rem" }} disabled={bezig === b.nr}
                            onClick={() => bestelActie(b.nr, "betaald", `Is ${b.nr} van ${b.bedrijf} betaald? De klant krijgt meteen toegang en een mail.`)}>
                            {bezig === b.nr ? "Bezig…" : "Betaald → toegang geven"}
                          </button><br />
                          <button className="vs-link" onClick={() => bestelActie(b.nr, "geannuleerd", `Bestelling ${b.nr} annuleren?`)}>Annuleren</button>
                        </>
                      )}
                      {b.token && <a className="vs-link" href={`/beheer/${b.token}`}>Naar dossier</a>}
                      {b.status === "geannuleerd" && <button className="vs-link" onClick={() => bestelActie(b.nr, "open")}>Terugzetten</button>}
                      {b.test && <><br /><button className="vs-link" onClick={() => wisTest(b.nr)}>Testbestelling wissen</button></>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h2 style={{ marginTop: 36 }}>Dossiers</h2>
            <form className="kaart bh-nieuw" onSubmit={maak}>
              <h3>Dossier aanmaken (bv. Value Scan Expert na een kennismaking)</h3>
              <div className="bh-velden" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
                <div className="veld"><label>Bedrijf</label><input value={nieuw.bedrijf} onChange={(e) => setNieuw({ ...nieuw, bedrijf: e.target.value })} /></div>
                <div className="veld"><label>Contactpersoon</label><input value={nieuw.contactnaam} onChange={(e) => setNieuw({ ...nieuw, contactnaam: e.target.value })} /></div>
                <div className="veld"><label>E-mail (om aan te melden)</label><input type="email" value={nieuw.email} onChange={(e) => setNieuw({ ...nieuw, email: e.target.value })} /></div>
                <div className="veld"><label>Product</label><select value={nieuw.product} onChange={(e) => setNieuw({ ...nieuw, product: e.target.value })}><option value="expert">Value Scan Expert</option><option value="compleet">Value Scan Compleet</option></select></div>
              </div>
              <p className="klein">Toegang voor twaalf maanden. De klant krijgt meteen een mail met de link naar zijn persoonlijke ruimte.</p>
              <button className="knop goud">Maak dossier en stuur toegang</button>
            </form>
            <table className="bh-tabel">
              <thead><tr><th>Bedrijf</th><th>Product</th><th>Status</th><th>Ingevuld</th><th>Zelfscore</th><th>Gevalideerd</th><th>Toegang tot</th><th>Bijgewerkt</th></tr></thead>
              <tbody>
                {staat.scans.length === 0 && <tr><td colSpan={8} className="klein">Nog geen dossiers.</td></tr>}
                {staat.scans.map((s) => (
                  <tr key={s.token}>
                    <td><a href={`/beheer/${s.token}`}><b>{s.bedrijf}</b></a><br /><span className="klein">{s.contactnaam} {s.email ? `· ${s.email}` : "· geen e-mail"}</span></td>
                    <td>{s.product === "compleet" ? "Compleet" : s.product === "expert" ? "Expert" : "–"}</td>
                    <td><span className={`bh-status ${s.status}`}>{STATUS[s.status]}</span>{s.rapportVrijgegeven && <><br /><span className="klein">rapport vrijgegeven</span></>}</td>
                    <td>{s.voortgang}%</td>
                    <td>{s.score === null ? "–" : `${s.score}%`}</td>
                    <td>{s.gevalideerd ? `${s.gevalideerd} werkpunten` : "–"}</td>
                    <td className={s.toegangTot && new Date(s.toegangTot) < new Date() ? "bh-rood" : ""}>{dag(s.toegangTot)}</td>
                    <td className="klein">{dt(s.bijgewerkt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </main>
    </>
  );
}
