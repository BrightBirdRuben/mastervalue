// Producten die online besteld worden. De server bepaalt altijd zelf het bedrag (nooit de browser).
// Value Scan Expert wordt niet online verkocht: na een kennismaking volgt een eigen factuur.
// Online bestellen kan voorlopig alleen voor Belgische ondernemingen (21% btw).
export const BTW = 0.21;
export const PRODUCTEN = {
  compleet: { code: "compleet", naam: "Value Scan Compleet", excl: 495, toegangMaanden: 12 },
};
export const incl = (excl) => Math.round(excl * (1 + BTW) * 100) / 100;
export const euro = (n) => "€ " + n.toLocaleString("nl-BE", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
