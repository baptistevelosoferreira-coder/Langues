/* PORTUGAIS EUROPÉEN — « Les bases » et « Quotidien » (mêmes conventions que data-pt.js) */
(function () {
  const pt = window.LANG_DATA.pt;

  pt.themes.bases = [
    {
      id: "pt-bas-1", lvl: "A1", icon: "👋", title: "Dire bonjour & se présenter",
      desc: "Les tout premiers mots : saluer, remercier, dire qui tu es.",
      vocab: [
        "olá|bonjour / salut", "bom dia|bonjour (le matin)", "boa tarde|bonjour (l'après-midi)", "boa noite|bonsoir / bonne nuit",
        "adeus|au revoir", "até logo|à plus tard", "obrigada|merci (quand on est une femme)", "por favor|s'il te plaît / s'il vous plaît",
        "desculpe|pardon / excusez-moi", "sim|oui"
      ],
      phrases: [
        "Olá, chamo-me Ana.|Bonjour, je m'appelle Ana.",
        "Sou francesa.|Je suis française.",
        "Muito prazer!|Enchantée !",
        "Estou bem, obrigada.|Je vais bien, merci.",
        "Até amanhã!|À demain !"
      ],
      grammar: {
        title: "Le verbe ser (être) au présent",
        tip: "<b>eu sou</b> (je suis), <b>tu és</b> (tu es), <b>ele / ela é</b> (il / elle est), <b>nós somos</b>, <b>eles são</b>. On l'utilise pour dire qui on est : <b>Sou francesa.</b>",
        items: [
          ["Eu ___ francesa.", "sou", "és", "é", "eu → sou."],
          ["Tu ___ portuguesa?", "és", "sou", "são", "tu → és."],
          ["Ela ___ estudante.", "é", "és", "sou", "ela → é."]
        ]
      },
      dialogue: {
        title: "Première rencontre",
        lines: [
          "A|Olá! Bom dia!|Salut ! Bonjour !",
          "B|Bom dia! Chamo-me Ana. E tu?|Bonjour ! Je m'appelle Ana. Et toi ?|Boa noite, até amanhã!|Sim, obrigada, adeus.",
          "A|Eu sou o Rui. Muito prazer!|Moi, c'est Rui. Enchanté !",
          "B|Muito prazer! Sou francesa.|Enchantée ! Je suis française.|Desculpe, sou boa tarde.|Não, por favor.",
          "A|Que fixe! Como estás?|Super ! Comment vas-tu ?",
          "B|Estou bem, obrigada. E tu?|Je vais bien, merci. Et toi ?|Sou bem, obrigada.|Estou Ana, olá."
        ]
      }
    },
    {
      id: "pt-bas-2", lvl: "A1", icon: "🔢", title: "Les nombres & l'heure",
      desc: "Compter, dire son âge, donner l'heure et un prix.",
      vocab: [
        "um|un (1)", "dois|deux (2)", "três|trois (3)", "quatro|quatre (4)", "cinco|cinq (5)",
        "dez|dix (10)", "vinte|vingt (20)", "cem|cent (100)", "Que horas são?|Quelle heure est-il ?", "meio-dia|midi"
      ],
      phrases: [
        "São três horas.|Il est trois heures.",
        "É meio-dia.|Il est midi.",
        "Tenho vinte e três anos.|J'ai vingt-trois ans.",
        "Quanto custa? Custa cinco euros.|Combien ça coûte ? Ça coûte cinq euros.",
        "Às oito e meia.|À huit heures et demie."
      ],
      grammar: {
        title: "Donner l'heure : é / são",
        tip: "1 heure, midi, minuit → <b>é</b> (<b>É uma hora</b>, <b>É meio-dia</b>). À partir de 2 heures → <b>são</b> (<b>São duas horas</b>). « À » une heure → <b>às</b> (<b>às nove</b>).",
        items: [
          ["___ uma hora.", "É", "São", "Está", "Une heure → é."],
          ["___ quatro horas.", "São", "É", "Estão", "Plusieurs heures → são."],
          ["A aula começa ___ nove horas.", "às", "as", "na", "« à » + heure → às."]
        ]
      },
      dialogue: {
        title: "Au café du coin",
        lines: [
          "A|Bom dia! O que deseja?|Bonjour ! Qu'est-ce que vous désirez ?",
          "B|Um café, por favor. Quanto custa?|Un café, s'il vous plaît. Combien ça coûte ?|Tenho um café anos.|São um café horas.",
          "A|Custa um euro.|Ça coûte un euro.",
          "B|Obrigada. Desculpe, que horas são?|Merci. Pardon, quelle heure est-il ?|Obrigada, é cem euros.|Sim, sou uma hora.",
          "A|São dez e meia.|Il est dix heures et demie.",
          "B|Obrigada, bom dia!|Merci, bonne journée !|São dez obrigada.|Adeus horas."
        ]
      }
    },
    {
      id: "pt-bas-3", lvl: "A1", icon: "👨‍👩‍👧", title: "La famille & les gens",
      desc: "Parler de ta famille, de tes amis, décrire quelqu'un.",
      vocab: [
        "a mãe|la mère", "o pai|le père", "o irmão|le frère", "a irmã|la sœur", "o filho|le fils",
        "a avó|la grand-mère", "o namorado|le petit ami", "o amigo|l'ami", "simpático|sympathique", "alto|grand (taille)"
      ],
      phrases: [
        "Tenho um irmão e uma irmã.|J'ai un frère et une sœur.",
        "A minha mãe chama-se Isabel.|Ma mère s'appelle Isabel.",
        "O meu pai é muito simpático.|Mon père est très sympathique.",
        "Tens irmãos?|Tu as des frères et sœurs ?",
        "Ela é alta e tem olhos verdes.|Elle est grande et elle a les yeux verts."
      ],
      grammar: {
        title: "Les possessifs : o meu, a minha",
        tip: "Le possessif s'accorde avec l'objet possédé et prend l'article : <b>o meu pai</b>, <b>a minha mãe</b>, <b>os meus amigos</b>, <b>as minhas irmãs</b>.",
        items: [
          ["___ irmã vive em Lyon.", "A minha", "O meu", "Minha a", "irmã est féminin → a minha."],
          ["___ pai é professor.", "O meu", "A minha", "Os meus", "pai est masculin singulier → o meu."],
          ["___ amigos são portugueses.", "Os meus", "As minhas", "O meu", "amigos, masculin pluriel → os meus."]
        ]
      },
      dialogue: {
        title: "Photos de famille",
        lines: [
          "A|Quem é esta senhora na foto?|Qui est cette dame sur la photo ?",
          "B|É a minha mãe. Chama-se Isabel.|C'est ma mère. Elle s'appelle Isabel.|É o meu mãe, sou Isabel.|Tenho três horas.",
          "A|E tens irmãos?|Et tu as des frères et sœurs ?",
          "B|Sim, tenho um irmão e uma irmã.|Oui, j'ai un frère et une sœur.|Sim, sou um irmão.|Não, tenho a minha pai.",
          "A|O teu irmão é simpático?|Ton frère est sympa ?",
          "B|É muito simpático e muito alto!|Il est très sympa et très grand !|É muita simpática alto.|Sim, tem vinte horas."
        ]
      }
    },
    {
      id: "pt-bas-4", lvl: "A1", icon: "🧩", title: "Les verbes essentiels",
      desc: "Avoir, aller, faire, aimer, vouloir, parler, habiter…",
      vocab: [
        "ter|avoir", "ir|aller", "fazer|faire", "gostar de|aimer", "querer|vouloir",
        "poder|pouvoir", "falar|parler", "morar|habiter", "comer|manger", "beber|boire"
      ],
      phrases: [
        "Gosto muito de café.|J'aime beaucoup le café.",
        "Vou ao supermercado.|Je vais au supermarché.",
        "Falas inglês?|Tu parles anglais ?",
        "Quero aprender português.|Je veux apprendre le portugais.",
        "Moro em Paris.|J'habite à Paris."
      ],
      grammar: {
        title: "Le présent des verbes en -ar",
        tip: "falar → <b>eu falo</b>, <b>tu falas</b>, <b>ele fala</b>, <b>nós falamos</b>, <b>eles falam</b>. Même modèle pour morar, gostar, trabalhar…",
        items: [
          ["Eu ___ português. (falar)", "falo", "fala", "falas", "eu → -o."],
          ["Tu ___ em Lisboa? (morar)", "moras", "mora", "moro", "tu → -as."],
          ["Nós ___ de música. (gostar)", "gostamos", "gosta", "gostam", "nós → -amos."]
        ]
      },
      dialogue: {
        title: "Faire connaissance",
        lines: [
          "A|Onde moras?|Où habites-tu ?",
          "B|Moro em Paris, mas gosto muito de Lisboa.|J'habite à Paris, mais j'aime beaucoup Lisbonne.|Moras em Paris, obrigada.|Eu mora de Lisboa muito.",
          "A|E falas português?|Et tu parles portugais ?",
          "B|Um pouco. Quero aprender mais!|Un peu. Je veux apprendre davantage !|Falas um pouco tu.|Quero fazer o português comer.",
          "A|Boa! Queres beber um café?|Bien ! Tu veux boire un café ?",
          "B|Sim, quero! Vamos?|Oui, je veux bien ! On y va ?|Sim, bebo-me o café.|Não, gosto ir café."
        ]
      }
    },
    {
      id: "pt-bas-5", lvl: "A1", icon: "☀️", title: "Ma journée",
      desc: "La routine : se lever, travailler, manger, se coucher.",
      vocab: [
        "acordar|se réveiller", "levantar-se|se lever", "tomar o pequeno-almoço|prendre le petit-déjeuner", "trabalhar|travailler",
        "almoçar|déjeuner", "jantar|dîner", "deitar-se|se coucher", "todos os dias|tous les jours", "às vezes|parfois", "cedo|tôt"
      ],
      phrases: [
        "Acordo às sete horas.|Je me réveille à sept heures.",
        "Levanto-me cedo todos os dias.|Je me lève tôt tous les jours.",
        "Almoço com os meus colegas.|Je déjeune avec mes collègues.",
        "À noite, vejo uma série.|Le soir, je regarde une série.",
        "Deito-me por volta da meia-noite.|Je me couche vers minuit."
      ],
      grammar: {
        title: "Les verbes pronominaux (se lever…)",
        tip: "Au Portugal, le pronom se met après le verbe : <b>levanto-me</b> (je me lève), <b>levantas-te</b>, <b>levanta-se</b>. Mais après une négation il passe devant : <b>não me levanto</b>.",
        items: [
          ["Eu ___ às sete. (levantar-se)", "levanto-me", "me levanto", "levanto-se", "Phrase affirmative → levanto-me."],
          ["Ela ___ tarde. (deitar-se)", "deita-se", "se deita-me", "deita-me", "ela → deita-se."],
          ["Ao domingo não ___ cedo. (levantar-se, eu)", "me levanto", "levanto-me", "levanto-se", "Après « não » → me levanto."]
        ]
      },
      dialogue: {
        title: "La routine d'une amie",
        lines: [
          "A|A que horas acordas?|À quelle heure tu te réveilles ?",
          "B|Acordo às sete e levanto-me logo.|Je me réveille à sept heures et je me lève tout de suite.|Acordas às sete horas tu.|Deito-me ao pequeno-almoço.",
          "A|E almoças em casa?|Et tu déjeunes à la maison ?",
          "B|Não, almoço com os meus colegas.|Non, je déjeune avec mes collègues.|Sim, almoças a casa.|Não, janto o almoço.",
          "A|E à noite, o que fazes?|Et le soir, qu'est-ce que tu fais ?",
          "B|Às vezes vejo uma série e deito-me cedo.|Parfois je regarde une série et je me couche tôt.|À noite faço às vezes cedo.|Vejo-me uma série deitar."
        ]
      }
    },
    {
      id: "pt-bas-6", lvl: "A2", icon: "📅", title: "Raconter son week-end",
      desc: "Premiers pas au passé : ce que tu as fait hier, ce week-end.",
      vocab: [
        "ontem|hier", "o fim de semana|le week-end", "fui|je suis allé(e)", "fiz|j'ai fait", "comi|j'ai mangé",
        "vi|j'ai vu", "encontrei|j'ai retrouvé (quelqu'un)", "divertido|amusant", "cansado|fatigué", "aborrecido / chato|ennuyeux"
      ],
      phrases: [
        "No sábado fui à praia.|Samedi, je suis allée à la plage.",
        "Ontem jantei com amigos.|Hier, j'ai dîné avec des amis.",
        "Vi um filme muito bom.|J'ai vu un très bon film.",
        "Não fiz nada de especial.|Je n'ai rien fait de spécial.",
        "Como foi o teu fim de semana?|Comment s'est passé ton week-end ?"
      ],
      grammar: {
        title: "Le passé (pretérito perfeito) des verbes réguliers",
        tip: "-ar : <b>trabalhei, trabalhaste, trabalhou</b>. -er : <b>comi, comeste, comeu</b>. Irréguliers fréquents : <b>fui</b> (ir/ser), <b>fiz</b> (fazer), <b>vi</b> (ver), <b>tive</b> (ter).",
        items: [
          ["Ontem eu ___ muito. (trabalhar)", "trabalhei", "trabalhou", "trabalho", "eu, passé -ar → -ei."],
          ["Tu ___ o filme? (ver)", "viste", "viu", "vi", "tu, passé de ver → viste."],
          ["No sábado ela ___ à praia. (ir)", "foi", "fui", "vai", "ela, passé de ir → foi."]
        ]
      },
      dialogue: {
        title: "Lundi matin à la machine à café",
        lines: [
          "A|Olá! Como foi o teu fim de semana?|Salut ! Comment s'est passé ton week-end ?",
          "B|Foi ótimo! No sábado fui à praia com amigos.|Génial ! Samedi je suis allée à la plage avec des amis.|Vou à praia no sábado passado amanhã.|Foi o fim de semana fui.",
          "A|Que bom! E no domingo?|Super ! Et dimanche ?",
          "B|Não fiz nada de especial, estava cansada.|Je n'ai rien fait de spécial, j'étais fatiguée.|Faço nada domingo cansado.|Fiz-me cansada nada.",
          "A|Eu vi um filme muito divertido.|Moi, j'ai vu un film très drôle.",
          "B|A sério? Qual?|Ah bon ? Lequel ?|Sério vi tu filme.|Divertido foi a mim."
        ]
      }
    }
  ];

  pt.themes.daily = [
    {
      id: "pt-day-1", lvl: "A1", icon: "🛒", title: "Courses & supermarché",
      desc: "Acheter à manger, demander où sont les produits, payer.",
      vocab: [
        "o supermercado|le supermarché", "o pão|le pain", "o leite|le lait", "a fruta|les fruits", "os legumes|les légumes",
        "a carne|la viande", "o peixe|le poisson", "um quilo de|un kilo de", "o saco|le sac", "a caixa|la caisse"
      ],
      phrases: [
        "Queria um quilo de tomates.|Je voudrais un kilo de tomates.",
        "Onde estão os ovos?|Où sont les œufs ?",
        "Precisa de saco?|Vous avez besoin d'un sac ?",
        "Pago com cartão.|Je paie par carte.",
        "É tudo, obrigada.|C'est tout, merci."
      ],
      grammar: {
        title: "Le pluriel",
        tip: "En général on ajoute <b>-s</b> : <b>maçã → maçãs</b>, <b>ovo → ovos</b>. Mots en <b>-l</b> → <b>-is</b> (<b>papel → papéis</b>), en <b>-r / -z</b> → <b>-es</b> (<b>flor → flores</b>).",
        items: [
          ["Quero três ___ (maçã).", "maçãs", "maçães", "maçãos", "maçã + s → maçãs."],
          ["Há ___ ovos?", "alguns", "algum", "algumas", "ovos, masculin pluriel → alguns."],
          ["Comprei duas ___ (flor).", "flores", "flors", "floris", "Mot en -r → -es."]
        ]
      },
      dialogue: {
        title: "À la caisse du supermarché",
        lines: [
          "A|Boa tarde! Tem cartão de cliente?|Bonjour ! Vous avez une carte de fidélité ?",
          "B|Não, não tenho.|Non, je n'en ai pas.|Não, sou cartão.|Sim, tenho um quilo.",
          "A|Precisa de saco?|Vous avez besoin d'un sac ?",
          "B|Sim, um saco, por favor. Pago com cartão.|Oui, un sac, s'il vous plaît. Je paie par carte.|Sim, sou saco com cartão.|Não, preciso de peixe caixa.",
          "A|São doze euros e cinquenta.|Ça fait douze euros cinquante.",
          "B|Aqui está. Obrigada, boa tarde!|Voilà. Merci, bonne journée !|Aqui sou. Adeus manhã!|Doze obrigada saco."
        ]
      }
    },
    {
      id: "pt-day-2", lvl: "A1", icon: "🏠", title: "À la maison",
      desc: "Les pièces, les tâches ménagères, la vie en colocation.",
      vocab: [
        "a casa|la maison", "o quarto|la chambre", "a cozinha|la cuisine", "a sala|le salon",
        "a casa de banho / o banheiro|la salle de bain", "limpar|nettoyer", "cozinhar|cuisiner",
        "lavar a loiça|faire la vaisselle", "o frigorífico / a geladeira|le réfrigérateur", "arrumar|ranger"
      ],
      phrases: [
        "Hoje é a minha vez de limpar a casa.|Aujourd'hui, c'est mon tour de nettoyer la maison.",
        "Podes lavar a loiça?|Tu peux faire la vaisselle ?",
        "A cozinha é pequena mas bonita.|La cuisine est petite mais jolie.",
        "Vou cozinhar o jantar.|Je vais préparer le dîner.",
        "O meu quarto está desarrumado.|Ma chambre est en désordre."
      ],
      grammar: {
        title: "Il y a : há",
        tip: "<b>Há</b> = il y a (<b>Há um sofá na sala</b>). Négatif : <b>Não há</b>. Pour situer quelque chose : <b>fica</b> (<b>O quarto fica no primeiro andar</b>).",
        items: [
          ["___ um sofá na sala.", "Há", "Está", "É", "il y a → há."],
          ["O quarto ___ no primeiro andar.", "fica", "há", "tem", "Situer une pièce → fica."],
          ["Não ___ leite no frigorífico.", "há", "é", "está-se", "il n'y a pas → não há."]
        ]
      },
      dialogue: {
        title: "Organisation en colocation",
        lines: [
          "A|Olá! Hoje quem limpa a casa?|Salut ! Aujourd'hui, qui nettoie la maison ?",
          "B|Hoje é a minha vez. Eu limpo a sala.|Aujourd'hui c'est mon tour. Je nettoie le salon.|Hoje é a minha casa de banho.|Eu sou a sala limpa.",
          "A|Ótimo. Eu vou cozinhar o jantar.|Super. Moi, je vais préparer le dîner.",
          "B|Boa! Depois podes lavar a loiça?|Cool ! Après, tu peux faire la vaisselle ?|Boa, depois lavo-te a loiça?|Cozinho o frigorífico depois.",
          "A|Posso, sim. Há leite no frigorífico?|Oui, je peux. Il y a du lait au frigo ?",
          "B|Não há. Vou ao supermercado.|Il n'y en a pas. Je vais au supermarché.|Não é leite frigorífico.|Há não, sou supermercado."
        ]
      }
    },
    {
      id: "pt-day-3", lvl: "A2", icon: "🌦️", title: "Météo, loisirs & sorties",
      desc: "Parler du temps qu'il fait, de tes loisirs, proposer une sortie.",
      vocab: [
        "o tempo|le temps (météo)", "está calor|il fait chaud", "está frio|il fait froid", "está a chover|il pleut",
        "o sol|le soleil", "ir ao cinema|aller au cinéma", "fazer desporto / fazer esporte|faire du sport",
        "ler|lire", "passear|se promener", "combinar|se mettre d'accord (sur un rendez-vous)"
      ],
      phrases: [
        "Hoje está muito calor!|Il fait très chaud aujourd'hui !",
        "Está a chover, vamos ficar em casa.|Il pleut, restons à la maison.",
        "Gosto de passear à beira-mar.|J'aime me promener au bord de la mer.",
        "Queres ir ao cinema no sábado?|Tu veux aller au cinéma samedi ?",
        "Ao fim de semana faço desporto.|Le week-end, je fais du sport."
      ],
      grammar: {
        title: "Le temps qu'il fait",
        tip: "<b>Está calor / frio / sol</b> (il fait chaud / froid / beau). Action en cours : <b>Está a chover</b> (il pleut en ce moment). Proposer : <b>Queres…?</b> / <b>Vamos…?</b>",
        items: [
          ["Hoje ___ frio.", "está", "é", "tem", "Météo → está."],
          ["Está a ___ muito.", "chover", "chovendo", "chove", "Au Portugal : estar a + infinitif."],
          ["___ ir ao cinema? (tu)", "Queres", "Quero", "Quer-se", "tu → queres."]
        ]
      },
      dialogue: {
        title: "Proposer une sortie",
        lines: [
          "A|Que tempo horrível! Está a chover outra vez.|Quel temps horrible ! Il pleut encore.",
          "B|Pois é! Queres ir ao cinema esta tarde?|Eh oui ! Tu veux aller au cinéma cet après-midi ?|Sim, está a cinema.|O tempo é chover-me.",
          "A|Boa ideia! Que filme?|Bonne idée ! Quel film ?",
          "B|Há uma comédia nova. Dizem que é muito divertida.|Il y a une nouvelle comédie. On dit qu'elle est très drôle.|Há chuva comédia frio.|Sou um filme divertido.",
          "A|Combinado! A que horas?|Ça marche ! À quelle heure ?",
          "B|Às cinco, à porta do cinema.|À cinq heures, devant le cinéma.|São cinco cinemas.|Cinco horas está calor."
        ]
      }
    },
    {
      id: "pt-day-4", lvl: "A2", icon: "📱", title: "Téléphone, rendez-vous & opinions",
      desc: "Appeler, prévenir d'un retard, donner ton avis.",
      vocab: [
        "ligar|appeler (téléphoner)", "a mensagem|le message", "marcar|fixer (un rendez-vous)", "desmarcar|annuler (un rendez-vous)",
        "estar atrasado|être en retard", "acho que|je pense que", "concordo|je suis d'accord", "na minha opinião|à mon avis",
        "ter razão|avoir raison", "depende|ça dépend"
      ],
      phrases: [
        "Posso ligar-te mais tarde?|Je peux t'appeler plus tard ?",
        "Desculpa, estou um bocadinho atrasada.|Désolée, j'ai un peu de retard.",
        "Acho que tens razão.|Je pense que tu as raison.",
        "Na minha opinião, é uma boa ideia.|À mon avis, c'est une bonne idée.",
        "Podemos marcar para amanhã?|On peut prévoir ça pour demain ?"
      ],
      grammar: {
        title: "Donner son avis",
        tip: "<b>Acho que…</b> (je pense que), <b>Concordo</b> / <b>Não concordo</b>, <b>Tens razão</b> (tu as raison — avec <b>ter</b>, comme en français !).",
        items: [
          ["Eu ___ que é uma boa ideia.", "acho", "acha", "achas", "eu → acho."],
          ["Tu ___ razão.", "tens", "és", "estás", "Avoir raison → ter razão."],
          ["___ -te mais tarde. (ligar, eu)", "Ligo", "Liga", "Ligas", "eu → ligo (ligo-te = je t'appelle)."]
        ]
      },
      dialogue: {
        title: "Petit retard",
        lines: [
          "A|Estou? Onde estás?|Allô ? Tu es où ?",
          "B|Desculpa, estou um bocadinho atrasada. Chego em dez minutos.|Désolée, j'ai un peu de retard. J'arrive dans dix minutes.|Desculpa, sou atrasada dez.|Estou onde estás tu.",
          "A|Não faz mal. Vamos jantar no restaurante italiano?|Pas grave. On dîne au restaurant italien ?",
          "B|Hum, depende. Acho que o japonês é melhor.|Hum, ça dépend. Je pense que le japonais est mieux.|Depende, acho-me italiano.|Sim, não concordo jantar.",
          "A|Tens razão, o japonês é ótimo!|Tu as raison, le japonais est super !",
          "B|Combinado! Até já!|Ça marche ! À tout de suite !|Tenho razão, adeus ontem.|Combinado a mensagem."
        ]
      }
    }
  ];
})();
