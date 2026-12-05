/* Codes d'accès — valeurs par défaut.
   L'enseignant gère tout depuis professeur.html puis remplace ce fichier (Exporter codes.js).
   - ateliers : code pour afficher la correction professeur dans chaque atelier.
   - missions : mot de passe d'accès de chaque mission ({ "72": {code, hash} }) ;
     une mission ABSENTE de cette liste est librement accessible. */
window.ACCES_PROF = {
  version: 2,
  masterHash: '40886ef7e1da59f58a6fcee3ea81e00452eab7b4cc5b2b55e366554b7bb3378f',
  ateliers: {
    chaines:   { nom: '⚡ Chaînes de fonctionnement', code: 'CHAINES26', hash: 'ed951c5104e5a5e0b083ee573ed7dd83e701a888b3109949f4e7ea8ff038957c' },
    blocs:     { nom: '🧩 Studio Blocs / Scratch',     code: 'BLOCS26',   hash: 'aa0685c4b4b32e0a675cfc83409ce6da9e70acbb220584060b1c622958742254' },
    reseau:    { nom: '🌐 Simulateur Réseau',          code: 'RESEAU26',  hash: '845077c709e35103c2a491a6bd040e40abb8db69b423864b611cf50e19d6d053' },
    logigramme:{ nom: '🔀 Atelier Logigramme',         code: 'LOGI26',    hash: '9e40213e2d4e03558b0da457ffcc819855cf75c35d217a8bb8aa46f9f6c80528' },
    volume:    { nom: '🧊 Atelier Volume 3D',          code: 'VOLUME26',  hash: '4ea20babf4a2b97088789db75a07edfbb333d3d20e8034211a9569ff5fdfc6e7' }
  },
  missions: {}
};
