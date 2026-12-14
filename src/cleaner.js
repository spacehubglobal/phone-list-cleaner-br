/*!
 * Phone List Cleaner BR — core logic (no DOM, no dependencies).
 * Works in the browser (window.PhoneCleaner) and in Node (require).
 * MIT License
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.PhoneCleaner = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Area codes (DDDs) currently assigned by Anatel.
  const VALID_DDDS = new Set([
    11, 12, 13, 14, 15, 16, 17, 18, 19,
    21, 22, 24, 27, 28,
    31, 32, 33, 34, 35, 37, 38,
    41, 42, 43, 44, 45, 46, 47, 48, 49,
    51, 53, 54, 55,
    61, 62, 63, 64, 65, 66, 67, 68, 69,
    71, 73, 74, 75, 77, 79,
    81, 82, 83, 84, 85, 86, 87, 88, 89,
    91, 92, 93, 94, 95, 96, 97, 98, 99,
  ]);

  const CSV_HEADER = "numero_e164,ddd,tipo,formatado";

  /**
   * Classify a single raw phone string.
   * @param {string} raw
   * @returns {{ok:true,e164:string,ddd:string,type:"Celular"|"Fixo",formatted:string}
   *          |{ok:false,reason:"no_digits"|"invalid_length"|"invalid_ddd"|"invalid_number"}}
   */
  function classify(raw) {
    let digits = String(raw).replace(/\D/g, "");
    if (!digits) return { ok: false, reason: "no_digits" };

    // Trunk prefix: 011 98765-4321 -> 11987654321
    if (digits[0] === "0" && (digits.length === 11 || digits.length === 12)) {
      digits = digits.slice(1);
    }
    // Country code: +55 ...
    if (digits.startsWith("55") && (digits.length === 12 || digits.length === 13)) {
      digits = digits.slice(2);
    }

    if (digits.length !== 10 && digits.length !== 11) {
      return { ok: false, reason: "invalid_length" };
    }

    const ddd = digits.slice(0, 2);
    const sub = digits.slice(2);
    if (!VALID_DDDS.has(Number(ddd))) return { ok: false, reason: "invalid_ddd" };

    let type;
    if (sub.length === 9 && sub[0] === "9") type = "Celular";
    else if (sub.length === 8 && /^[2-5]/.test(sub)) type = "Fixo";
    else return { ok: false, reason: "invalid_number" };

    const cut = sub.length - 4;
    return {
      ok: true,
      e164: "+55" + ddd + sub,
      ddd,
      type,
      formatted: "(" + ddd + ") " + sub.slice(0, cut) + "-" + sub.slice(cut),
    };
  }

  /**
   * Clean a free-form text blob (one number per line, or CSV/;/tab separated).
   * Tokens without any digit (names, headers) are ignored silently.
   */
  function clean(text) {
    const tokens = String(text)
      .split(/\r?\n|[,;\t]/)
      .map((s) => s.trim().replace(/^"|"$/g, "").trim())
      .filter(Boolean);

    const seen = new Set();
    const rows = [];
    const stats = { valid: 0, mobile: 0, landline: 0, duplicates: 0, invalid: 0 };

    for (const token of tokens) {
      const r = classify(token);
      if (!r.ok) {
        if (r.reason !== "no_digits") stats.invalid++;
        continue;
      }
      if (seen.has(r.e164)) {
        stats.duplicates++;
        continue;
      }
      seen.add(r.e164);
      rows.push({ e164: r.e164, ddd: r.ddd, type: r.type, formatted: r.formatted });
      if (r.type === "Celular") stats.mobile++;
      else stats.landline++;
    }
    stats.valid = rows.length;
    return { rows, stats };
  }

  function toCsv(rows) {
    return [CSV_HEADER]
      .concat(rows.map((r) => [r.e164, r.ddd, r.type, r.formatted].join(",")))
      .join("\n");
  }

  return { clean, classify, toCsv, VALID_DDDS, CSV_HEADER };
});
