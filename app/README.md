# Missions Technologie — Collège ECBG

Site statique pédagogique pour le collège du centre ECBG (matière technologie, cycle 4).
Il reprend l'esprit du portail « Missions Technologie Cycle 4 » observé, avec **les 71 missions intégrales** et cinq ateliers interactifs simplifiés mais fonctionnels.

## Utiliser le site

- **En ligne (élèves) :** https://younessanouar-cloud.github.io/missions-techno-ecbg/ — fonctionne sur ordinateur, tablette et téléphone, sans compte.
- **En local (enseignant) :** double-cliquez sur `Lancer_Missions_Techno_ECBG.bat` (à la racine du projet), ou ouvrez directement `app/index.html`.

Aucune installation, aucun serveur et aucun compte ne sont nécessaires. La version locale fonctionne hors ligne.

## Mettre à jour la version en ligne

GitHub Pages publie le dossier `docs/`, qui est une copie de `app/`. Après modification de `app/`, lancer à la racine du projet :

```
powershell -ExecutionPolicy Bypass -File deployer.ps1
```

Le script synchronise `app/` → `docs/`, commit et pousse ; la mise en ligne prend ensuite ~1 minute.

## Ce qui est inclus

- `index.html` — portail : 5 ateliers + accès au catalogue.
- `catalogue.html` — **71 missions** ; recherche instantanée, filtres niveau / atelier / durée, boutons de filtre rapide.
- `mission.html?id=N` — fiche d'une mission : objectif, durée, barème, cours liés, déroulé, **vue élève / vue professeur**, impression.
- `chaines.html`, `blocs.html`, `reseau.html`, `logigramme.html`, `volume.html` — les cinq ateliers interactifs.
- `css/style.css` — identité Centre ECBG (bleu nuit / bleu), responsive jusqu'au mobile, feuille d'impression dédiée.
- `js/missions_data.js` — les 71 missions (généré, ne pas éditer à la main).
- `js/catalogue.js`, `js/mission.js` — logique du catalogue et des fiches.

## Mettre à jour les missions

La source est `donnees/missions_71.json` (extraction intégrale du catalogue source : id, catégorie, niveau, titre, description, durée, barème, cours liés).

1. Modifier `donnees/missions_71.json` (ou le régénérer depuis le catalogue source).
2. Régénérer `app/js/missions_data.js` avec le script `generer_data_js.py` du dossier temporaire de génération, ou recopier le tableau JSON dans `window.MISSIONS = … ;`.
3. Vérifier que le catalogue affiche bien **71 missions**.

Les missions sont réparties ainsi : chaînes 21 · blocs 21 · réseau 12 · logigramme 9 · volume 3D 8 = **71**.

## Ergonomie ajoutée par rapport au modèle observé

- Navigation par **niveau** ET par **atelier**, avec filtres combinables et recherche instantanée.
- Fiches uniformes, lisibles, avec bascule **élève / professeur** et **impression propre**.
- Responsive mobile/tablette sans défilement horizontal, contrastes renforcés, navigation clavier.
- Fil d'Ariane, sommaire, retour en haut, compteur de missions affiché en direct.
- Données séparées du code : une seule modification du JSON met à jour tout le site.

## Cadre pédagogique

Programme de technologie du cycle 4 : **BO n°9 du 29/02/2024**. Les durées et barèmes sont indicatifs et doivent être ajustés par l'enseignant. Les ateliers sont des simplifications pédagogiques autonomes : ils ne remplacent pas les logiciels professionnels, ils servent à comprendre et à vérifier les notions du programme.
