import "./site.css";
import Kop from "./Kop";
import Voet from "./Voet";

export default function Omhulsel({ children }) {
  return (
    <div className="mv">
      <Kop />
      <main id="inhoud">{children}</main>
      <Voet />
    </div>
  );
}
