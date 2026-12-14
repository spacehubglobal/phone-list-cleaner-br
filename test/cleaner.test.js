const test = require("node:test");
const assert = require("node:assert/strict");
const { clean, classify, toCsv } = require("../src/cleaner.js");

test("formats a mobile number with punctuation", () => {
  const r = classify("(11) 98765-4321");
  assert.equal(r.ok, true);
  assert.equal(r.e164, "+5511987654321");
  assert.equal(r.type, "Celular");
  assert.equal(r.formatted, "(11) 98765-4321");
});

test("formats a landline", () => {
  const r = classify("11 3500-1234");
  assert.equal(r.e164, "+551135001234");
  assert.equal(r.type, "Fixo");
  assert.equal(r.formatted, "(11) 3500-1234");
});

test("accepts +55 prefix and trunk 0 prefix", () => {
  assert.equal(classify("+55 21 99999-0000").e164, "+5521999990000");
  assert.equal(classify("011 98765-4321").e164, "+5511987654321");
  assert.equal(classify("0 11 3500-1234".replace(/ /g, "")).e164, "+551135001234");
});

test("DDD 55 (RS) is not mistaken for country code", () => {
  assert.equal(classify("55 3500-1234").e164, "+55553500" + "1234");
  assert.equal(classify("(55) 99999-1234").e164, "+5555999991234");
});

test("rejects invalid input", () => {
  assert.equal(classify("123").reason, "invalid_length");
  assert.equal(classify("10 98765-4321").reason, "invalid_ddd");
  assert.equal(classify("11 88765-4321").reason, "invalid_number"); // 9 digits not starting with 9
  assert.equal(classify("11 6500-1234").reason, "invalid_number"); // legacy 8-digit mobile
  assert.equal(classify("abc").reason, "no_digits");
});

test("clean() dedupes and counts", () => {
  const input = [
    "(11) 98765-4321",
    "11 3500-1234",
    "+55 21 99999-0000",
    "(11) 98765-4321",
    "lixo",
    "12345",
  ].join("\n");
  const { rows, stats } = clean(input);
  assert.equal(rows.length, 3);
  assert.deepEqual(stats, { valid: 3, mobile: 2, landline: 1, duplicates: 1, invalid: 1 });
});

test("clean() handles CSV with names and separators", () => {
  const { rows, stats } = clean('nome,telefone\n"Ana","(11) 98765-4321"\nBia;21 99999-0000');
  assert.equal(rows.length, 2);
  assert.equal(stats.invalid, 0);
});

test("toCsv() output", () => {
  const { rows } = clean("11987654321");
  assert.equal(
    toCsv(rows),
    "numero_e164,ddd,tipo,formatado\n+5511987654321,11,Celular,(11) 98765-4321"
  );
});
