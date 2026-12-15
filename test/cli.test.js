"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const BIN = path.join(__dirname, "..", "bin", "ariary-lettres.js");

function lancer(args, entree) {
  return spawnSync(process.execPath, [BIN, ...args], { input: entree, encoding: "utf8" });
}

test("une langue, un montant", () => {
  const r = lancer(["--mg", "2 026"]);
  assert.equal(r.status, 0);
  assert.equal(r.stdout, "enina amby roapolo sy roa arivo ariary\n");
});

test("les deux langues par défaut", () => {
  const r = lancer(["1000000"]);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /fr : un million d'ariary/);
  assert.match(r.stdout, /mg : iray tapitrisa ariary/);
});

test("options", () => {
  const r = lancer(["--fr", "--1990", "--sans-devise", "--majuscule=premiere", "21"]);
  assert.equal(r.stdout, "Vingt-et-un\n");
});

test("JSON", () => {
  const r = lancer(["--json", "80"]);
  assert.deepEqual(JSON.parse(r.stdout), {
    montant: 80,
    fr: "quatre-vingts ariary",
    mg: "valopolo ariary"
  });
});

test("lecture ligne par ligne et erreurs", () => {
  const r = lancer(["--fr"], "1500\n\n12,5\n");
  assert.equal(r.status, 1);
  assert.match(r.stdout, /mille cinq cents ariary/);
  assert.match(r.stderr, /12,5.*sans décimales/);
});

test("option inconnue", () => {
  const r = lancer(["--zz"]);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Option inconnue/);
});
