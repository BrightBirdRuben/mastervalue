"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { vDomeinen, WEET_NIET } from "@/src/data/volledig-config";
import { geldt } from "@/src/lib/volledig-scoring";
import ACTIES from "@/src/data/acties.json";

const SCORE = { 0: "Nog niet", 1: "Gedeeltelijk", 2: "Op orde", [WEET_NIET]: "Weet ik niet" };
const LEEG = { status: "open", wie: "", deadline: "", notitie: "", bewijs: false };

export default function Werkpunten() {
  const { token } = useParams();
  const [d, setD] = useState(null);
  const [fout, setFout] = useState("");
  const [filter, setFilter] = useState("open");
  const [bewaar, setBewaar] = useState("");
  const wachtrij = useRef({});
  const timer = useRef(null);

  useEffect(() => {
    fetch(`/api/mijn/${token}/werkpunten/`, { cache: "no-store" }).then(async (r) => {
      const j = await r.json().catch(() => ({}));
      if (r.status === 401) { location.href = `/mijn-value-scan/?terug=${encodeURIComponent(location.pathname)}`; return; }
      if (!r.ok) return setFout(j.fout || "Dit dossier kunnen we niet openen.");
      setD(j);
    });
  }, [token]);

  async function bewaarNu() {
    const data = wachtrij.current;
    wachtrij.current = {};
    setBewaar("Bezig met bewaren…");
    const r = await fetch(`/api/mijn/${token}/werkpunten/`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ werkpunten: data }) }).catch(() => null);
    if (r?.ok) setBewaar("Alles bewaard");
    else {
      wachtrij.current = { ...data, ...wachtrij.current };
      setBewaar(r?.status === 401 ? "Niet bewaard: meld u opnieuw aan" : "Niet bewaard, we proberen opnieuw…");
      if (r?.status !== 401) { clearTimeout(timer.current); timer.current = setTimeout(bewaarNu, 4000); }
    }
  }

  function zet(id, veld, waarde) {
    setD((o) => {
      const w = { ...LEEG, ...o.werkpunten[id], [veld]: waarde };
      wachtrij.current[id] = w;
      return { ...o, werkpunten: { ...o.werkpunten, [id]: w } };
    });
    setBewaar("Wijzigingen…");
    clearTimeout(timer.current);
    timer.current = setTimeout(bewaarNu, 800);
  }

  const lijst = useMemo(() => {
    if (!d) return [];
    return vDomeinen.map((dm) => ({
      ...dm,
      items: dm.werkpunten.filter((w) => geldt(w, d.sector)).map((w) => {
        const val = d.validatie?.[w.id];
        const score = val !== undefined && val !== "" && val !== "nvt" ? Number(val) : d.scores[w.id];
        return { ...w, score, gevalideerd: val !== undefined && val !== "", volg: { ...LEEG, ...d.werkpunten[w.id] }, actie: ACTIES[w.id] };
      }).filter((w) => filter === "alle" || (filter === "open" ? w.score !== 2 && w.volg.status !== "klaar" : w.volg.status === filter)),
    })).filter((dm) => dm.items.length);
  }, [d, filter]);

  if (fout) return <section className="mv-smal mv-sectie"><h1>Werkpunten</h1><p>{fout}</p><a href="/mijn-value-scan/">Terug naar Mijn Value Scan</a></section>;
  if (!d) return <section className="mv-smal mv-sectie"><p className="mv-klein">Laden…</p></section>;

  const alle = Object.values(d.werkpunten);
  const tel = (s) => alle.filter((w) => w.status === s).length;
  const ingevuld = Object.keys(d.scores).length;

  return (
    <section className="mv-wrap mv-sectie">
      <a className="mv-klein" href="/mijn-value-scan/">← Mijn Value Scan</a> · <a className="mv-klein" href={`/mijn-value-scan/${token}/jaarplan/`}>Jaarplan</a> · <a className="mv-klein" href={`/mijn-value-scan/${token}/bewijsmap/`}>Bewijsmap</a>
      <span className="mv-note" style={{ display: "block", marginTop: 16 }}>Werkpunten · {d.bedrijf}</span>
      <h1>Van werkpunt naar bewijs</h1>
      <p className="mv-lead">
        Per werkpunt ziet u waar u staat, de aanpak uit <i>The Sellable Company</i> en het bewijsstuk dat een koper of bank wil zien. Duid een
        verantwoordelijke en een deadline aan, en houd de status bij.
      </p>
      {!ingevuld && <p className="mv-foutblok">U hebt de volledige scan nog niet ingevuld. Begin daar: dan weten we welke werkpunten open staan. <a href={`/volledig/${token}/`}>Naar de scan</a></p>}
      {!d.toegangActief && <p className="mv-foutblok">Uw toegang is verlopen. U kunt uw werkpunten nog bekijken, maar niet meer wijzigen.</p>}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", margin: "24px 0 8px", position: "sticky", top: 72, background: "#fff", padding: "10px 0", zIndex: 5 }}>
        {[["open", "Nog te doen"], ["bezig", `Bezig (${tel("bezig")})`], ["klaar", `Klaar (${tel("klaar")})`], ["alle", "Alle werkpunten"]].map(([k, t]) => (
          <button key={k} className={`mv-btn${filter === k ? "" : " mv-btn-licht"}`} style={{ padding: "8px 14px", fontSize: ".88rem" }} onClick={() => setFilter(k)}>{t}</button>
        ))}
        <span className="mv-klein" style={{ marginLeft: "auto" }} aria-live="polite">{bewaar}</span>
      </div>

      {lijst.length === 0 && <p className="mv-card">Geen werkpunten in deze selectie.</p>}
      {lijst.map((dm) => (
        <div key={dm.nr} style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: "1.3rem" }}><span style={{ color: "var(--gold)" }}>{String(dm.nr).padStart(2, "0")}</span> {dm.naam}</h2>
          <div className="mv-domeinen" style={{ gridTemplateColumns: "1fr" }}>
            {dm.items.map((w) => {
              const stappen = w.score === 1 ? w.actie?.s12 : w.score === 2 ? null : w.actie?.s01;
              return (
                <details key={w.id}>
                  <summary>
                    <span className="mv-dom-nr">{w.id}</span>
                    <span style={{ flex: 1 }}>{w.werkpunt}</span>
                    <span className="mv-klein" style={{ fontWeight: 600 }}>
                      {SCORE[w.score] ?? "Niet ingevuld"}{w.gevalideerd ? " (gevalideerd)" : ""} · {w.volg.status === "klaar" ? "✓ klaar" : w.volg.status === "bezig" ? "bezig" : "open"}
                    </span>
                  </summary>
                  <div className="mv-grid mv-grid-2" style={{ gap: 24, alignItems: "start" }}>
                    <div>
                      {stappen ? (
                        <>
                          <p style={{ marginBottom: 6 }}><b>{w.score === 1 ? "Van gedeeltelijk naar op orde" : "Eerste stappen"}</b></p>
                          <ol style={{ marginTop: 0 }}>{stappen.map((s) => <li key={s}>{s}</li>)}</ol>
                        </>
                      ) : <p><b>Op orde.</b> Houd het bewijsstuk actueel en klaar voor een koper of uw bank.</p>}
                      <p className="mv-klein" style={{ marginBottom: 6 }}><b>Bewijsstuk:</b> {w.bewijsstuk}</p>
                      {w.actie && <p className="mv-klein" style={{ marginBottom: 6 }}><b>Meetpunt:</b> {w.actie.meet}</p>}
                      {w.actie && <p className="mv-klein" style={{ marginBottom: 6 }}><b>Wie:</b> {w.actie.wie}</p>}
                      {w.actie && <p className="mv-klein"><b>Valkuil:</b> {w.actie.valk}</p>}
                      {w.actie?.hangt?.length > 0 && <p className="mv-klein"><b>Hangt af van:</b> {w.actie.hangt.join(", ")}</p>}
                    </div>
                    <div className="mv-form" style={{ gap: 12 }}>
                      <div className="mv-veld">
                        <label htmlFor={`s-${w.id}`}>Status</label>
                        <select id={`s-${w.id}`} value={w.volg.status} disabled={!d.toegangActief} onChange={(e) => zet(w.id, "status", e.target.value)}>
                          <option value="open">Open</option><option value="bezig">Bezig</option><option value="klaar">Klaar</option>
                        </select>
                      </div>
                      <div className="mv-grid mv-grid-2" style={{ gap: 12 }}>
                        <div className="mv-veld"><label htmlFor={`w-${w.id}`}>Verantwoordelijke</label><input id={`w-${w.id}`} type="text" value={w.volg.wie} disabled={!d.toegangActief} onChange={(e) => zet(w.id, "wie", e.target.value)} /></div>
                        <div className="mv-veld"><label htmlFor={`d-${w.id}`}>Deadline</label><input id={`d-${w.id}`} type="date" value={w.volg.deadline} disabled={!d.toegangActief} onChange={(e) => zet(w.id, "deadline", e.target.value)} style={{ font: "inherit", padding: "11px 12px", border: "1px solid #b9a984", borderRadius: 6 }} /></div>
                      </div>
                      <label className="mv-vink"><input type="checkbox" checked={!!w.volg.bewijs} disabled={!d.toegangActief} onChange={(e) => zet(w.id, "bewijs", e.target.checked)} /><span>Bewijsstuk klaar: <i>{w.bewijsstuk}</i></span></label>
                      <div className="mv-veld"><label htmlFor={`n-${w.id}`}>Notitie</label><textarea id={`n-${w.id}`} value={w.volg.notitie} disabled={!d.toegangActief} onChange={(e) => zet(w.id, "notitie", e.target.value)} maxLength={2000} style={{ minHeight: 80 }} /></div>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
