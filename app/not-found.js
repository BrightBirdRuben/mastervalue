import Omhulsel from "@/src/site/Omhulsel";
export const metadata = { title: "Pagina niet gevonden", robots: { index: false } };
export default function NietGevonden() {
  return (
    <Omhulsel>
      <section className="mv-smal mv-sectie">
        <span className="mv-note">404</span>
        <h1>Deze pagina bestaat niet (meer)</h1>
        <p className="mv-lead">Misschien is het adres verkeerd getypt, of verhuisde de pagina. Hier vindt u wellicht wat u zocht:</p>
        <ul>
          <li><a href="/scan/">De gratis Self Value Scan</a></li>
          <li><a href="/methode/">De methode en de twaalf domeinen</a></li>
          <li><a href="/the-sellable-company/">Het boek De essentie</a></li>
          <li><a href="/contact/">Contact</a></li>
        </ul>
      </section>
    </Omhulsel>
  );
}
