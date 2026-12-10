# Missions Technologie — Collège ECBG

Site statique pédagogique pour le collège du centre ECBG (matière technologie, cycle 4).
Il reprend l'esprit du portail « Missions Technologie Cycle 4 » observé, avec **les 71 missions intégrales** et cinq ateliers interactifs simplifiés mais fonctionnels.

## Utiliser le site

Tous les liens et identifiants sont aussi récapitulés dans `LIENS_ACCES.md` à la racine du projet.

- **Lien facile à communiquer (élèves) :** **https://is.gd/ecbg_missions**
- **Lien facile à communiquer (enseignant) :** **https://is.gd/ecbg_prof**
- Adresses directes correspondantes : https://younessanouar-cloud.github.io/missions-techno-ecbg/ et .../professeur.html — fonctionnent sur ordinateur, tablette et téléphone, sans compte.

Liens de secours (TinyURL) : https://tinyurl.com/25ympdpw (élèves) et https://tinyurl.com/28snwhuh (enseignant).
- **En local (enseignant) :** double-cliquez sur `Lancer_Missions_Techno_ECBG.bat` (à la racine du projet), ou ouvrez directement `app/index.html`.

Aucune installation, aucun serveur et aucun compte ne sont nécessaires.

## Espace professeur et codes d'atelier

`professeur.html` (lien « 🔒 Espace professeur » dans le menu) est protégé par un **mot de passe maître** : `ECBG2026` par défaut.

- L'espace affiche les **codes des 5 ateliers** ; chaque code débloque la vue professeur / la correction de l'atelier correspondant, y compris dans les fiches de mission.
- Bouton **🔄 Régénérer** : crée un nouveau code par atelier ; **⬇️ Exporter codes.js** : télécharge le fichier à copier dans `app/js/` avant de relancer `deployer.ps1` pour que les élèves utilisent le nouveau code.
- **🔑 Changer le mot de passe maître** disponible dans l'espace.

Codes par défaut : `CHAINES26`, `BLOCS26`, `RESEAU26`, `LOGI26`, `VOLUME26`.

⚠️ Site statique sans serveur : cette protection est **pédagogique** (elle évite l'accès par inadvertance), elle n'est pas une sécurité informatique — un élève aguerri peut lire le code dans le fichier `codes.js`.

## Cours liés — détaillés pour chaque mission

Chacune des **71 missions** a sa propre fiche de cours (`cours.html?mission=N`), accessible depuis la fiche mission et le catalogue (bouton **📘 Cours détaillé**).

Chaque fiche contient, pour la mission et son niveau :
- l'objectif de la mission ;
- les **compétences de fin de cycle** du BO concernées (intitulé officiel) ;
- les **repères de progressivité** du niveau, reproduits **mot à mot** depuis le BO n°9 du 29/02/2024 (annexe « Programme de technologie du cycle 4 ») ;
- les **connaissances associées** du BO ;
- une méthode en 4 étapes adaptée au type de mission et un piège à éviter.

Les données viennent de `app/js/bo_blocs.js` (18 blocs du BO) et `app/js/cours_par_mission.js` (71 fiches générées). Pour les niveaux « Niveau 1/2/3 » (logigrammes) et « Cycle 4 » (volume), les repères de la classe correspondante sont affichés avec une mention explicite. Les anciennes fiches thématiques restent accessibles via `cours.html?theme=…`.

## Mettre à jour la version en ligne

GitHub Pages publie le dossier `docs/`, qui est une copie de `app/`. Après modification de `app/`, lancer à la racine du projet :

```
powershell -ExecutionPolicy Bypass -File deployer.ps1
```

Le script synchronise `app/` → `docs/`, commit et pousse ; la mise en ligne prend ensuite ~1 minute.

## Copies rendues partagées entre ordinateurs (10/12/2026)

Dans chaque atelier, la fiche « Travail à rendre » ne garde que trois actions : **📤 Rendre ma copie**, **🔄 Actualiser le schéma**, **🖨️ Imprimer / enregistrer en PDF**. En cliquant sur « Rendre ma copie », l'élève enregistre sa copie sur le poste **et** l'envoie dans une table Supabase dédiée (`ecbg_rendus`) : l'enseignant la voit dans `professeur.html` → onglet **📥 Copies rendues**, depuis n'importe quel ordinateur.

**Configuration unique (à faire par l'enseignant)** : ouvrir le projet Supabase déjà utilisé par SimASSP → *SQL Editor* → coller et exécuter le contenu de `SQL_supabase_copies.sql` à la racine du projet. Le script crée la table, active RLS et donne les droits `anon` nécessaires ; il est idempotent. Tant que cette étape n'est pas faite, l'envoi échoue avec un message explicite et la copie reste enregistrée localement (aucun succès mensonger).

Côté professeur : **☁️ Actualiser depuis le cloud** recharge la liste à tout moment (l'onglet se synchronise aussi à l'ouverture). « ❌ Retirer » et « 🗑️ Vider toutes les copies » suppriment aussi dans le stockage partagé. L'import/export `.json` reste disponible en secours hors ligne.

⚠️ La clé Supabase est une clé *publishable* publique : il s'agit d'une **protection pédagogique**, pas d'une confidentialité cryptographique (comme les codes d'atelier). N'y mettez aucune note ni donnée sensible.

Vérification automatisée : `%TEMP%\opencode\missions_copies_cloud\verif_copies_cloud.py` (Playwright, réseau Supabase simulé, aucun accès à la vraie base).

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

## Ateliers interactifs : manipulation et animations

Les cinq ateliers partagent `js/drag.js` (glisser-déposer à la souris **et au tactile**, avec un repli « cliquer pour sélectionner ») et un système de messages éphémères :

- **Chaînes** : glisser les composants dans les cases → flux animés, jauges de puissance et d'énergie.
- **Blocs** : glisser les blocs dans la séquence, les réordonner par glisser → scène animée (soleil, piéton, feux, drone) avec surlignage de l'étape en cours.
- **Réseau** : glisser les équipements pour réorganiser la topologie → paquets animés, équipements qui clignotent au ping, règle de pare-feu effective.
- **Logigramme** : glisser les symboles dans les cases → maquette animée (store, réfrigérateur, micro-ondes) selon le scénario choisi.
- **Volume 3D** : glisser une forme dans la vue, déplacer les pièces à la souris, animer l'assemblage, incliner la perspective, calcul du volume en direct.

Respect de `prefers-reduced-motion` : les animations sont désactivées automatiquement si le système le demande.

## Cadre pédagogique

Programme de technologie du cycle 4 : **BO n°9 du 29/02/2024**. Les durées et barèmes sont indicatifs et doivent être ajustés par l'enseignant. Les ateliers sont des simplifications pédagogiques autonomes : ils ne remplacent pas les logiciels professionnels, ils servent à comprendre et à vérifier les notions du programme.
