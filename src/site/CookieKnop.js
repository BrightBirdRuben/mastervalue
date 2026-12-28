"use client";
import { openKeuze } from "./meet";
export default function CookieKnop() {
  return <button type="button" className="mv-cookieknop" onClick={openKeuze}>Cookies aanpassen</button>;
}
