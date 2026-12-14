# Changelog

## 1.0.0
- Core logic extracted to `src/cleaner.js` (browser + Node, no dependencies).
- Validation against the official list of Brazilian DDDs (not just `>= 11`).
- Support for `0` trunk prefix (`011 …`) and `+55` country code.
- Tokens without digits (names/headers in CSVs) are ignored instead of counted as invalid.
- Duplicates and invalid entries are reported separately.
- New `formatado` column, e.g. `(11) 98765-4321`.
- Unit tests (`node --test`), CI and GitHub Pages deploy.
