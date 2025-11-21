// Italian codice fiscale validation.
const ODD = { 0: 1, 1: 0, 2: 5, 3: 7, 4: 9, 5: 13, 6: 15, 7: 17, 8: 19, 9: 21,
  A: 1, B: 0, C: 5, D: 7, E: 9, F: 13, G: 15, H: 17, I: 19, J: 21,
  K: 2, L: 4, M: 18, N: 20, O: 11, P: 3, Q: 6, R: 8, S: 12, T: 14,
  U: 16, V: 10, W: 22, X: 25, Y: 24, Z: 23 };
const MONTHS = "ABCDEHLMPRST";

const even = (ch) => (/[0-9]/.test(ch) ? Number(ch) : ch.charCodeAt(0) - 65);

export function controlChar(first15) {
  let total = 0;
  for (let i = 0; i < first15.length; i++) total += i % 2 === 0 ? ODD[first15[i]] : even(first15[i]);
  return String.fromCharCode(65 + (total % 26));
}

export function validateCodiceFiscale(code) {
  const s = code.replace(/\s/g, "").toUpperCase();
  if (!/^[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]$/.test(s)) return { valid: false, reason: "does not match the 16 character pattern" };
  const expected = controlChar(s.slice(0, 15));
  const monthCh = s[8];
  if (!MONTHS.includes(monthCh)) return { valid: false, reason: "month letter is not one of ABCDEHLMPRST" };
  let day = Number(s.slice(9, 11));
  const sex = day > 40 ? "F" : "M";
  if (day > 40) day -= 40;
  if (day < 1 || day > 31) return { valid: false, reason: "day of birth is out of range" };
  if (s[15] !== expected) return { valid: false, expected_check: expected, reason: "check character does not match" };
  return { valid: true, reason: null, birth_year_2: Number(s.slice(6, 8)), birth_month: MONTHS.indexOf(monthCh) + 1, birth_day: day, sex, place_code: s.slice(11, 15) };
}
