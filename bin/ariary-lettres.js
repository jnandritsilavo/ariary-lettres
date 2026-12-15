#!/usr/bin/env node
"use strict";

const lib = require("../ariary-lettres.js");

const AIDE = `ariary-lettres : écrire un montant en ariary en toutes lettres.

Utilisation :
  ariary-lettres [options] <montant>...
  echo "1 250 000" | ariary-lettres [options]     (un montant par ligne)

Options :
  --fr              français seulement
  --mg              malagasy seulement
  --sans-devise     ne pas ajouter « ariary »
  --1990            orthographe rectifiée de 1990 (français)
  --majuscule=MODE  premiere, mots ou toutes
  --json            sortie JSON
  -h, --help        cette aide
  -v, --version     version

Exemples :
  ariary-lettres 1250000
  ariary-lettres --mg "2 026"
  ariary-lettres --fr --majuscule=premiere 15000
`;

function analyser(args) {
  const opts = { langues: ["fr", "mg"], devise: true, orthographe: "classique", majuscule: "aucune", json: false };
  const montants = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "-h" || a === "--help") return { aide: true };
    if (a === "-v" || a === "--version") return { version: true };
    if (a === "--fr") opts.langues = ["fr"];
    else if (a === "--mg") opts.langues = ["mg"];
    else if (a === "--sans-devise") opts.devise = false;
    else if (a === "--1990") opts.orthographe = "1990";
    else if (a === "--json") opts.json = true;
    else if (a.startsWith("--majuscule=")) opts.majuscule = a.slice("--majuscule=".length);
    else if (a === "--majuscule") opts.majuscule = args[++i];
    else if (a === "--") {
      montants.push(...args.slice(i + 1));
      break;
    }
    else if (/^--?[a-z]/i.test(a)) throw new Error(`Option inconnue : ${a}`);
    else montants.push(a);
  }
  return { opts, montants };
}

function convertir(saisie, opts) {
  const n = lib.lireMontant(saisie);
  const res = { montant: n };
  for (const langue of opts.langues) {
    res[langue] = lib.enLettres(n, {
      langue,
      devise: opts.devise,
      orthographe: opts.orthographe,
      majuscule: opts.majuscule
    });
  }
  return res;
}

function afficher(resultats, opts) {
  if (opts.json) {
    process.stdout.write(JSON.stringify(resultats.length === 1 ? resultats[0] : resultats, null, 2) + "\n");
    return;
  }
  const lignes = [];
  for (const r of resultats) {
    if (r.erreur) {
      lignes.push(`${r.saisie} : erreur : ${r.erreur}`);
      continue;
    }
    if (resultats.length > 1 || opts.langues.length > 1) {
      lignes.push(`${lib.formaterChiffres(r.montant)} Ar`);
      for (const l of opts.langues) lignes.push(`  ${l} : ${r[l]}`);
    } else {
      lignes.push(r[opts.langues[0]]);
    }
  }
  process.stdout.write(lignes.join("\n") + "\n");
}

function executer(montants, opts) {
  let echec = false;
  const resultats = montants.map((saisie) => {
    try {
      return convertir(saisie, opts);
    } catch (e) {
      echec = true;
      return { saisie, erreur: e.message };
    }
  });
  if (opts.json) {
    afficher(resultats, opts);
  } else {
    afficher(resultats.filter((r) => !r.erreur), opts);
    for (const r of resultats.filter((r) => r.erreur)) {
      process.stderr.write(`« ${r.saisie} » : ${r.erreur}\n`);
    }
  }
  process.exitCode = echec ? 1 : 0;
}

function principal() {
  let analyse;
  try {
    analyse = analyser(process.argv.slice(2));
  } catch (e) {
    process.stderr.write(e.message + "\n\n" + AIDE);
    process.exitCode = 2;
    return;
  }
  if (analyse.aide) return void process.stdout.write(AIDE);
  if (analyse.version) return void process.stdout.write(require("../package.json").version + "\n");

  const { opts, montants } = analyse;
  if (montants.length) return executer(montants, opts);

  if (process.stdin.isTTY) {
    process.stdout.write(AIDE);
    process.exitCode = 2;
    return;
  }
  let donnees = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (d) => (donnees += d));
  process.stdin.on("end", () => {
    const lignes = donnees.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    executer(lignes, opts);
  });
}

principal();
