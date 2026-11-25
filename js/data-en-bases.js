/* ANGLAIS — « Les bases » et « Quotidien » (mêmes conventions que data-en.js) */
(function () {
  const en = window.LANG_DATA.en;

  en.themes.bases = [
    {
      id: "en-bas-1", lvl: "A1", icon: "👋", title: "Dire bonjour & se présenter",
      desc: "Les tout premiers mots : saluer, remercier, dire qui tu es.",
      vocab: [
        "hello|bonjour / salut", "good morning|bonjour (le matin)", "good evening|bonsoir", "goodbye|au revoir",
        "see you later|à plus tard", "please|s'il te plaît / s'il vous plaît", "thank you|merci", "excuse me|excusez-moi",
        "nice to meet you|enchanté(e)", "How are you?|Comment vas-tu ?"
      ],
      phrases: [
        "Hi, my name is Anna.|Salut, je m'appelle Anna.",
        "I'm French.|Je suis française.",
        "Nice to meet you!|Enchantée !",
        "I'm fine, thanks.|Je vais bien, merci.",
        "See you tomorrow!|À demain !"
      ],
      grammar: {
        title: "Le verbe to be (être) au présent",
        tip: "<b>I am</b> (I'm), <b>you are</b> (you're), <b>he / she is</b> (he's / she's), <b>we are</b>, <b>they are</b>. À l'oral, on contracte presque toujours : <b>I'm French.</b>",
        items: [
          ["I ___ French.", "am", "is", "are", "I → am."],
          ["You ___ very kind.", "are", "is", "am", "you → are."],
          ["She ___ a student.", "is", "are", "am", "she → is."]
        ]
      },
      dialogue: {
        title: "Première rencontre",
        lines: [
          "A|Hi! Good morning!|Salut ! Bonjour !",
          "B|Good morning! My name is Anna. And you?|Bonjour ! Je m'appelle Anna. Et toi ?|Good evening, see you tomorrow!|Yes, thank you, goodbye.",
          "A|I'm Tom. Nice to meet you!|Moi, c'est Tom. Enchanté !",
          "B|Nice to meet you too! I'm French.|Enchantée aussi ! Je suis française.|Excuse me, I'm good morning.|No, please.",
          "A|Cool! How are you?|Cool ! Comment vas-tu ?",
          "B|I'm fine, thanks. And you?|Je vais bien, merci. Et toi ?|I'm fine, how are you are.|I am Anna, hello."
        ]
      }
    },
    {
      id: "en-bas-2", lvl: "A1", icon: "🔢", title: "Les nombres & l'heure",
      desc: "Compter, dire son âge, donner l'heure et un prix.",
      vocab: [
        "one|un (1)", "two|deux (2)", "three|trois (3)", "four|quatre (4)", "five|cinq (5)",
        "ten|dix (10)", "twenty|vingt (20)", "a hundred|cent (100)", "What time is it?|Quelle heure est-il ?", "midday|midi"
      ],
      phrases: [
        "It's three o'clock.|Il est trois heures.",
        "It's half past eight.|Il est huit heures et demie.",
        "I'm twenty-three years old.|J'ai vingt-trois ans.",
        "How much is it? It's five pounds.|Combien ça coûte ? Ça coûte cinq livres.",
        "The shop opens at nine.|Le magasin ouvre à neuf heures."
      ],
      grammar: {
        title: "at / on / in pour le temps",
        tip: "<b>at</b> + heure (<b>at 10 a.m.</b>), <b>on</b> + jour (<b>on Monday</b>), <b>in</b> + mois / année / saison (<b>in May</b>). Attention : l'âge se dit avec <b>to be</b> : <b>I'm 23</b>, jamais « I have 23 ».",
        items: [
          ["The meeting is ___ 10 a.m.", "at", "on", "in", "Heure → at."],
          ["My birthday is ___ May.", "in", "on", "at", "Mois → in."],
          ["See you ___ Monday!", "on", "in", "at", "Jour → on."]
        ]
      },
      dialogue: {
        title: "Au café du coin",
        lines: [
          "A|Hi! What can I get you?|Bonjour ! Qu'est-ce que je vous sers ?",
          "B|A coffee, please. How much is it?|Un café, s'il vous plaît. Combien ça coûte ?|I have a coffee years.|It's a coffee o'clock.",
          "A|That's two pounds.|Ça fait deux livres.",
          "B|Thanks. Excuse me, what time is it?|Merci. Excusez-moi, quelle heure est-il ?|Thanks, it's a hundred pounds.|Yes, I am one o'clock.",
          "A|It's half past ten.|Il est dix heures et demie.",
          "B|Thank you, have a nice day!|Merci, bonne journée !|Ten thank you half.|Goodbye o'clock."
        ]
      }
    },
    {
      id: "en-bas-3", lvl: "A1", icon: "👨‍👩‍👧", title: "La famille & les gens",
      desc: "Parler de ta famille, de tes amis, décrire quelqu'un.",
      vocab: [
        "mother|mère", "father|père", "brother|frère", "sister|sœur", "son|fils",
        "grandmother|grand-mère", "boyfriend|petit ami", "friend|ami(e)", "friendly|sympathique", "tall|grand (taille)"
      ],
      phrases: [
        "I have a brother and a sister.|J'ai un frère et une sœur.",
        "My mother's name is Claire.|Ma mère s'appelle Claire.",
        "My father is very friendly.|Mon père est très sympathique.",
        "Do you have any brothers or sisters?|Tu as des frères et sœurs ?",
        "She's tall and she has green eyes.|Elle est grande et elle a les yeux verts."
      ],
      grammar: {
        title: "Les possessifs : my, your, his, her",
        tip: "Le possessif dépend du <b>possesseur</b>, pas de l'objet : <b>his</b> sister (la sœur de lui), <b>her</b> brother (le frère d'elle). Le possessif avec « 's » : <b>Anna's brother</b>.",
        items: [
          ["___ sister lives in Lyon. (moi)", "My", "Me", "Mine", "Avant un nom → my."],
          ["This is Tom and ___ girlfriend.", "his", "her", "he's", "La copine de Tom (lui) → his."],
          ["Anna and ___ brother are here.", "her", "his", "she", "Le frère d'Anna (elle) → her."]
        ]
      },
      dialogue: {
        title: "Photos de famille",
        lines: [
          "A|Who's this woman in the photo?|Qui est cette femme sur la photo ?",
          "B|That's my mother. Her name is Claire.|C'est ma mère. Elle s'appelle Claire.|That's my mother, I am Claire.|I have three o'clock.",
          "A|Do you have any brothers or sisters?|Tu as des frères et sœurs ?",
          "B|Yes, I have a brother and a sister.|Oui, j'ai un frère et une sœur.|Yes, I am a brother.|No, I have my father sister.",
          "A|Is your brother nice?|Ton frère est sympa ?",
          "B|He's really friendly, and very tall!|Il est vraiment sympa, et très grand !|She is very friendly tall.|Yes, he has twenty o'clock."
        ]
      }
    },
    {
      id: "en-bas-4", lvl: "A1", icon: "🧩", title: "Les verbes essentiels",
      desc: "Avoir, aller, faire, aimer, vouloir, parler, habiter…",
      vocab: [
        "to have|avoir", "to go|aller", "to do / to make|faire", "to like|aimer (bien)", "to want|vouloir",
        "can|pouvoir", "to speak|parler", "to live|habiter / vivre", "to eat|manger", "to drink|boire"
      ],
      phrases: [
        "I really like coffee.|J'aime beaucoup le café.",
        "I'm going to the supermarket.|Je vais au supermarché.",
        "Do you speak English?|Tu parles anglais ?",
        "I want to learn English.|Je veux apprendre l'anglais.",
        "I live in Paris.|J'habite à Paris."
      ],
      grammar: {
        title: "Le présent simple et le -s de la 3e personne",
        tip: "<b>I / you / we / they live</b>, mais <b>he / she lives</b>. Questions et négations avec <b>do / does</b> : <b>Do you speak…?</b>, <b>She doesn't like…</b>",
        items: [
          ["She ___ in London. (live)", "lives", "live", "living", "she → -s."],
          ["___ you speak Portuguese?", "Do", "Does", "Are", "you → Do."],
          ["He ___ like fish.", "doesn't", "don't", "isn't", "he → doesn't + verbe sans -s."]
        ]
      },
      dialogue: {
        title: "Faire connaissance",
        lines: [
          "A|Where do you live?|Où habites-tu ?",
          "B|I live in Paris, but I really like London.|J'habite à Paris, mais j'aime beaucoup Londres.|You live in Paris, thank you.|I lives London very.",
          "A|And do you speak English?|Et tu parles anglais ?",
          "B|A little. I want to learn more!|Un peu. Je veux apprendre davantage !|You speak a little you.|I want do English eat.",
          "A|Great! Do you want to have a coffee?|Super ! Tu veux prendre un café ?",
          "B|Yes, I'd love to! Let's go!|Oui, avec plaisir ! On y va !|Yes, I drink me coffee.|No, I like go coffee."
        ]
      }
    },
    {
      id: "en-bas-5", lvl: "A1", icon: "☀️", title: "Ma journée",
      desc: "La routine : se lever, travailler, manger, se coucher.",
      vocab: [
        "to wake up|se réveiller", "to get up|se lever", "to have breakfast|prendre le petit-déjeuner", "to work|travailler",
        "to have lunch|déjeuner", "to have dinner|dîner", "to go to bed|se coucher", "every day|tous les jours", "sometimes|parfois", "early|tôt"
      ],
      phrases: [
        "I wake up at seven.|Je me réveille à sept heures.",
        "I get up early every day.|Je me lève tôt tous les jours.",
        "I have lunch with my colleagues.|Je déjeune avec mes collègues.",
        "In the evening, I watch a series.|Le soir, je regarde une série.",
        "I go to bed around midnight.|Je me couche vers minuit."
      ],
      grammar: {
        title: "Les adverbes de fréquence",
        tip: "<b>always, usually, often, sometimes, never</b> se placent <b>avant</b> le verbe (<b>I always get up early</b>) mais <b>après</b> to be (<b>She is never late</b>). Question : <b>How often…?</b>",
        items: [
          ["I ___ get up early.", "always", "am always", "always am", "Avant un verbe d'action."],
          ["She is ___ late.", "never", "not never", "ever", "Après « is » : She is never late."],
          ["___ do you go to the gym?", "How often", "How much", "How many", "Fréquence → How often."]
        ]
      },
      dialogue: {
        title: "La routine d'une amie",
        lines: [
          "A|What time do you wake up?|À quelle heure tu te réveilles ?",
          "B|I wake up at seven and I get up straight away.|Je me réveille à sept heures et je me lève tout de suite.|You wake up seven o'clock you.|I go to bed for breakfast.",
          "A|Do you have lunch at home?|Tu déjeunes à la maison ?",
          "B|No, I have lunch with my colleagues.|Non, je déjeune avec mes collègues.|Yes, you have lunch home.|No, I have dinner the lunch.",
          "A|And what do you do in the evening?|Et qu'est-ce que tu fais le soir ?",
          "B|I sometimes watch a series and I go to bed early.|Parfois je regarde une série et je me couche tôt.|In the evening I do sometimes early.|I watch me a series bed."
        ]
      }
    },
    {
      id: "en-bas-6", lvl: "A2", icon: "📅", title: "Raconter son week-end",
      desc: "Premiers pas au passé : ce que tu as fait hier, ce week-end.",
      vocab: [
        "yesterday|hier", "the weekend|le week-end", "went|suis allé(e) (go)", "did|ai fait (do)", "ate|ai mangé (eat)",
        "saw|ai vu (see)", "met|ai retrouvé / rencontré (meet)", "fun|amusant", "tired|fatigué", "boring|ennuyeux"
      ],
      phrases: [
        "On Saturday I went to the beach.|Samedi, je suis allée à la plage.",
        "Yesterday I had dinner with friends.|Hier, j'ai dîné avec des amis.",
        "I saw a really good film.|J'ai vu un très bon film.",
        "I didn't do anything special.|Je n'ai rien fait de spécial.",
        "How was your weekend?|Comment s'est passé ton week-end ?"
      ],
      grammar: {
        title: "Le prétérit (past simple)",
        tip: "Réguliers : <b>-ed</b> (work → worked). Irréguliers fréquents : go → <b>went</b>, see → <b>saw</b>, do → <b>did</b>, have → <b>had</b>. Négation : <b>didn't</b> + verbe de base (<b>I didn't go</b>).",
        items: [
          ["Yesterday I ___ a lot. (work)", "worked", "work", "working", "Régulier → -ed."],
          ["We ___ to the cinema. (go)", "went", "goed", "gone", "go est irrégulier → went."],
          ["I ___ see him yesterday.", "didn't", "don't", "wasn't", "Négation au passé → didn't + base verbale."]
        ]
      },
      dialogue: {
        title: "Lundi matin à la machine à café",
        lines: [
          "A|Hi! How was your weekend?|Salut ! Comment s'est passé ton week-end ?",
          "B|It was great! On Saturday I went to the beach with friends.|Génial ! Samedi je suis allée à la plage avec des amis.|I go to the beach last Saturday tomorrow.|It was the weekend went.",
          "A|Nice! And on Sunday?|Sympa ! Et dimanche ?",
          "B|I didn't do anything special, I was tired.|Je n'ai rien fait de spécial, j'étais fatiguée.|I don't did nothing Sunday tired.|I was do nothing tired.",
          "A|I saw a really funny film.|Moi, j'ai vu un film vraiment drôle.",
          "B|Really? Which one?|Ah bon ? Lequel ?|Really you saw film.|Funny was to me."
        ]
      }
    }
  ];

  en.themes.daily = [
    {
      id: "en-day-1", lvl: "A1", icon: "🛒", title: "Courses & supermarché",
      desc: "Acheter à manger, demander où sont les produits, payer.",
      vocab: [
        "supermarket|supermarché", "bread|pain", "milk|lait", "fruit|fruits", "vegetables|légumes",
        "meat|viande", "fish|poisson", "a kilo of|un kilo de", "bag|sac", "checkout|caisse"
      ],
      phrases: [
        "I'd like a kilo of tomatoes.|Je voudrais un kilo de tomates.",
        "Where are the eggs?|Où sont les œufs ?",
        "Do you need a bag?|Vous avez besoin d'un sac ?",
        "I'll pay by card.|Je vais payer par carte.",
        "That's all, thanks.|C'est tout, merci."
      ],
      grammar: {
        title: "some / any, much / many",
        tip: "<b>some</b> dans les phrases affirmatives, <b>any</b> dans les questions et négations. <b>How many</b> + pluriel (eggs), <b>How much</b> + indénombrable (milk, bread).",
        items: [
          ["Is there ___ milk?", "any", "some", "a", "Question → any."],
          ["I need ___ apples.", "some", "any", "a", "Affirmatif → some."],
          ["How ___ eggs do we need?", "many", "much", "lot", "eggs est dénombrable → many."]
        ]
      },
      dialogue: {
        title: "À la caisse du supermarché",
        lines: [
          "A|Hello! Do you have a loyalty card?|Bonjour ! Vous avez une carte de fidélité ?",
          "B|No, I don't.|Non, je n'en ai pas.|No, I am a card.|Yes, I have a kilo.",
          "A|Do you need a bag?|Vous avez besoin d'un sac ?",
          "B|Yes, one bag, please. I'll pay by card.|Oui, un sac, s'il vous plaît. Je vais payer par carte.|Yes, I am bag by card.|No, I need fish checkout.",
          "A|That's twelve pounds fifty.|Ça fait douze livres cinquante.",
          "B|Here you are. Thanks, have a nice day!|Voilà. Merci, bonne journée !|Here I am. Goodbye morning!|Twelve thanks bag."
        ]
      }
    },
    {
      id: "en-day-2", lvl: "A1", icon: "🏠", title: "À la maison",
      desc: "Les pièces, les tâches ménagères, la vie en colocation.",
      vocab: [
        "house|maison", "bedroom|chambre", "kitchen|cuisine", "living room|salon", "bathroom|salle de bain",
        "to clean|nettoyer", "to cook|cuisiner", "to do the washing-up / to do the dishes|faire la vaisselle",
        "fridge|réfrigérateur", "to tidy up|ranger"
      ],
      phrases: [
        "It's my turn to clean the flat.|C'est mon tour de nettoyer l'appartement.",
        "Can you do the washing-up?|Tu peux faire la vaisselle ?",
        "The kitchen is small but nice.|La cuisine est petite mais jolie.",
        "I'm going to cook dinner.|Je vais préparer le dîner.",
        "My room is a mess.|Ma chambre est en désordre."
      ],
      grammar: {
        title: "There is / there are",
        tip: "<b>There is</b> + singulier (<b>There's a sofa</b>), <b>There are</b> + pluriel (<b>There are two bedrooms</b>). Question : <b>Is there…? / Are there…?</b>",
        items: [
          ["There ___ a sofa in the living room.", "is", "are", "be", "Singulier → is."],
          ["There ___ two bedrooms.", "are", "is", "has", "Pluriel → are."],
          ["___ there any milk in the fridge?", "Is", "Are", "Has", "milk est indénombrable → Is there."]
        ]
      },
      dialogue: {
        title: "Organisation en colocation",
        lines: [
          "A|Hi! Who's cleaning the flat today?|Salut ! Qui nettoie l'appart aujourd'hui ?",
          "B|It's my turn today. I'll clean the living room.|C'est mon tour aujourd'hui. Je nettoie le salon.|It's my bathroom today.|I am the living room clean.",
          "A|Great. I'm going to cook dinner.|Super. Moi, je vais préparer le dîner.",
          "B|Nice! Can you do the washing-up after?|Cool ! Tu peux faire la vaisselle après ?|Nice, after I wash you the dishes?|I cook the fridge after.",
          "A|Sure. Is there any milk in the fridge?|Bien sûr. Il y a du lait au frigo ?",
          "B|No, there isn't. I'll go to the supermarket.|Non, il n'y en a pas. Je vais aller au supermarché.|No, there are milk fridge.|There is not, I am supermarket."
        ]
      }
    },
    {
      id: "en-day-3", lvl: "A2", icon: "🌦️", title: "Météo, loisirs & sorties",
      desc: "Parler du temps qu'il fait, de tes loisirs, proposer une sortie.",
      vocab: [
        "weather|temps (météo)", "it's hot|il fait chaud", "it's cold|il fait froid", "it's raining|il pleut", "sunny|ensoleillé",
        "to go to the cinema / to go to the movies|aller au cinéma", "to do sport|faire du sport", "to read|lire",
        "to go for a walk|se promener", "to meet up|se retrouver"
      ],
      phrases: [
        "It's really hot today!|Il fait vraiment chaud aujourd'hui !",
        "It's raining, let's stay at home.|Il pleut, restons à la maison.",
        "I like going for walks by the sea.|J'aime me promener au bord de la mer.",
        "Do you want to go to the cinema on Saturday?|Tu veux aller au cinéma samedi ?",
        "At the weekend, I do sport.|Le week-end, je fais du sport."
      ],
      grammar: {
        title: "Proposer & parler de ses goûts",
        tip: "<b>like / love / hate + -ing</b> (<b>I love reading</b>). Proposer : <b>Shall we…?</b>, <b>Do you want to…?</b>, <b>Let's…!</b> Action en cours : <b>It's raining</b>.",
        items: [
          ["I love ___ . (read)", "reading", "read", "to reading", "love + -ing."],
          ["___ we go out tonight?", "Shall", "Do", "Are", "Proposition → Shall we…?"],
          ["Look, it ___ ! (rain)", "'s raining", "rains", "raining", "En ce moment → present continuous."]
        ]
      },
      dialogue: {
        title: "Proposer une sortie",
        lines: [
          "A|What horrible weather! It's raining again.|Quel temps horrible ! Il pleut encore.",
          "B|I know! Do you want to go to the cinema this afternoon?|Je sais ! Tu veux aller au cinéma cet après-midi ?|Yes, it's raining cinema.|The weather is rain me.",
          "A|Good idea! Which film?|Bonne idée ! Quel film ?",
          "B|There's a new comedy. People say it's really funny.|Il y a une nouvelle comédie. Il paraît qu'elle est très drôle.|There is rain comedy cold.|I am a funny film.",
          "A|Great! What time?|Super ! À quelle heure ?",
          "B|At five, outside the cinema.|À cinq heures, devant le cinéma.|It's five cinemas.|Five o'clock it's hot."
        ]
      }
    },
    {
      id: "en-day-4", lvl: "A2", icon: "📱", title: "Téléphone, rendez-vous & opinions",
      desc: "Appeler, prévenir d'un retard, donner ton avis.",
      vocab: [
        "to call|appeler (téléphoner)", "to call back|rappeler", "message / text|message / SMS", "to cancel|annuler",
        "to be running late|être en retard", "I think that|je pense que", "I agree|je suis d'accord", "in my opinion|à mon avis",
        "to be right|avoir raison", "it depends|ça dépend"
      ],
      phrases: [
        "Can I call you back later?|Je peux te rappeler plus tard ?",
        "Sorry, I'm running a bit late.|Désolée, j'ai un peu de retard.",
        "I think you're right.|Je pense que tu as raison.",
        "In my opinion, it's a good idea.|À mon avis, c'est une bonne idée.",
        "Shall we say tomorrow?|On dit demain ?"
      ],
      grammar: {
        title: "Donner son avis (pièges des francophones)",
        tip: "<b>I agree</b> (jamais « I am agree »). <b>You're right</b> (avoir raison = <b>to be</b> right). <b>I think so</b> / <b>I don't think so</b>.",
        items: [
          ["I ___ with you.", "agree", "am agree", "agreeing", "agree est un verbe : I agree."],
          ["You ___ right.", "are", "have", "is", "Avoir raison → to be right."],
          ["I'll call you ___ later.", "back", "again back", "return", "Rappeler → call back."]
        ]
      },
      dialogue: {
        title: "Petit retard",
        lines: [
          "A|Hello? Where are you?|Allô ? Tu es où ?",
          "B|Sorry, I'm running a bit late. I'll be there in ten minutes.|Désolée, j'ai un peu de retard. J'arrive dans dix minutes.|Sorry, I am late ten.|I am where are you.",
          "A|No worries. Shall we have dinner at the Italian place?|Pas de souci. On dîne à l'italien ?",
          "B|Hmm, it depends. I think the Japanese one is better.|Hum, ça dépend. Je pense que le japonais est mieux.|It depends, I am agree Italian.|Yes, I don't agree dinner.",
          "A|You're right, the Japanese place is great!|Tu as raison, le japonais est super !",
          "B|Perfect! See you soon!|Parfait ! À tout de suite !|I have right, goodbye yesterday.|Perfect the message."
        ]
      }
    }
  ];
})();
