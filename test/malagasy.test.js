"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { malagasy, enLettres } = require("..");

// Les exemples marqués * sont des formes attestées citées dans la documentation
// linguistique du projet malagasy-numberwords ; les autres en découlent.
const CAS = [
  [0, "aotra"],
  [1, "iray"],
  [10, "folo"],
  [11, "iraika ambin'ny folo"], // *
  [12, "roa ambin'ny folo"], // *
  [19, "sivy ambin'ny folo"], // *
  [20, "roapolo"], // *
  [21, "iraika amby roapolo"],
  [23, "telo amby roapolo"], // *
  [25, "dimy amby roapolo"], // *
  [50, "dimampolo"], // *
  [78, "valo amby fitopolo"], // *
  [90, "sivifolo"], // *
  [100, "zato"], // *
  [101, "iraika amby zato"],
  [105, "dimy amby zato"],
  [111, "iraika ambin'ny folo amby zato"],
  [132, "roa amby telopolo amby zato"], // *
  [145, "dimy amby efapolo amby zato"], // *
  [200, "roanjato"], // *
  [201, "iray sy roanjato"],
  [205, "dimy sy roanjato"], // *
  [245, "dimy amby efapolo sy roanjato"], // *
  [348, "valo amby efapolo sy telonjato"], // *
  [1000, "arivo"], // *
  [1005, "dimy sy arivo"], // *
  [1100, "zato sy arivo"],
  [2000, "roa arivo"], // *
  [2026, "enina amby roapolo sy roa arivo"], // *
  [2586, "enina amby valopolo sy dimanjato sy roa arivo"], // *
  [10000, "iray alina"], // *
  [10005, "dimy sy iray alina"], // *
  [30000, "telo alina"], // *
  [100000, "iray hetsy"], // *
  [1000000, "iray tapitrisa"],
  [1569753, "telo amby dimampolo sy fitonjato sy sivy arivo sy enina alina sy dimy hetsy sy iray tapitrisa"], // *
  [2000000, "roa tapitrisa"],
  [280000000, "valopolo sy roanjato tapitrisa"], // *
  [1000000000, "arivo tapitrisa"],
  [170280000000, "valopolo sy roanjato sy fito alina sy iray hetsy tapitrisa"], // *
  [1250000, "dimy alina sy roa hetsy sy iray tapitrisa"],
  [999999999999, "sivy amby sivifolo sy sivinjato sy sivy arivo sy sivy alina sy sivy hetsy sy sivy amby sivifolo sy sivinjato sy sivy arivo sy sivy alina sy sivy hetsy tapitrisa"]
];

for (const [n, attendu] of CAS) {
  test(`malagasy : ${n}`, () => {
    assert.equal(malagasy(n), attendu);
  });
}

test("montant en malagasy avec la devise", () => {
  assert.equal(enLettres(20, { langue: "mg" }), "roapolo ariary"); // *
  assert.equal(enLettres(10000, { langue: "mg" }), "iray alina ariary"); // *
  assert.equal(enLettres(100000, { langue: "mg" }), "iray hetsy ariary"); // *
  assert.equal(enLettres(1000000, { langue: "mg" }), "iray tapitrisa ariary");
  assert.equal(enLettres(1500, { langue: "mg", devise: false }), "dimanjato sy arivo");
  assert.equal(enLettres(1500, { langue: "mg", majuscule: "premiere" }), "Dimanjato sy arivo ariary");
});

test("aucun nombre de 1 à 20 000 ne donne de double espace ni de lien en trop", () => {
  for (let n = 1; n <= 20000; n++) {
    const t = malagasy(n);
    assert.ok(!/\s{2}/.test(t), `${n} : ${t}`);
    assert.ok(!/^(sy|amby)|(sy|amby|ambin'ny)$/.test(t), `${n} : ${t}`);
    assert.ok(!/\biray (amby|ambin'ny)\b/.test(t), `${n} : ${t}`);
  }
});
