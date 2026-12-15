import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const lib = require("./ariary-lettres.js");

export const {
  MAX,
  enLettres,
  lesDeux,
  francais,
  malagasy,
  lireMontant,
  formaterChiffres,
  toWords,
  both,
  french,
  parseAmount,
  formatDigits
} = lib;

export default lib;
