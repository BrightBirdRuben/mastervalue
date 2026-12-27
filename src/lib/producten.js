// Producten en prijzen. De server bepaalt altijd zelf het bedrag (nooit de browser).
export const BTW = 0.21;
export const PRODUCTEN = {
  compleet: { code: "compleet", naam: "Value Scan Compleet", excl: 495, toegangMaanden: 12 },
  expert: { code: "expert", naam: "Value Scan Expert", excl: 1500, toegangMaanden: 12 },
  "expert-upgrade": { code: "expert-upgrade", naam: "Value Scan Expert (upgrade vanaf Compleet)", excl: 1005, toegangMaanden: 12 },
};
export const incl = (excl) => Math.round(excl * (1 + BTW) * 100) / 100;
export const euro = (n) => "€ " + n.toLocaleString("nl-BE", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
