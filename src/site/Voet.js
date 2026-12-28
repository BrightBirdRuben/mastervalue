import { BEDRIJF, MASTER_MA } from "./data";
import CookieKnop from "./CookieKnop";
import { GELDIGE_ID } from "./meet";

export default function Voet() {
  return (
    <footer className="mv-voet">
      <div className="mv-wrap">
        <div className="mv-voet-raster">
          <div>
            <a className="mv-logo" href="/">MASTER <span>VALUE</span></a>
            <p style={{ marginTop: 14 }}>Van ondernemer naar onderneming. Werk aan de waarde, de financierbaarheid en de overdraagbaarheid van uw bedrijf, volgens de methode van <i>The Sellable Company</i>.</p>
          </div>
          <div>
            <h4>Value Scan</h4>
            <ul>
              <li><a href="/value-scan/">Value Scan</a></li>
              <li><a href="/scan/">Gratis Value Scan Essentie</a></li>
              <li><a href="/voorbeeldrapport/">Voorbeeldrapport</a></li>
              <li><a href="/bestellen/">Bestellen</a></li>
              <li><a href="/trajecten/">Begeleiding</a></li>
            </ul>
          </div>
          <div>
            <h4>Meer</h4>
            <ul>
              <li><a href="/methode/">Methode en domeinen</a></li>
              <li><a href="/the-sellable-company/">Het boek</a></li>
              <li><a href="/over-ons/">Over ons</a></li>
              <li><a href={MASTER_MA.site}>MASTER M&amp;A</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`tel:${BEDRIJF.telefoonLink}`}>{BEDRIJF.telefoon}</a></li>
              <li><a href={`mailto:${BEDRIJF.email}`}>{BEDRIJF.email}</a></li>
              <li>{BEDRIJF.adres}<br />{BEDRIJF.postcode}</li>
              <li><a href="/contact/">Contactformulier</a></li>
            </ul>
          </div>
        </div>
        <div className="mv-voet-onder">
          <span>© {new Date().getFullYear()} {BEDRIJF.merk} is een merk van {BEDRIJF.naam} · {BEDRIJF.kbo}</span>
          <span>
            <a href="/privacy/">Privacy</a> · <a href="/cookies/">Cookies</a> ·{GELDIGE_ID.test(String(process.env.GA_ID || "").trim()) && <> <CookieKnop /> ·</>} <a href="/voorwaarden/">Voorwaarden</a> · <a href="/disclaimer/">Disclaimer</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
