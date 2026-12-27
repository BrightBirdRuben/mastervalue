"use client";
import { usePathname } from "next/navigation";
import { NAV } from "./data";

export default function Kop() {
  const pad = usePathname() || "/";
  const actief = (href) => (pad.startsWith(href) ? "page" : undefined);
  return (
    <header className="mv-kop">
      <a className="mv-skip" href="#inhoud">Naar de inhoud</a>
      <div className="mv-wrap">
        <a className="mv-logo" href="/" aria-label="MASTER VALUE, naar de startpagina">MASTER <span>VALUE</span></a>
        <nav className="mv-nav" aria-label="Hoofdmenu">
          {NAV.map((n) => <a key={n.href} href={n.href} aria-current={actief(n.href)}>{n.tekst}</a>)}
        </nav>
        <div className="mv-kop-acties">
          <a className="mv-link mv-verberg-smal" href="/mijn-value-scan/" style={{ fontSize: ".9rem" }}>Mijn Value Scan</a>
          <a className="mv-btn" href="/scan/">Gratis Value Scan</a>
          <details className="mv-menu">
            <summary aria-label="Menu openen">Menu</summary>
            <nav className="mv-menu-paneel" aria-label="Menu">
              {NAV.map((n) => <a key={n.href} href={n.href} aria-current={actief(n.href)}>{n.tekst}</a>)}
              <a href="/mijn-value-scan/">Mijn Value Scan</a>
              <a className="mv-btn" href="/scan/">Start de gratis Value Scan</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
