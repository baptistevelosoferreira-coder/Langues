/* Coin « Culture & actu » : histoire, anecdotes, codes culturels, quiz, sources d'actualité.
   quiz : [question, [BONNE réponse, faux, faux, faux], explication]  (les réponses sont mélangées à l'affichage) */
window.CULTURE = {
  pt: {
    country: "Portugal", flag: "🇵🇹",
    intro: "10,6 millions d'habitants, mais une langue parlée par plus de 260 millions de personnes sur 4 continents. Petit pays, très grande histoire.",
    feeds: [
      { name: "RTP Notícias", url: "https://www.rtp.pt/noticias/rss", site: "https://www.rtp.pt/noticias/" },
      { name: "Observador", url: "https://observador.pt/feed/", site: "https://observador.pt/" },
      { name: "Público", url: "https://feeds.feedburner.com/PublicoRSS", site: "https://www.publico.pt/" }
    ],
    timeline: [
      ["1143", "Naissance du Portugal", "Traité de Zamora : D. Afonso Henriques est reconnu roi. Le Portugal a l'une des plus anciennes frontières d'Europe."],
      ["1386", "Traité de Windsor", "Alliance avec l'Angleterre : la plus ancienne alliance diplomatique encore en vigueur au monde."],
      ["1498", "Route des Indes", "Vasco da Gama atteint l'Inde par la mer : début de l'âge d'or des Découvertes (Descobrimentos)."],
      ["1500", "Le Brésil", "Pedro Álvares Cabral accoste au Brésil, qui deviendra indépendant en 1822."],
      ["1755", "Le grand tremblement de terre", "Lisbonne est détruite par un séisme, un tsunami et des incendies ; le marquis de Pombal la reconstruit (la Baixa pombalina)."],
      ["1910", "La République", "Fin de la monarchie, proclamation de la République le 5 octobre."],
      ["1933-1974", "L'Estado Novo", "Dictature de Salazar puis de Caetano, guerres coloniales en Afrique."],
      ["1974", "Révolution des Œillets", "Le 25 avril, un coup d'État quasi sans violence rétablit la démocratie. « Grândola, Vila Morena » sert de signal."],
      ["1986", "Entrée dans la CEE", "Le Portugal rejoint l'Europe (avec l'Espagne) ; l'euro arrive en 2002."],
      ["2016", "Champion d'Europe", "La Seleção gagne l'Euro de football… en France, contre la France 🙃"]
    ],
    facts: [
      ["📚", "La plus vieille librairie du monde", "La Livraria Bertrand, à Lisbonne, est ouverte depuis 1732 (record Guinness)."],
      ["🍾", "Champion du liège", "Le Portugal produit environ la moitié du liège mondial."],
      ["🍷", "Le Douro", "Première région viticole délimitée et réglementée au monde (1756), berceau du vin de Porto."],
      ["🎶", "Le fado", "Chant mélancolique de Lisbonne et Coimbra, inscrit au patrimoine immatériel de l'UNESCO en 2011. Il exprime la saudade."],
      ["🥐", "Pastel de nata", "Né au monastère des Jerónimos, à Belém. La recette originale des Pastéis de Belém est toujours secrète."],
      ["🐟", "Bacalhau", "Le Portugal importe sa morue de Norvège… et on dit qu'il existe 365 recettes, une par jour."],
      ["🌉", "Ponte Vasco da Gama", "Plus de 12 km : l'un des plus longs ponts d'Europe, au-dessus du Tage."],
      ["🗣️", "Obrigado / obrigada", "On dit « obrigado » si on est un homme, « obrigada » si on est une femme : ça s'accorde avec la personne qui remercie."]
    ],
    pro: [
      ["🎓", "Les titres comptent", "On appelle volontiers un diplômé « Senhor Doutor » / « Doutora » (Dr. / Dra. à l'écrit). Dans un e-mail formel : « Exmo. Sr. » / « Exma. Sra. »"],
      ["🤝", "La relation avant le business", "On prend le temps : café, déjeuner, échanges personnels. La confiance précède le contrat."],
      ["🍽️", "Le déjeuner, c'est sacré", "Souvent 1 h ou plus, entre 13 h et 14 h 30. Évite de caler une réunion à 13 h."],
      ["🙋", "Tu, você ou o senhor ?", "« Tu » entre collègues proches. « Você » peut sembler sec : en contexte pro, préfère le prénom + verbe à la 3e personne (« A Ana pode…? ») ou « o senhor / a senhora »."],
      ["💬", "Formules de fin", "« Com os melhores cumprimentos » (cordialement), et entre collègues proches… « Beijinhos » ou « Abraço » !"]
    ],
    life: [
      ["☕", "Commander un café", "À Lisbonne : « uma bica ». À Porto : « um cimbalino ». Un café au lait dans un verre : « um galão »."],
      ["🫒", "Le couvert", "Pain, olives et fromage posés sur la table ne sont pas offerts : si tu y touches, c'est facturé. Tu peux les refuser poliment."],
      ["💳", "Multibanco & MB Way", "Le réseau de distributeurs Multibanco permet aussi de payer des factures ; MB Way sert à payer entre particuliers."],
      ["🧾", "Le NIF partout", "Le numéro fiscal (NIF) est demandé pour louer, signer un contrat, ouvrir un compte… et même sur tes tickets de caisse."],
      ["🚋", "Transports", "Carte « Navegante » à Lisbonne, « Andante » à Porto. Le tram 28 est mythique… et plein de pickpockets."],
      ["🕗", "Horaires", "On dîne tard (20 h-21 h), les magasins de quartier ferment parfois à l'heure du déjeuner."]
    ],
    quiz: [
      ["En quelle année a eu lieu la Révolution des Œillets ?", ["1974", "1968", "1986", "1910"], "Le 25 avril 1974, fête nationale (Dia da Liberdade)."],
      ["Avec quel pays le Portugal a-t-il la plus vieille alliance du monde ?", ["L'Angleterre", "L'Espagne", "La France", "Le Brésil"], "Traité de Windsor, 1386."],
      ["Comment commander un expresso à Lisbonne ?", ["Uma bica", "Um galão", "Um cimbalino", "Uma imperial"], "Le cimbalino, c'est à Porto ; l'imperial, c'est une bière !"],
      ["Que se passe-t-il si tu manges les olives posées sur la table ?", ["Elles sont facturées", "Rien, c'est offert", "Le serveur s'énerve", "Tu dois laisser un pourboire"], "C'est le « couvert »."],
      ["Quel genre musical est inscrit à l'UNESCO ?", ["Le fado", "Le samba", "La morna", "Le pimba"], "Depuis 2011. La morna, elle, est cap-verdienne."],
      ["Une femme qui remercie dit :", ["Obrigada", "Obrigado", "Obrigadas", "Os dois"], "Le mot s'accorde avec la personne qui remercie."]
    ]
  },

  en: {
    country: "Royaume-Uni", flag: "🇬🇧",
    intro: "67 millions d'habitants, 4 nations (Angleterre, Écosse, Pays de Galles, Irlande du Nord) et la langue la plus parlée du monde des affaires.",
    feeds: [
      { name: "BBC News", url: "https://feeds.bbci.co.uk/news/uk/rss.xml", site: "https://www.bbc.co.uk/news" },
      { name: "The Guardian", url: "https://www.theguardian.com/uk/rss", site: "https://www.theguardian.com/uk" },
      { name: "NPR (USA)", url: "https://feeds.npr.org/1001/rss.xml", site: "https://www.npr.org/" }
    ],
    timeline: [
      ["1066", "La conquête normande", "Guillaume le Conquérant bat Harold à Hastings : le français influence l'anglais pour toujours (beef, pork, government…)."],
      ["1215", "Magna Carta", "Premier texte limitant le pouvoir du roi : une des bases du droit moderne."],
      ["1534", "L'Église d'Angleterre", "Henri VIII rompt avec Rome pour pouvoir divorcer."],
      ["1707", "Acts of Union", "L'Angleterre et l'Écosse forment la Grande-Bretagne."],
      ["1760-1840", "Révolution industrielle", "Machine à vapeur, usines, chemins de fer : le Royaume-Uni devient l'atelier du monde."],
      ["1776", "Indépendance américaine", "Les 13 colonies déclarent leur indépendance : naissance des États-Unis."],
      ["1863", "Le premier métro", "Le « Tube » londonien est le plus ancien métro du monde."],
      ["1948", "Le NHS", "Création du système de santé public gratuit, véritable fierté nationale."],
      ["2016-2020", "Brexit", "Référendum en 2016, sortie effective de l'Union européenne le 31 janvier 2020."],
      ["2022", "Charles III", "Mort d'Élisabeth II après 70 ans de règne ; son fils devient roi."]
    ],
    facts: [
      ["☕", "Tea time", "Les Britanniques boivent environ 100 millions de tasses de thé par jour."],
      ["🔔", "Big Ben", "Big Ben n'est pas la tour (Elizabeth Tower) mais la grosse cloche à l'intérieur."],
      ["📜", "Pas de constitution écrite", "Le Royaume-Uni n'a pas de constitution codifiée en un seul texte."],
      ["🎭", "Shakespeare", "On lui attribue des centaines de mots et d'expressions encore utilisés : « break the ice », « wild-goose chase »…"],
      ["🚶", "La file d'attente", "Le « queuing » est un art national : doubler quelqu'un est un vrai faux pas."],
      ["🙏", "Sorry!", "On s'excuse même quand c'est l'autre qui nous bouscule."],
      ["🇫🇷", "Le français caché", "Environ un tiers du vocabulaire anglais vient du français : un vrai avantage pour toi !"],
      ["🌦️", "La météo", "Sujet de small talk n°1 : « Lovely weather, isn't it? » (même sous la pluie)."]
    ],
    pro: [
      ["🫖", "L'understatement", "« Not bad » = très bien. « Quite good » = moyen. « I'll bear it in mind » = non. « With the greatest respect… » = vous avez tort."],
      ["⏰", "Ponctualité", "Arriver à l'heure, voire 5 minutes en avance. Les réunions finissent aussi à l'heure."],
      ["👋", "Prénoms rapidement", "On passe vite au prénom, même avec un manager, mais la politesse reste très présente (please, thank you, cheers)."],
      ["🍺", "Le pub après le travail", "Le « after-work drink » est un moment clé pour créer du lien. Chacun paie sa tournée (« it's my round »)."],
      ["🇺🇸", "UK vs USA", "Aux États-Unis, le style est plus direct et enthousiaste (« Awesome! », « Great job! ») ; au Royaume-Uni, plus nuancé et ironique."]
    ],
    life: [
      ["💳", "Paiement sans contact", "Dans le métro londonien, ta carte bancaire sans contact suffit (ou une carte Oyster)."],
      ["🧍", "Escalators", "À Londres : on se tient à droite, on marche à gauche. Toujours."],
      ["🍻", "Au pub", "Pas de service à table : on commande et on paie au bar. « Cheers » veut dire santé… et merci."],
      ["🚑", "Santé", "999 (ou 112) pour les urgences, 111 pour un conseil médical non urgent (NHS)."],
      ["💷", "Pourboire", "10-12,5 % au restaurant si le service n'est pas inclus (vérifie l'addition : « service charge »)."],
      ["🔌", "Les prises", "Prises à 3 broches (type G) : pense à l'adaptateur !"]
    ],
    quiz: [
      ["Que veut vraiment dire un collègue britannique avec « I'll bear it in mind » ?", ["Probablement non", "Oui, avec plaisir", "Je vais le noter dans mon agenda", "C'est urgent"], "L'understatement britannique : poli, mais c'est souvent un refus."],
      ["Big Ben, c'est…", ["La cloche", "La tour", "Le palais", "L'horloge"], "La tour s'appelle Elizabeth Tower depuis 2012."],
      ["Sur un escalator londonien, tu te tiens…", ["À droite", "À gauche", "Au milieu", "Où tu veux"], "La gauche est réservée à ceux qui marchent."],
      ["Quel est le numéro du NHS pour un conseil médical non urgent ?", ["111", "999", "112", "101"], "999 / 112 = urgence ; 101 = police non urgente."],
      ["Quelle bataille de 1066 a fait entrer beaucoup de français dans l'anglais ?", ["Hastings", "Waterloo", "Trafalgar", "Azincourt"], "La conquête normande."],
      ["Au pub, comment commande-t-on ?", ["Au bar", "On attend le serveur", "Sur une tablette", "Par téléphone"], "Et on paie directement au bar."]
    ]
  }
};
