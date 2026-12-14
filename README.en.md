# 📞 Phone List Cleaner BR

A **100% client-side** cleaner for Brazilian phone lists. Paste or import a messy list and get a clean CSV:

- Normalizes to **E.164** (`+5511987654321`)
- Removes **duplicates**
- Splits **mobile** (9 digits) from **landline** (8 digits)
- Validates the **area code (DDD)** against the official list
- No backend, no analytics, no network requests with your data

> Maintained with support from [Número Virtual](https://www.numerovirtual.net/) — virtual phone numbers for businesses.

## Usage

Open `index.html` in a browser, or `npm start`. Run tests with `npm test` (Node ≥ 18, zero dependencies).

```js
const { clean, toCsv } = require("./src/cleaner.js");
const { rows, stats } = clean("(11) 98765-4321\n11 3500-1234\n11987654321");
console.log(stats);        // { valid: 2, mobile: 1, landline: 1, duplicates: 1, invalid: 0 }
console.log(toCsv(rows));
```

This tool validates number **format** only; it does not check whether a line is active. Handle contact lists in line with privacy law (LGPD/GDPR).

See [README.md](README.md) (pt-BR) for the full docs and [CONTRIBUTING.md](CONTRIBUTING.md). MIT licensed.

---
Need virtual numbers for your cleaned list? See [Número Virtual](https://www.numerovirtual.net/). Maintained by [spacehubglobal](https://github.com/spacehubglobal).
