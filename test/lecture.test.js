"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { lireMontant, lesDeux, formaterChiffres, toWords, enLettres, MAX } = require("..");

test("montants saisis sous différentes formes", () => {
  const cas = [
    [1250000, 1250000],
    [1250000n, 1250000],
    ["1250000", 1250000],
    ["1 250 000", 1250000],
    ["1 250 000", 1250000],
    ["1 250 000", 1250000],
    ["1.250.000", 1250000],
    ["1,250,000", 1250000],
    ["1'250'000", 1250000],
    ["1 250 000,00", 1250000],
    ["1.250.000,00", 1250000],
    ["1,250,000.00", 1250000],
    ["1250000.0", 1250000],
    ["1 250 000 Ar", 1250000],
    ["1250000Ar", 1250000],
    ["Ar 1 500", 1500],
    ["MGA 1 500", 1500],
    ["1 500 ariary", 1500],
    ["1,250", 1250],
    ["007", 7],
    ["0", 0],
    [" 42 ", 42],
    [1500.0, 1500]
  ];
  for (const [saisie, attendu] of cas) {
    assert.equal(lireMontant(saisie), attendu, String(saisie));
  }
});

test("montants refusés", () => {
  const refus = [
    [-5, /négatif/],
    ["-5", /négatif/],
    [-5n, /négatif/],
    [12.5, /décimales/],
    ["12,5", /décimales/],
    ["1 250,50", /décimales/],
    ["0,500", /décimales/],
    ["", /Aucun/],
    ["   ", /Aucun/],
    ["douze", /illisible/],
    ["1.2.3", /illisible/],
    ["1,2345", /décimales/],
    ["1.250,000.00", /illisible/],
    [NaN, /nombre/],
    [Infinity, /nombre/],
    [null, /nombre ou un texte/],
    [MAX + 1, /trop grand/],
    ["1 000 000 000 000", /trop grand/],
    [10n ** 13n, /trop grand/]
  ];
  for (const [saisie, motif] of refus) {
    assert.throws(() => lireMontant(saisie), motif, String(saisie));
  }
});

test("les erreurs ont un nom reconnaissable", () => {
  try {
    lireMontant("abc");
    assert.fail("aurait dû échouer");
  } catch (e) {
    assert.equal(e.name, "AriaryLettresError");
    assert.ok(e instanceof RangeError);
  }
});

test("lesDeux renvoie le français et le malagasy", () => {
  assert.deepEqual(lesDeux("2 026"), {
    montant: 2026,
    fr: "deux mille vingt-six ariary",
    mg: "enina amby roapolo sy roa arivo ariary"
  });
});

test("noms anglais et langue inconnue", () => {
  assert.equal(toWords(21, { lang: "mg" }), "iraika amby roapolo ariary");
  assert.throws(() => enLettres(1, { langue: "en" }), /Langue inconnue/);
});

test("formaterChiffres", () => {
  assert.equal(formaterChiffres(1250000), "1 250 000");
  assert.equal(formaterChiffres("999"), "999");
});

test("import ESM", async () => {
  const mod = await import("../index.mjs");
  assert.equal(mod.enLettres(1000, { langue: "mg" }), "arivo ariary");
  assert.equal(mod.default.francais(80), "quatre-vingts");
});
