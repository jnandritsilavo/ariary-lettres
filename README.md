# ariary-lettres

[![Tests](https://github.com/jnandritsilavo/ariary-lettres/actions/workflows/tests.yml/badge.svg)](https://github.com/jnandritsilavo/ariary-lettres/actions/workflows/tests.yml)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-green.svg)](LICENSE)

**Écrire un montant en ariary en toutes lettres, en français et en malagasy.**
Pour les factures, reçus, chèques, bons de commande et états de paiement.

*English version below.*

| Montant | Français | Malagasy |
|---:|---|---|
| 1 500 Ar | mille cinq cents ariary | dimanjato sy arivo ariary |
| 2 026 Ar | deux mille vingt-six ariary | enina amby roapolo sy roa arivo ariary |
| 15 000 Ar | quinze mille ariary | dimy arivo sy iray alina ariary |
| 250 000 Ar | deux cent cinquante mille ariary | dimy alina sy roa hetsy ariary |
| 1 000 000 Ar | un million d'ariary | iray tapitrisa ariary |
| 1 250 000 Ar | un million deux cent cinquante mille ariary | dimy alina sy roa hetsy sy iray tapitrisa ariary |

Quatre façons de l'utiliser, sans rien installer de plus :

1. **Une page web** qui marche hors ligne ;
2. **Des fonctions Excel** (`=ARIARY_FR(A1)`, `=ARIARY_MG(A1)`) ;
3. **Une bibliothèque JavaScript**, pour le navigateur et Node.js ;
4. **Une commande** pour le terminal.

---

## 1. Page web

Ouvrez `index.html` dans un navigateur, directement depuis votre disque : aucune connexion n'est nécessaire.

- saisie avec espaces de milliers automatiques ;
- résultat en français et en malagasy, avec un bouton pour copier ;
- options : avec ou sans « ariary », majuscules, orthographe de 1990 ;
- phrase de facture : « Arrêtée la présente facture à la somme de : … » ;
- plusieurs montants à la fois (un par ligne), avec un tableau à coller dans Excel.

## 2. Excel

1. Téléchargez [`excel/AriaryLettres.bas`](excel/AriaryLettres.bas).
2. Dans Excel, appuyez sur **Alt+F11**, puis **Fichier > Importer un fichier…** et choisissez `AriaryLettres.bas`.
3. Enregistrez le classeur au format **.xlsm** (classeur prenant en charge les macros).

Dans une cellule :

```text
=ARIARY_FR(A1)                       → mille cinq cents ariary
=ARIARY_FR(A1; "premiere")           → Mille cinq cents ariary
=ARIARY_MG(A1)                       → dimanjato sy arivo ariary
=ARIARY_LETTRES(A1; "mg"; FAUX)      → dimanjato sy arivo
=ARIARY_LETTRES(A1; "fr"; VRAI; "toutes"; "1990")
```

`ARIARY_LETTRES(montant; langue; devise; majuscule; orthographe)` :
langue `"fr"` ou `"mg"`, devise `VRAI`/`FAUX`, majuscule `"aucune"`, `"premiere"`, `"mots"` ou `"toutes"`,
orthographe `"classique"` ou `"1990"`. Une cellule vide, négative, décimale ou trop grande donne `#VALEUR!`.

Le séparateur d'arguments dépend de la langue d'Excel : `;` en français, `,` en anglais.

## 3. JavaScript

Aucune dépendance. Le même fichier `ariary-lettres.js` marche partout.

**Dans une page web :**

```html
<script src="ariary-lettres.js"></script>
<script>
  AriaryLettres.enLettres(15000);                       // "quinze mille ariary"
  AriaryLettres.enLettres(15000, { langue: "mg" });     // "dimy arivo sy iray alina ariary"
</script>
```

**Avec Node.js (18 ou plus) :**

```bash
npm install github:jnandritsilavo/ariary-lettres
```

```js
const { enLettres, lesDeux, francais, malagasy } = require("ariary-lettres");
// ou : import { enLettres } from "ariary-lettres";

enLettres("1 250 000");                     // "un million deux cent cinquante mille ariary"
enLettres(1250000, { langue: "mg" });       // "dimy alina sy roa hetsy sy iray tapitrisa ariary"
enLettres(21, { orthographe: "1990" });     // "vingt-et-un ariary"
enLettres(1500, { majuscule: "premiere" }); // "Mille cinq cents ariary"
lesDeux(2026);  // { montant: 2026, fr: "deux mille vingt-six ariary", mg: "enina amby roapolo sy roa arivo ariary" }
francais(80);   // "quatre-vingts"   (nombre seul, sans devise)
malagasy(11);   // "iraika ambin'ny folo"
```

### Options de `enLettres(montant, options)`

| Option | Valeurs | Par défaut |
|---|---|---|
| `langue` | `"fr"`, `"mg"` | `"fr"` |
| `devise` | `true` ajoute « ariary », `false` non | `true` |
| `majuscule` | `"aucune"`, `"premiere"`, `"mots"`, `"toutes"` | `"aucune"` |
| `orthographe` | `"classique"`, `"1990"` (français) | `"classique"` |

### Montants acceptés

Nombre, `BigInt` ou texte : `1250000`, `"1 250 000"`, `"1.250.000"`, `"1,250,000"`,
`"1 250 000,00"`, `"1 250 000 Ar"`, `"MGA 1 250 000"`.

Les montants négatifs, décimaux (par exemple `"12,50"`), vides ou supérieurs à
999 999 999 999 sont refusés avec une erreur claire (`AriaryLettresError`).

Autres fonctions : `lireMontant(texte)` renvoie l'entier lu, `formaterChiffres(1250000)` renvoie `"1 250 000"`.
Les noms anglais `toWords`, `both`, `french`, `parseAmount` et `formatDigits` existent aussi.
Les types TypeScript sont fournis (`index.d.ts`).

## 4. Ligne de commande

```bash
npx github:jnandritsilavo/ariary-lettres 1250000
# 1 250 000 Ar
#   fr : un million deux cent cinquante mille ariary
#   mg : dimy alina sy roa hetsy sy iray tapitrisa ariary

ariary-lettres --mg "2 026"                       # enina amby roapolo sy roa arivo ariary
ariary-lettres --fr --majuscule=premiere 15000    # Quinze mille ariary
ariary-lettres --json 80
cat montants.txt | ariary-lettres --fr            # un montant par ligne
```

Options : `--fr`, `--mg`, `--sans-devise`, `--1990`, `--majuscule=MODE`, `--json`, `--help`.

---

## Les règles appliquées

### Français

- « et » dans 21, 31, 41, 51, 61 et 71 ; pas dans 81 et 91 ;
- « quatre-vingts » et « deux cents » prennent un s s'ils terminent le nombre,
  sauf devant « mille » : « quatre-vingt mille », « deux cent mille » ;
- « mille » est invariable, « million » et « milliard » s'accordent ;
- « un million **d'**ariary », mais « un million deux cents ariary » ;
- option `1990` : traits d'union entre tous les numéraux (« deux-cent-vingt-et-un »),
  « million » et « milliard » restant séparés par une espace.

### Malagasy

Le malagasy commence par l'unité et monte vers les grandes valeurs.

- 11 à 19 : `ambin'ny` — *roa ambin'ny folo* (12) ;
- entre l'unité et la dizaine : `amby` — *telo amby roapolo* (23) ;
- devant `zato` (100) : `amby` — *roa amby telopolo amby zato* (132) ;
- devant une centaine composée (`roanjato`, `telonjato`…) : `sy` — *valo amby efapolo sy telonjato* (348) ;
- devant `arivo`, `alina`, `hetsy` et `tapitrisa` : `sy` ;
- `iray` devient `iraika` devant `ambin'ny` et `amby` ;
- `zato` (100) et `arivo` (1 000) s'emploient seuls ; on dit `iray alina`, `iray hetsy`, `iray tapitrisa` ;
- au-delà du million, le nombre de `tapitrisa` s'écrit avec les mêmes règles :
  *valopolo sy roanjato tapitrisa* (280 000 000), *arivo tapitrisa* (1 000 000 000) ;
- « ariary » se place après le nombre : *iray hetsy ariary*.

Ces règles suivent la documentation linguistique du projet
[malagasy-numberwords](https://github.com/RalahadyBruno/malagasy-numberwords),
qui les relève dans des sources écrites et auprès de locuteurs natifs.
Les nombres de ses exemples attestés font partie des tests de ce dépôt.

### Limites

- montants entiers seulement : l'iraimbilanja (1/5 d'ariary) n'est pas pris en charge ;
- jusqu'à 999 999 999 999 ariary ;
- les formes malgaches au-delà du million suivent une règle relevée sur peu d'exemples.
  Si une formulation vous semble fausse, ouvrez une *issue* avec la forme correcte.

## Développement

```bash
git clone https://github.com/jnandritsilavo/ariary-lettres.git
cd ariary-lettres
npm test
```

Les tests utilisent le lanceur intégré à Node.js (`node --test`), sans dépendance.
Ils couvrent le français, le malagasy, la lecture des montants et la ligne de commande.

Contributions bienvenues : corrections de formulations, nouvelles options, autres langues de Madagascar.

## Licence

[MIT](LICENSE)

---

# English

**ariary-lettres** writes Malagasy ariary (MGA) amounts in words, in **French** and **Malagasy**,
for invoices, receipts, cheques and payment records.

It comes as:

1. **a web page** (`index.html`) that works offline, with copy buttons and batch conversion;
2. **Excel functions** (`excel/AriaryLettres.bas`): `=ARIARY_FR(A1)`, `=ARIARY_MG(A1)`, `=ARIARY_LETTRES(...)`;
3. **a dependency-free JavaScript library** (browser `<script>`, CommonJS and ES modules, TypeScript types);
4. **a command-line tool**: `npx github:jnandritsilavo/ariary-lettres 1250000`.

```js
const { toWords } = require("ariary-lettres");
toWords(1250000);                  // "un million deux cent cinquante mille ariary"
toWords(1250000, { lang: "mg" });  // "dimy alina sy roa hetsy sy iray tapitrisa ariary"
```

Options: `lang` (`"fr"` | `"mg"`), `devise` (append "ariary", default `true`),
`majuscule` (`"aucune"` | `"premiere"` | `"mots"` | `"toutes"`), `orthographe` (`"classique"` | `"1990"`, French only).

Accepted input: numbers, BigInt, or strings such as `"1 250 000"`, `"1.250.000"`, `"1,250,000.00"`, `"1 250 000 Ar"`.
Negative, fractional, empty and too large amounts (above 999,999,999,999) throw an `AriaryLettresError`.

Malagasy numbers are read from the smallest unit up, joined with `ambin'ny`, `amby` and `sy`
(see the French section above for the full rules, based on the linguistic notes of
[malagasy-numberwords](https://github.com/RalahadyBruno/malagasy-numberwords)).
Fractions of an ariary (iraimbilanja) are not supported.

Run the tests with `npm test` (Node.js 18 or later). Licensed under the MIT licence.
