import { huidigeKlant, toegangActief } from "@/src/lib/klant";
import { dossiersVanKlant, haalScan } from "@/src/lib/opslag";
import { voortgang, berekenVolledig, geldt } from "@/src/lib/volledig-scoring";
import { vDomeinen } from "@/src/data/volledig-config";
import Aanmelden from "./Aanmelden";
import { existsSync } from "node:fs";
import path from "node:path";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mijn Value Scan", robots: { index: false, follow: false } };

const datum = (d) => new Date(d).toLocaleDateString("nl-BE", { day: "numeric", month: "long", year: "numeric" });
const kleur = (pct) => (pct < 50 ? "#a2412f" : pct < 75 ? "#9a7b32" : "#386337");

function Balk({ label, waarde, pct, kleurVul, hoog }) {
  return (
    <div className="mv-dash-balk">
      <div className="mv-balk-kop"><span>{label}</span><span>{waarde}</span></div>
      <div className="mv-balk-spoor" style={{ height: hoog ? 16 : 10 }}>
        <div className="mv-balk-vul" style={{ width: `${Math.max(pct, pct > 0 ? 2 : 0)}%`, background: kleurVul }} />
      </div>
    </div>
  );
}

function Dossier({ s, volledigBoek, voornaam }) {
  const v = voortgang(s);
  const actief = toegangActief(s);
  const afgerond = s.status !== "open";
  const r = v.ingevuld ? berekenVolledig(s, s.rapportVrijgegeven ? "gevalideerd" : "zelf") : null;
  const sector = s.antwoorden?.P1;
  const wps = vDomeinen.flatMap((d) => d.werkpunten.filter((w) => geldt(w, sector)));
  const scoreVan = (id) => {
    const val = s.rapportVrijgegeven ? s.validatie?.[id] : undefined;
    return val !== undefined && val !== "" && val !== "nvt" ? Number(val) : s.scores?.[id];
  };
  const volg = s.werkpunten || {};
  const opOrde = wps.filter((w) => scoreVan(w.id) === 2 || volg[w.id]?.status === "klaar").length;
  const bezig = wps.filter((w) => volg[w.id]?.status === "bezig").length;
  const bewijs = wps.filter((w) => volg[w.id]?.bewijs).length;
  const pOpOrde = wps.length ? Math.round((opOrde / wps.length) * 100) : 0;
  const pBewijs = wps.length ? Math.round((bewijs / wps.length) * 100) : 0;
  const traject = Math.round(v.pct * 0.25 + pOpOrde * 0.5 + pBewijs * 0.25);

  const stappen = [
    { naam: "Scan invullen", klaar: afgerond, actief: !afgerond, info: `${v.ingevuld}/${v.totaal}` },
    { naam: "Rapport lezen", klaar: afgerond, actief: false, info: afgerond ? "klaar" : "na de scan" },
    { naam: "Werkpunten aanpakken", klaar: pOpOrde === 100, actief: afgerond && pOpOrde < 100, info: `${opOrde} op orde` },
    { naam: "Bewijs verzamelen", klaar: pBewijs === 100, actief: afgerond && pBewijs < 100, info: `${bewijs} klaar` },
  ];

  const tools = [
    { titel: "Werkpunten", tekst: "Per open werkpunt de aanpak, met verantwoordelijke, deadline en status.", href: `/mijn-value-scan/${s.token}/werkpunten/`, icoon: "✓" },
    { titel: "Jaarplan", tekst: "Uw open werkpunten verdeeld over vier kwartalen, volgens de methode.", href: `/mijn-value-scan/${s.token}/jaarplan/`, icoon: "◷" },
    { titel: "Bewijsmap", tekst: "De bewijsstukken die een koper of bank wil zien: uw dataroom in opbouw.", href: `/mijn-value-scan/${s.token}/bewijsmap/`, icoon: "▤" },
    { titel: "Dataroom en IRL", tekst: "De vragenlijst die een koper en zijn adviseurs gebruiken (285 items), en een genummerde mappenstructuur om alles in te verzamelen.", icoon: "▦",
      downloads: [["IRL (Excel)", `/api/mijn/${s.token}/sjabloon/?bestand=irl`], ["Mappenstructuur (zip)", `/api/mijn/${s.token}/sjabloon/?bestand=dataroom`]] },
    { titel: "Sjablonen per werkpunt", tekst: "Een sjabloon per werkpunt, uit het boek, om het bewijsstuk op te bouwen.", binnenkort: true, icoon: "▤" },
    { titel: "Financierbaarheidstoets", tekst: "Hoeveel krediet kan uw bedrijf dragen, en wat vraagt uw bank?", binnenkort: true, icoon: "€" },
    { titel: "Herscan per kwartaal", tekst: "Meet opnieuw en zie uw score per domein stijgen.", binnenkort: true, icoon: "↻" },
  ];

  return (
    <div style={{ marginTop: 28 }}>
      <div className="mv-dash-hero">
        <div className="mv-dash-hero-kop">
          <div>
            <span className="mv-note">Value Scan {s.product === "compleet" ? "Compleet" : "Expert"}</span>
            <h2>{s.bedrijf}</h2>
            <p>{voornaam ? `Welkom, ${voornaam}. ` : ""}{s.toegangTot ? (actief ? <>Uw toegang loopt tot {datum(s.toegangTot)}.</> : <b>Uw toegang is verlopen op {datum(s.toegangTot)}.</b>) : null}</p>
          </div>
          <div className="mv-dash-ring" style={{ "--p": traject }} role="img" aria-label={`Uw traject: ${traject} procent`}>
            <span><b>{traject}%</b><small>uw traject</small></span>
          </div>
        </div>
        <ol className="mv-dash-stappen">
          {stappen.map((st, i) => (
            <li key={st.naam} className={st.klaar ? "klaar" : st.actief ? "actief" : ""}>
              <span className="mv-dash-stip">{st.klaar ? "✓" : i + 1}</span>
              <span><b>{st.naam}</b><small>{st.info}</small></span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mv-grid mv-grid-2" style={{ marginTop: 20, alignItems: "stretch" }}>
        <div className="mv-card">
          <h3>Waar u staat</h3>
          <Balk label="Volledige scan ingevuld" waarde={`${v.ingevuld} van ${v.totaal}`} pct={v.pct} kleurVul="linear-gradient(90deg,#c9a24d,#9a7b32)" hoog />
          <Balk label="Werkpunten op orde" waarde={`${opOrde} van ${wps.length}${bezig ? ` · ${bezig} bezig` : ""}`} pct={pOpOrde} kleurVul="linear-gradient(90deg,#5f8f5c,#386337)" hoog />
          <Balk label="Bewijsstukken klaar" waarde={`${bewijs} van ${wps.length}`} pct={pBewijs} kleurVul="linear-gradient(90deg,#4f7fa8,#2f5d86)" hoog />
          <div className="mv-acties" style={{ marginTop: 18 }}>
            <a className="mv-btn" href={`/volledig/${s.token}/`}>{afgerond ? "Bekijk de scan" : v.ingevuld ? "Verder met de scan" : "Start de volledige scan"}</a>
            <a className="mv-link" href={`/volledig/${s.token}/rapport/`}>{s.rapportVrijgegeven ? "Gevalideerd rapport" : "Mijn rapport"}</a>
          </div>
        </div>
        <div className="mv-card">
          <h3>{r ? (s.rapportVrijgegeven ? "Gevalideerde score per pijler" : "Uw score per pijler") : "Score per pijler"}</h3>
          {r ? (
            <>
              {r.pijlers.map((p) => <Balk key={p.naam} label={p.naam} waarde={`${p.pct}%`} pct={p.pct} kleurVul={kleur(p.pct)} />)}
              <p className="mv-klein" style={{ marginTop: 12, marginBottom: 0 }}>
                Totaal <b>{r.totaal}%</b> · {r.vlaggen.length ? <span style={{ color: "#a2412f", fontWeight: 700 }}>{r.vlaggen.length} open knock-out{r.vlaggen.length > 1 ? "s" : ""}</span> : "geen open knock-outs"}
                {!afgerond && " · voorlopig, op basis van wat u al invulde"}
              </p>
            </>
          ) : <p className="mv-klein">Verschijnt zodra u de eerste werkpunten invult.</p>}
        </div>
      </div>

      <div className="mv-dash-boek">
        <img src="/boek-volledig-omslag.jpg" alt="Omslag van The Sellable Company" width="736" height="1084" />
        <div>
          <span className="mv-note">Uw boek</span>
          <h3>The Sellable Company — het volledige boek</h3>
          <p>Alle twaalf domeinen en 107 werkpunten uitgewerkt, met de aanpak, de valkuilen en een sjabloon per werkpunt. Meer dan 480 pagina's.</p>
          {actief ? (
            volledigBoek ? (
              <div className="mv-acties" style={{ marginTop: 10 }}>
                <a className="mv-btn mv-btn-goud" href={`/api/mijn/${s.token}/boek/?versie=volledig`}>Download hier het volledige boek (PDF)</a>
                <a className="mv-link" href={`/api/mijn/${s.token}/boek/?versie=essentie`}>De essentie</a>
              </div>
            ) : <p className="mv-klein">Het volledige boek wordt binnenkort toegevoegd; u krijgt een mail.</p>
          ) : <p className="mv-klein">Niet meer beschikbaar na het einde van uw toegang.</p>}
          <p className="mv-klein" style={{ marginTop: 12, marginBottom: 0 }}>Persoonlijk exemplaar voor eigen gebruik binnen uw onderneming.</p>
        </div>
      </div>

      <h3 style={{ marginTop: 32 }}>Uw tools</h3>
      <div className="mv-grid mv-grid-3">
        {tools.map((t) => t.downloads ? (
          <div className="mv-card mv-tool" key={t.titel}>
            <span className="mv-tool-icoon actief" aria-hidden="true">{t.icoon}</span>
            <h4>{t.titel}</h4>
            <p className="mv-klein">{t.tekst}</p>
            {actief ? (
              <div className="mv-tool-downloads">
                {t.downloads.map(([label, href]) => <a key={href} className="mv-link" href={href}>↓ {label}</a>)}
              </div>
            ) : <p className="mv-klein" style={{ margin: 0 }}>Niet meer beschikbaar na het einde van uw toegang.</p>}
          </div>
        ) : t.binnenkort ? (
          <div className="mv-card mv-tool binnenkort" key={t.titel}>
            <span className="mv-tool-icoon" aria-hidden="true">{t.icoon}</span>
            <h4>{t.titel} <span className="mv-voorbeeldlabel" style={{ fontSize: ".62rem", marginLeft: 6 }}>Binnenkort</span></h4>
            <p className="mv-klein" style={{ margin: 0 }}>{t.tekst}</p>
          </div>
        ) : (
          <a className="mv-card mv-kaart-link mv-tool" href={t.href} key={t.titel}>
            <span className="mv-tool-icoon" aria-hidden="true">{t.icoon}</span>
            <h4>{t.titel}</h4>
            <p className="mv-klein" style={{ margin: 0 }}>{t.tekst}</p>
          </a>
        ))}
      </div>

      {s.product === "compleet" && (
        <div className="mv-card mv-dash-expert">
          <div>
            <h3 style={{ marginBottom: 4 }}>Laat uw antwoorden toetsen door een expert</h3>
            <p className="mv-klein" style={{ margin: 0 }}>Met Value Scan Expert toetst een expert uw dossier aan uw cijfers en documenten. De € 495 van Compleet worden binnen het jaar verrekend.</p>
          </div>
          <a className="mv-btn mv-btn-licht" href="/contact/?vraag=expert">Plan een kennismaking</a>
        </div>
      )}
    </div>
  );
}

export default async function MijnValueScan({ searchParams }) {
  const email = await huidigeKlant();
  const sp = await searchParams;
  if (!email) return <Aanmelden link={sp?.link} afgemeld={sp?.afgemeld} terug={sp?.terug} />;

  const volledigBoek = existsSync(path.join(process.cwd(), "private", "the-sellable-company-volledig.pdf"));
  const tokens = await dossiersVanKlant(email);
  const dossiers = (await Promise.all(tokens.map((t) => haalScan(t)))).filter((s) => s && s.email?.toLowerCase() === email)
    .sort((a, b) => (b.aangemaakt || "").localeCompare(a.aangemaakt || ""));
  const voornaam = (dossiers[0]?.contactnaam || "").split(" ")[0];

  return (
    <section className="mv-wrap mv-sectie" style={{ paddingTop: 40 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <div>
          <span className="mv-note">Mijn Value Scan</span>
          <h1 style={{ marginBottom: 4, fontSize: "clamp(1.9rem,3.6vw,2.8rem)" }}>Uw persoonlijke ruimte</h1>
          <p className="mv-klein" style={{ margin: 0 }}>Aangemeld als {email}</p>
        </div>
        <form method="post" action="/api/uitloggen/"><button className="mv-btn mv-btn-licht" type="submit">Afmelden</button></form>
      </div>

      {dossiers.length === 0 && (
        <div className="mv-card" style={{ marginTop: 28 }}>
          <h3>Er is nog geen dossier gekoppeld aan dit adres</h3>
          <p>Bestelde u Value Scan Compleet? Dan maken we uw dossier aan zodra de betaling binnen is. Vragen? Mail <a href="mailto:deruyck@masterma.be">deruyck@masterma.be</a>.</p>
        </div>
      )}
      {dossiers.map((s) => <Dossier key={s.token} s={s} volledigBoek={volledigBoek} voornaam={voornaam} />)}
    </section>
  );
}
