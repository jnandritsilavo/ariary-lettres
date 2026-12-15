"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { francais, enLettres } = require("..");

const CLASSIQUE = [
  [0, "zéro"],
  [1, "un"],
  [10, "dix"],
  [16, "seize"],
  [17, "dix-sept"],
  [21, "vingt et un"],
  [22, "vingt-deux"],
  [31, "trente et un"],
  [61, "soixante et un"],
  [70, "soixante-dix"],
  [71, "soixante et onze"],
  [72, "soixante-douze"],
  [79, "soixante-dix-neuf"],
  [80, "quatre-vingts"],
  [81, "quatre-vingt-un"],
  [90, "quatre-vingt-dix"],
  [91, "quatre-vingt-onze"],
  [99, "quatre-vingt-dix-neuf"],
  [100, "cent"],
  [101, "cent un"],
  [180, "cent quatre-vingts"],
  [200, "deux cents"],
  [201, "deux cent un"],
  [280, "deux cent quatre-vingts"],
  [1000, "mille"],
  [1001, "mille un"],
  [1100, "mille cent"],
  [1990, "mille neuf cent quatre-vingt-dix"],
  [2000, "deux mille"],
  [2026, "deux mille vingt-six"],
  [21000, "vingt et un mille"],
  [80000, "quatre-vingt mille"],
  [80080, "quatre-vingt mille quatre-vingts"],
  [100000, "cent mille"],
  [200000, "deux cent mille"],
  [1000000, "un million"],
  [1250000, "un million deux cent cinquante mille"],
  [2000000, "deux millions"],
  [80000000, "quatre-vingts millions"],
  [200000000, "deux cents millions"],
  [1000000000, "un milliard"],
  [3000000500, "trois milliards cinq cents"],
  [999999999999, "neuf cent quatre-vingt-dix-neuf milliards neuf cent quatre-vingt-dix-neuf millions neuf cent quatre-vingt-dix-neuf mille neuf cent quatre-vingt-dix-neuf"]
];

for (const [n, attendu] of CLASSIQUE) {
  test(`français classique : ${n}`, () => {
    assert.equal(francais(n), attendu);
  });
}

const R1990 = [
  [21, "vingt-et-un"],
  [71, "soixante-et-onze"],
  [200, "deux-cents"],
  [1221, "mille-deux-cent-vingt-et-un"],
  [21000, "vingt-et-un-mille"],
  [80000, "quatre-vingt-mille"],
  [2300000, "deux millions trois-cent-mille"],
  [1000000, "un million"]
];

for (const [n, attendu] of R1990) {
  test(`français 1990 : ${n}`, () => {
    assert.equal(francais(n, { orthographe: "1990" }), attendu);
  });
}

test("montant en français avec la devise", () => {
  assert.equal(enLettres(1500), "mille cinq cents ariary");
  assert.equal(enLettres(1000000), "un million d'ariary");
  assert.equal(enLettres(3000000000), "trois milliards d'ariary");
  assert.equal(enLettres(1000200), "un million deux cents ariary");
  assert.equal(enLettres(0), "zéro ariary");
  assert.equal(enLettres(1500, { devise: false }), "mille cinq cents");
});

test("majuscules", () => {
  assert.equal(enLettres(1500, { majuscule: "premiere" }), "Mille cinq cents ariary");
  assert.equal(enLettres(22, { majuscule: "mots" }), "Vingt-Deux Ariary");
  assert.equal(enLettres(1500, { majuscule: "toutes" }), "MILLE CINQ CENTS ARIARY");
  assert.throws(() => enLettres(1, { majuscule: "x" }), /majuscule/);
});
