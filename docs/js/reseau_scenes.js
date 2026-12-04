/* Scènes du simulateur Réseau — une par mission (43 à 54), dérivées des énoncés.
 * noeuds: {id, nom, type, ip, masque, passerelle, dns, role?, casse?}
 * liens : {type: 'RJ45'|'WiFi'|'fibre', label, casse?}  (une chaîne simple reste acceptée)
 * regles: {port, action, source} — action = allow | block
 * attendu:
 *   noeuds   {idNoeud: {champ: valeur}}  réglages exigés, nœud par nœud
 *   roles    {idNoeud: 'poste'|'commutateur'|'routeur'|'borne'|'serveur'}
 *   types    ['RJ45', …]                 type de chaque liaison, dans l'ordre
 *   liaisons nombre de liaisons actives exigées
 *   cable    true → aucun câble débranché
 *   regles   {port: 'allow'|'block'}
 *   ping / tracert / attaque : true → l'outil doit avoir été utilisé avec succès
 *   sauts    nombre de sauts du tracert
 *   port     80 | 443 → protocole choisi et testé
 *   compare  ['http','https'] → les deux protocoles doivent être comparés
 *   methode / endpoint / cle → API REST et décodage JSON
 *   mdpRobuste / alertes      → mot de passe solide, nombre d'alertes lu
 *   unique   true → aucune adresse IP en double sur le réseau
 */
window.RESEAU_SCENES = {
  43: { titre:"Le réseau de la salle de Technologie",
    noeuds:[{id:"e1",nom:"Équipement 1",type:"inconnu",ip:"192.168.10.10",masque:"255.255.255.0",passerelle:"192.168.10.1",dns:"8.8.8.8"},
            {id:"e2",nom:"Équipement 2",type:"inconnu",ip:"",masque:"",passerelle:"",dns:""},
            {id:"e3",nom:"Équipement 3",type:"inconnu",ip:"192.168.10.2",masque:"255.255.255.0",passerelle:"192.168.10.1",dns:""},
            {id:"e4",nom:"Équipement 4",type:"inconnu",ip:"192.168.10.1",masque:"255.255.255.0",passerelle:"",dns:"8.8.8.8"},
            {id:"e5",nom:"Équipement 5",type:"inconnu",ip:"192.168.10.20",masque:"255.255.255.0",passerelle:"192.168.10.1",dns:""}],
    liens:[{type:"",label:"Liaison 1 : poste ↔ commutateur"},
           {type:"",label:"Liaison 2 : borne ↔ commutateur"},
           {type:"",label:"Liaison 3 : poste ↔ borne"},
           {type:"",label:"Liaison 4 : routeur ↔ Internet"}],
    regles:[], objectif:"Identifier chaque équipement (poste, commutateur, borne Wi-Fi, routeur, serveur) et le type de chaque liaison (RJ45, ondes radio, fibre), puis tester la circulation des données par un ping.",
    attendu:{ roles:{e1:"poste",e2:"commutateur",e3:"borne",e4:"routeur",e5:"serveur"},
              types:["RJ45","RJ45","WiFi","fibre"], ping:true, cible:"192.168.10.20" } },

  44: { titre:"Le réseau de la maison et la Box Internet",
    noeuds:[{id:"tv",nom:"📺 Télévision",type:"tv",ip:"192.168.1.30",masque:"255.255.255.0",passerelle:"192.168.1.1",dns:""},
            {id:"console",nom:"🎮 Console",type:"console",ip:"192.168.1.31",masque:"255.255.255.0",passerelle:"192.168.1.1",dns:""},
            {id:"switch",nom:"🔌 Switch",type:"commutateur",ip:"",masque:"",passerelle:"",dns:""},
            {id:"box",nom:"📡 Box Internet",type:"routeur",ip:"192.168.1.1",masque:"255.255.255.0",passerelle:"",dns:"8.8.8.8"}],
    liens:[{type:"RJ45",label:"Télévision ↔ Box",casse:true},
           {type:"RJ45",label:"Console ↔ Box",casse:true},
           {type:"fibre",label:"Box ↔ Internet"}],
    regles:[], objectif:"Relier la télévision et la console à la Box par un câble RJ45, puis tester la connectivité du réseau domestique.",
    attendu:{ cable:true, liaisons:3, ping:true, cible:"192.168.1.1" } },

  45: { titre:"Le CDI du collège et le câble débranché",
    noeuds:[{id:"poste1",nom:"🖥️ Poste 1",type:"poste",ip:"192.168.20.10",masque:"255.255.255.0",passerelle:"192.168.20.1",dns:""},
            {id:"poste2",nom:"💻 Poste 2",type:"poste",ip:"192.168.20.11",masque:"255.255.255.0",passerelle:"192.168.20.1",dns:""},
            {id:"switch",nom:"🔌 Commutateur 8 ports",type:"commutateur",ip:"",masque:"",passerelle:"",dns:""},
            {id:"routeur",nom:"🌐 Routeur",type:"routeur",ip:"192.168.20.1",masque:"255.255.255.0",passerelle:"",dns:""}],
    liens:[{type:"RJ45",label:"Poste 1 ↔ commutateur"},
           {type:"RJ45",label:"Poste 2 ↔ commutateur",casse:true},
           {type:"RJ45",label:"Commutateur ↔ routeur"}],
    regles:[], objectif:"Diagnostiquer la panne du poste 2, rebrancher son câble réseau d'un clic puis tester l'impression par un ping vers le poste 2.",
    attendu:{ cable:true, ping:true, cible:"192.168.20.11" } },

  46: { titre:"Le réseau de la salle et l'adressage IP",
    noeuds:[{id:"poste",nom:"🖥️ Poste à configurer",type:"poste",ip:"192.168.30.10",masque:"255.0.0.0",passerelle:"192.168.30.9",dns:"8.8.8.8",faux:true},
            {id:"switch",nom:"🔌 Commutateur",type:"commutateur",ip:"",masque:"",passerelle:"",dns:""},
            {id:"routeur",nom:"🌐 Routeur",type:"routeur",ip:"192.168.30.1",masque:"255.255.255.0",passerelle:"",dns:""},
            {id:"srv",nom:"🗄️ Serveur",type:"serveur",ip:"192.168.30.20",masque:"255.255.255.0",passerelle:"192.168.30.1",dns:""}],
    liens:["RJ45","RJ45","RJ45"], regles:[],
    objectif:"Configurer l'adresse IP, le masque et la passerelle du nouveau poste pour rejoindre le réseau, puis tester la communication avec le serveur de fichiers.",
    attendu:{ noeuds:{poste:{ip:"192.168.30.11",masque:"255.255.255.0",passerelle:"192.168.30.1"}},
              unique:true, ping:true, cible:"192.168.30.20" } },

  47: { titre:"Dépannage IP du tournoi E-Sport",
    noeuds:[{id:"j1",nom:"🖥️ Joueur 1",type:"poste",ip:"192.168.20.10",masque:"255.255.255.0",passerelle:"192.168.20.1",dns:""},
            {id:"j2",nom:"💻 Joueur 2",type:"poste",ip:"192.168.30.10",masque:"255.0.0.0",passerelle:"192.168.20.9",dns:"",faux:true},
            {id:"j3",nom:"🎮 Joueur 3",type:"poste",ip:"192.168.20.10",masque:"255.255.255.0",passerelle:"192.168.20.1",dns:"",conflit:true},
            {id:"switch",nom:"🔌 Commutateur",type:"commutateur",ip:"",masque:"",passerelle:"",dns:""},
            {id:"routeur",nom:"🌐 Routeur",type:"routeur",ip:"192.168.20.1",masque:"255.255.255.0",passerelle:"",dns:""}],
    liens:["RJ45","RJ45","RJ45","RJ45"], regles:[],
    objectif:"Trois joueurs : corriger le conflit d'adresse IP, le masque incorrect, le mauvais sous-réseau et la mauvaise passerelle jusqu'à ce que chaque poste puisse joindre le routeur.",
    attendu:{ noeuds:{j2:{ip:"192.168.20.11",masque:"255.255.255.0",passerelle:"192.168.20.1"},
                      j3:{ip:"192.168.20.12"}},
              unique:true, ping:true, cible:"192.168.20.1" } },

  48: { titre:"Le site Web du collège",
    noeuds:[{id:"poste",nom:"🖥️ Poste client",type:"poste",ip:"192.168.10.10",masque:"255.255.255.0",passerelle:"192.168.10.1",dns:""},
            {id:"switch",nom:"🔌 Commutateur",type:"commutateur",ip:"",masque:"",passerelle:"",dns:""},
            {id:"routeur",nom:"🌐 Routeur",type:"routeur",ip:"192.168.10.1",masque:"255.255.255.0",passerelle:"",dns:"8.8.8.8"},
            {id:"dns",nom:"🌍 Serveur DNS",type:"serveur",ip:"8.8.8.8",masque:"",passerelle:"",dns:""},
            {id:"web",nom:"🗄️ Serveur Web",type:"serveur",ip:"192.168.10.80",masque:"255.255.255.0",passerelle:"192.168.10.1",dns:""}],
    liens:["RJ45","RJ45","fibre","fibre"], regles:[{port:80,action:"allow",source:"*"}],
    objectif:"Renseigner l'adresse du serveur DNS sur le poste client, observer la résolution du nom puis la requête HTTP (port 80) vers le serveur Web du collège.",
    attendu:{ noeuds:{poste:{dns:"8.8.8.8"}}, ping:true, port:80, cible:"192.168.10.80" } },

  49: { titre:"Sortir du réseau local",
    noeuds:[{id:"poste",nom:"🖥️ Poste",type:"poste",ip:"192.168.10.10",masque:"255.255.255.0",passerelle:"",dns:"8.8.8.8"},
            {id:"switch",nom:"🔌 Commutateur",type:"commutateur",ip:"",masque:"",passerelle:"",dns:""},
            {id:"routeur",nom:"🌐 Passerelle du collège",type:"routeur",ip:"192.168.10.1",masque:"255.255.255.0",passerelle:"",dns:""},
            {id:"srv",nom:"☁️ Serveur externe",type:"serveur",ip:"203.0.113.20",masque:"",passerelle:"",dns:""}],
    liens:["RJ45","RJ45","fibre"], regles:[], hops:["192.168.10.1","10.0.0.1","203.0.113.20"],
    objectif:"Configurer la passerelle par défaut du poste, puis compter les sauts jusqu'au serveur externe avec un tracert.",
    attendu:{ noeuds:{poste:{passerelle:"192.168.10.1"}}, ping:true, tracert:true, sauts:3, cible:"203.0.113.20" } },

  50: { titre:"Le pare-feu d'un hôpital",
    noeuds:[{id:"soignant",nom:"🖥️ Poste soignant",type:"poste",ip:"10.0.1.10",masque:"255.255.255.0",passerelle:"10.0.1.1",dns:""},
            {id:"switch",nom:"🔌 Commutateur",type:"commutateur",ip:"",masque:"",passerelle:"",dns:""},
            {id:"fw",nom:"🛡️ Pare-feu",type:"routeur",ip:"10.0.1.1",masque:"255.255.255.0",passerelle:"",dns:""},
            {id:"srv",nom:"🏥 Serveur patients",type:"serveur",ip:"10.0.1.20",masque:"255.255.255.0",passerelle:"10.0.1.1",dns:""},
            {id:"x",nom:"⚠️ Attaquant",type:"attaquant",ip:"203.0.113.7",masque:"",passerelle:"",dns:""}],
    liens:["RJ45","RJ45","RJ45","Internet"],
    regles:[{port:443,action:"block",source:"soignant"},{port:80,action:"block",source:"soignant"},{port:22,action:"allow",source:"*"}],
    objectif:"Configurer les règles du pare-feu médical : autoriser HTTPS (443) et HTTP (80) pour les soignants, bloquer SSH (22) venu de l'extérieur, puis tester l'attaque.",
    attaque:true,
    attendu:{ regles:{443:"allow",80:"allow",22:"block"}, attaque:true, ping:true, cible:"10.0.1.20" } },

  51: { titre:"Cloisonner les réseaux d'un lycée",
    noeuds:[{id:"pedago",nom:"🖥️ Réseau pédagogique",type:"poste",ip:"10.1.0.10",masque:"255.255.255.0",passerelle:"10.1.0.1",dns:""},
            {id:"switch",nom:"🔌 Commutateur",type:"commutateur",ip:"",masque:"",passerelle:"",dns:""},
            {id:"fw",nom:"🛡️ Routeur / pare-feu",type:"routeur",ip:"10.1.0.1",masque:"255.255.255.0",passerelle:"",dns:""},
            {id:"notes",nom:"🗄️ Serveur de notes",type:"serveur",ip:"10.2.0.20",masque:"255.255.255.0",passerelle:"10.2.0.1",dns:""}],
    liens:["RJ45","RJ45","RJ45"],
    regles:[{port:443,action:"block",source:"pedago"},{port:22,action:"allow",source:"*"}],
    objectif:"Appliquer le moindre privilège : autoriser uniquement HTTPS vers le serveur de notes et bloquer SSH depuis le réseau pédagogique, puis tester l'accès par ping.",
    attendu:{ regles:{443:"allow",22:"block"}, ping:true, cible:"10.2.0.20" } },

  52: { titre:"HTTPS et chiffrement des données",
    noeuds:[{id:"poste",nom:"💻 Poste espion",type:"poste",ip:"192.168.50.10",masque:"255.255.255.0",passerelle:"192.168.50.1",dns:""},
            {id:"ap",nom:"📶 Point d'accès WiFi",type:"borne",ip:"192.168.50.2",masque:"255.255.255.0",passerelle:"192.168.50.1",dns:""},
            {id:"fw",nom:"🛡️ Routeur",type:"routeur",ip:"192.168.50.1",masque:"255.255.255.0",passerelle:"",dns:""},
            {id:"site",nom:"🌍 Site de banque",type:"serveur",ip:"203.0.113.50",masque:"",passerelle:"",dns:""}],
    liens:["WiFi","RJ45","fibre"], regles:[{port:80,action:"block",source:"*"},{port:443,action:"allow",source:"*"}],
    objectif:"Comparer une requête HTTP (données lisibles) et une requête HTTPS (cadenas, données chiffrées), puis choisir un mot de passe réellement robuste.",
    attendu:{ port:443, compare:["http","https"], mdpRobuste:true, cible:"203.0.113.50" } },

  53: { titre:"API météo et format de données JSON",
    noeuds:[{id:"poste",nom:"🖥️ Poste",type:"poste",ip:"192.168.60.10",masque:"255.255.255.0",passerelle:"192.168.60.1",dns:"8.8.8.8"},
            {id:"routeur",nom:"🌐 Routeur",type:"routeur",ip:"192.168.60.1",masque:"255.255.255.0",passerelle:"",dns:""},
            {id:"api",nom:"☁️ API météo",type:"serveur",ip:"203.0.113.60",masque:"",passerelle:"",dns:""}],
    liens:["RJ45","fibre"], regles:[{port:443,action:"allow",source:"*"}],
    json:{humidite:62,temperature:21.5,vent:12},
    objectif:"Choisir la méthode GET, saisir soi-même l'endpoint /meteo puis décoder la réponse JSON en retrouvant la clé qui contient la température.",
    attendu:{ methode:"GET", endpoint:"/meteo", cle:"temperature", cible:"203.0.113.60" } },

  54: { titre:"Réseau d'une ville connectée",
    noeuds:[{id:"capteur",nom:"🌡️ Capteur ville",type:"capteur",ip:"10.20.0.30",masque:"255.255.255.0",passerelle:"10.20.0.254",dns:""},
            {id:"gw",nom:"📡 Passerelle IoT",type:"borne",ip:"10.20.0.1",masque:"255.255.255.0",passerelle:"",dns:""},
            {id:"fw",nom:"🛡️ Pare-feu HTTPS",type:"routeur",ip:"10.20.0.254",masque:"255.255.255.0",passerelle:"",dns:""},
            {id:"api",nom:"☁️ API supervision",type:"serveur",ip:"203.0.113.80",masque:"",passerelle:"",dns:""}],
    liens:["WiFi","fibre","fibre"],
    regles:[{port:443,action:"block",source:"capteur"},{port:22,action:"allow",source:"*"}],
    json:{alertes:3,qualite_air:"moyenne",temperature:31.2},
    objectif:"Configurer l'adressage du capteur, autoriser HTTPS (443) sur le pare-feu, envoyer les mesures vers l'API puis lire le nombre d'alertes du bilan JSON.",
    attendu:{ noeuds:{capteur:{passerelle:"10.20.0.1"}}, regles:{443:"allow",22:"block"},
              port:443, alertes:3, ping:true, cible:"203.0.113.80" } }
};
