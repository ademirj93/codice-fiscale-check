# Codice fiscale validator (runs in your browser)

Verify the check character of an Italian codice fiscale and read the birth date and sex out of it.

An Italian onboarding form will usually ask for the codice fiscale, and it is easy to mistype. The last character is a checksum over the other fifteen, and the middle of the code encodes the birth date and sex, so you can validate it and cross-check it against the date of birth the person entered, with no lookup.

## Install and run

Open `index.html` through any static server. ES modules do not load from `file://`, so from the repository folder:

```bash
cd codice-fiscale-check
python -m http.server 8000
# then open http://localhost:8000
```

Everything runs in the browser and nothing is uploaded. To host it, publish the repo with GitHub Pages (Settings, Pages, deploy from the main branch).

## Example

The logic lives in `src/core.js` and has no DOM dependency, so you can import it into your own page or bundler too:

```js
import { validateCodiceFiscale } from "./src/core.js";

const result = validateCodiceFiscale("RSSMRA85T10A562S");
console.log(result);
```

## Details

- Requires 16 letters and digits in the standard pattern.
- Computes the control character from the odd-position and even-position value tables, modulo 26.
- Reads the year (two digits), the month letter (ABCDEHLMPRST) and the day. A day above 40 means female and is reduced by 40.
- Returns the cadastral place code (a letter and three digits) as is.

## Known limits

- The century is not encoded, so only the two-digit year is returned.
- Codes where digits were replaced by letters to resolve duplicates (omocodia) are not decoded.
- The place code is not looked up.

## Contributing

Run `node --test`. The cases in `test/cases.json` come from published examples where those exist and from hand-checked values otherwise.

## Next step

When a number has to be tied to a real document and a real person, FaceOnLive's ID document recognition and liveness SDKs cover the card and the selfie.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
