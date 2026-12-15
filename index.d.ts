export type Montant = number | bigint | string;

export interface Options {
  /** "fr" (par défaut) ou "mg". */
  langue?: "fr" | "mg";
  /** Alias anglais de `langue`. */
  lang?: "fr" | "mg";
  /** Ajoute « ariary » à la fin (par défaut : true). */
  devise?: boolean;
  /** "aucune" (par défaut), "premiere", "mots" ou "toutes". */
  majuscule?: "aucune" | "premiere" | "première" | "mots" | "toutes";
  /** Français seulement : "classique" (par défaut) ou "1990". */
  orthographe?: "classique" | "1990" | 1990;
}

export interface LesDeux {
  montant: number;
  fr: string;
  mg: string;
}

/** 999 999 999 999 */
export const MAX: number;
export function enLettres(montant: Montant, options?: Options): string;
export function lesDeux(montant: Montant, options?: Omit<Options, "langue" | "lang">): LesDeux;
export function francais(montant: Montant, options?: Pick<Options, "orthographe">): string;
export function malagasy(montant: Montant): string;
export function lireMontant(montant: Montant): number;
export function formaterChiffres(montant: Montant): string;

export const toWords: typeof enLettres;
export const both: typeof lesDeux;
export const french: typeof francais;
export const parseAmount: typeof lireMontant;
export const formatDigits: typeof formaterChiffres;

declare const _default: {
  MAX: number;
  enLettres: typeof enLettres;
  lesDeux: typeof lesDeux;
  francais: typeof francais;
  malagasy: typeof malagasy;
  lireMontant: typeof lireMontant;
  formaterChiffres: typeof formaterChiffres;
  toWords: typeof enLettres;
  both: typeof lesDeux;
  french: typeof francais;
  parseAmount: typeof lireMontant;
  formatDigits: typeof formaterChiffres;
};
export default _default;
