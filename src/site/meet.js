// Google Analytics, alleen na toestemming en alleen op de openbare pagina's.
export const SLEUTEL = "cookiekeuze";
const GELDIG = 183 * 864e5; // na zes maanden vragen we het opnieuw
export const GELDIGE_ID = /^G-[A-Z0-9]{4,}$/;

export function keuze() {
  try {
    const x = JSON.parse(localStorage.getItem(SLEUTEL));
    return x && Date.now() - x.op < GELDIG ? x.ja : null;
  } catch {
    return null;
  }
}
export function bewaar(ja) {
  try { localStorage.setItem(SLEUTEL, JSON.stringify({ ja, op: Date.now() })); } catch {}
}

// Nooit meten in de persoonlijke ruimte, het beheer, rapporten en op pagina's met een persoonlijke code in het adres.
const NIET = /^\/(mijn-value-scan|volledig|beheer|scan\/rapport|boek-ontvangen|bestelling-ontvangen|nieuwsbrief-bevestigd|link-verlopen|api)(\/|$)/;
export const magMeten = (pad) => !NIET.test(pad || "/");

export function start(id) {
  window[`ga-disable-${id}`] = false;
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 15552000, page_location: adres() });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
}
// Alleen campagnegegevens (utm) blijven in het adres staan.
export function adres() {
  const u = new URL(location.href), uit = new URL(u.origin + u.pathname);
  u.searchParams.forEach((v, k) => { if (/^utm_/.test(k)) uit.searchParams.set(k, v); });
  return uit.href;
}
export function bekeken() {
  window.gtag?.("event", "page_view", { page_location: adres(), page_title: document.title });
}
export function pauze(id) { window[`ga-disable-${id}`] = true; }
export function stop(id) {
  window[`ga-disable-${id}`] = true;
  const host = location.hostname.split(".");
  document.cookie.split("; ").map((c) => c.split("=")[0]).filter((n) => /^_ga/.test(n)).forEach((n) => {
    ["", ...host.map((_, i) => host.slice(i).join("."))].forEach((d) => {
      document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    });
  });
}
// Een resultaat tellen, zonder gegevens over de persoon.
export function tel(naam) {
  if (typeof window !== "undefined" && keuze() === true && magMeten(location.pathname)) window.gtag?.("event", naam);
}
// De cookiemelding opnieuw tonen (knop "Cookies aanpassen").
export const OPEN_EVENT = "mv-cookiekeuze";
export function openKeuze() { window.dispatchEvent(new Event(OPEN_EVENT)); }
