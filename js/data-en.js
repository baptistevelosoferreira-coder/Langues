/* Contenu ANGLAIS
   Conventions :
   - placement : [niveau, compétence, consigne, [BONNE réponse, faux, faux, faux], extra]
       extra = {au:"texte lu à voix haute"} ou {tx:"texte à lire"}
   - vocab : "cible|français|note"   (alternatives UK / US séparées par " / ")
   - phrases : "cible|français"
   - grammar.items : [phrase avec ___, bonne, fausse, fausse, explication]
   - dialogue.lines : "A|texte|traduction"  ou  "B|bonne réplique|traduction|fausse 1|fausse 2"
*/
window.LANG_DATA = window.LANG_DATA || {};
window.LANG_DATA.en = {
  code: "en",
  name: "Anglais",
  native: "English",
  flag: "🇬🇧",
  variants: { UK: { label: "Britannique 🇬🇧", tts: "en-GB" }, US: { label: "Américain 🇺🇸", tts: "en-US" } },
  defaultVariant: "UK",

  placement: [
    // ---------- A1
    ["A1", "grammar", "She ___ a student.", ["is", "are", "am", "be"]],
    ["A1", "vocab", "Le contraire de « big » :", ["small", "tall", "long", "old"]],
    ["A1", "grammar", "I ___ coffee every morning.", ["drink", "drinks", "drinking", "am drink"]],
    ["A1", "listening", "Quel âge a Tom ?", ["20 ans", "12 ans", "30 ans", "22 ans"], { au: "My name is Tom and I am twenty years old." }],
    ["A1", "vocab", "« Mardi » se dit :", ["Tuesday", "Thursday", "Wednesday", "Monday"]],
    ["A1", "reading", "Avec qui vit Anna ?", ["Avec sa sœur", "Avec sa mère", "Seule avec son chat", "Avec son frère"], { tx: "Hi! I'm Anna. I live in London with my sister. We have a cat." }],
    ["A1", "listening", "Le train part à :", ["8h30", "8h00", "7h30", "9h30"], { au: "The train leaves at half past eight." }],
    // ---------- A2
    ["A2", "grammar", "Yesterday we ___ to the cinema.", ["went", "go", "gone", "goes"]],
    ["A2", "grammar", "This phone is ___ than my old one.", ["cheaper", "more cheap", "cheapest", "the cheaper"]],
    ["A2", "vocab", "Au restaurant, pour payer, on demande :", ["the bill", "the note", "the addition", "the count"]],
    ["A2", "grammar", "There isn't ___ milk in the fridge.", ["any", "some", "many", "a"]],
    ["A2", "listening", "La personne cherche :", ["une pharmacie", "une gare", "un hôpital", "une banque"], { au: "Excuse me, could you tell me where the nearest pharmacy is, please?" }],
    ["A2", "reading", "Quand a lieu la réunion maintenant ?", ["Lundi à 10h", "Vendredi à 10h", "Lundi à 14h", "Elle est annulée sans nouvelle date"], { tx: "Dear team, the meeting on Friday is cancelled. We will meet on Monday at 10 a.m. instead." }],
    ["A2", "vocab", "« Réserver une table » :", ["to book a table", "to keep a table", "to order a table", "to rent a table"]],
    // ---------- B1
    ["B1", "grammar", "I ___ here since 2022.", ["have lived", "live", "am living", "lived"]],
    ["B1", "grammar", "If it rains tomorrow, we ___ at home.", ["will stay", "would stay", "stayed", "had stayed"]],
    ["B1", "vocab", "« Une date limite / échéance » :", ["a deadline", "a dateline", "a timeline", "a lifeline"]],
    ["B1", "grammar", "The report ___ by the marketing team last week.", ["was written", "wrote", "has written", "is writing"]],
    ["B1", "listening", "La personne…", ["ne pourra pas venir à la réunion", "sera en retard à la réunion", "organise la réunion", "a oublié la réunion"], { au: "I'm afraid I can't make it to the meeting, something urgent came up." }],
    ["B1", "reading", "Qu'est-ce qui n'a PAS progressé ?", ["Les conversions", "Le trafic du site", "La campagne", "Le budget"], { tx: "Our new campaign increased website traffic by 40%, but conversions stayed flat." }],
    ["B1", "vocab", "« To look forward to something » signifie :", ["avoir hâte de quelque chose", "regarder devant soi", "chercher quelque chose", "prévoir quelque chose"]],
    // ---------- B2
    ["B2", "grammar", "If I ___ about the problem earlier, I would have fixed it.", ["had known", "knew", "have known", "would know"]],
    ["B2", "grammar", "She suggested ___ the launch until May.", ["postponing", "to postpone", "postpone", "postponed"]],
    ["B2", "vocab", "Le « churn rate », c'est :", ["le taux d'attrition des clients", "le taux de clic", "le taux de croissance", "le taux de rebond"]],
    ["B2", "grammar", "Hardly ___ the presentation started when the projector broke down.", ["had", "has", "did", "was"]],
    ["B2", "listening", "Que s'est-il passé ?", ["L'équipe a dépassé ses objectifs malgré un petit budget", "L'équipe a manqué ses objectifs", "Le budget a été augmenté", "Les objectifs ont été revus à la baisse"], { au: "Despite a tight budget, the team managed to exceed its quarterly targets." }],
    ["B2", "reading", "Selon le texte, la principale difficulté est de :", ["mesurer l'impact réel sur les ventes", "trouver des influenceurs", "augmenter la notoriété", "réduire les coûts"], { tx: "While influencer marketing can boost awareness quickly, brands often struggle to measure its actual impact on sales." }],
    ["B2", "vocab", "« To raise awareness » :", ["sensibiliser / accroître la notoriété", "lever des fonds", "augmenter les prix", "se réveiller"]],
    // ---------- C1
    ["C1", "grammar", "Not only ___ the deadline, but they also went over budget.", ["did they miss", "they missed", "they did miss", "missed they"]],
    ["C1", "vocab", "« To cut corners » signifie :", ["bâcler pour gagner du temps ou de l'argent", "prendre un raccourci", "réduire les effectifs", "arrondir les angles"]],
    ["C1", "grammar", "It's high time we ___ our pricing strategy.", ["reviewed", "review", "will review", "have reviewed"]],
    ["C1", "vocab", "Le plus proche de « to leverage » :", ["to make the most of", "to lift up", "to level", "to lessen"]],
    ["C1", "listening", "Le locuteur exprime :", ["un regret de ne pas avoir anticipé", "sa satisfaction", "une prévision optimiste", "une demande d'aide"], { au: "Had we anticipated the shift in consumer behaviour, we wouldn't be scrambling to catch up now." }],
    ["C1", "reading", "Quel a été l'effet du changement d'identité de marque ?", ["Il a éloigné une partie des clients fidèles", "Il a attiré beaucoup de nouveaux clients", "Il a été critiqué par les designers", "Il a été abandonné"], { tx: "The rebrand, though widely praised by designers, alienated a sizeable share of the brand's long-standing customers." }],
    ["C1", "grammar", "I'd rather you ___ the client yourself.", ["called", "call", "to call", "will call"]],
    // ---------- C2
    ["C2", "vocab", "« To be at loggerheads with someone » :", ["être en conflit ouvert avec quelqu'un", "être d'accord avec quelqu'un", "être en tête devant quelqu'un", "collaborer avec quelqu'un"]],
    ["C2", "grammar", "___ the market conditions, the results are remarkable.", ["Given", "Giving", "Gave", "Being given that"]],
    ["C2", "vocab", "« Ubiquitous » signifie :", ["omniprésent", "unique", "ambigu", "rare"]],
    ["C2", "grammar", "Little ___ that the campaign would go viral.", ["did they suspect", "they suspected", "they did suspect", "suspected they"]],
    ["C2", "reading", "Le texte suggère que la stratégie :", ["paraissait centrée client mais visait surtout les marges", "était réellement centrée client", "a échoué à cause des clients", "privilégiait le long terme"], { tx: "The firm's ostensibly customer-centric strategy belied a relentless focus on short-term margins." }],
    ["C2", "listening", "Quel était le problème du pitch ?", ["Il passait sous silence les points clés pour le client", "Il était trop long", "Il était mal présenté visuellement", "Il était trop technique"], { au: "Their pitch was slick, but it glossed over the very issues the client cared about most." }],
    ["C2", "vocab", "« A moot point » :", ["une question discutable ou devenue sans intérêt pratique", "un point clé incontestable", "un argument décisif", "un point de départ"]]
  ],

  themes: {
    /* =============================== PRO =============================== */
    pro: [
      {
        id: "en-pro-1", lvl: "A2", icon: "📣", title: "Les bases du marketing digital",
        desc: "Campagnes, audience, réseaux sociaux : le vocabulaire de tous les jours.",
        vocab: [
          "campaign|campagne", "target audience|cible / audience cible", "brand|marque", "reach|portée",
          "engagement|engagement (interactions)", "social media|réseaux sociaux", "budget|budget",
          "to launch|lancer", "customer|client", "awareness|notoriété"
        ],
        phrases: [
          "We are launching a new campaign next week.|Nous lançons une nouvelle campagne la semaine prochaine.",
          "Our target audience is young professionals.|Notre cible, ce sont les jeunes actifs.",
          "The post had a great reach on Instagram.|La publication a eu une très bonne portée sur Instagram.",
          "What is the budget for this campaign?|Quel est le budget de cette campagne ?",
          "We want to build brand awareness.|Nous voulons développer la notoriété de la marque."
        ],
        grammar: {
          title: "Present simple vs present continuous",
          tip: "Present simple = habitudes, vérités (<b>We post every day</b>). Present continuous = action en cours ou planifiée (<b>We are launching a campaign</b>).",
          items: [
            ["We usually ___ three posts a week.", "publish", "are publishing", "publishes", "Habitude (usually) → present simple. Sujet « we » → pas de -s."],
            ["Look! The video ___ viral right now.", "is going", "goes", "go", "« right now » → action en cours → present continuous."],
            ["Our brand ___ sustainable products.", "sells", "sell", "is sell", "Vérité générale + sujet singulier (our brand) → -s."]
          ]
        },
        dialogue: {
          title: "Point rapide avec ta manager",
          lines: [
            "A|Hi! How is the new campaign going?|Salut ! Comment se passe la nouvelle campagne ?",
            "B|It's going well, the reach is higher than expected.|Ça se passe bien, la portée est plus élevée que prévu.|It's going to the office at nine.|I go well, thank you very much.",
            "A|Great! Who is our target audience again?|Super ! C'est quoi déjà notre cible ?",
            "B|Mainly students and young professionals.|Surtout des étudiants et des jeunes actifs.|Mainly on Tuesday and Friday.|Yes, it is a big target.",
            "A|Perfect. Can you send me the figures tomorrow?|Parfait. Tu peux m'envoyer les chiffres demain ?",
            "B|Sure, I'll send them first thing in the morning.|Bien sûr, je te les envoie dès le matin.|Sure, I sent them yesterday night tomorrow.|No, the figures is good."
          ]
        }
      },
      {
        id: "en-pro-2", lvl: "B1", icon: "📊", title: "Funnel, KPI & data",
        desc: "Parler de leads, de conversion, de ROI et de tableaux de bord.",
        vocab: [
          "lead|prospect (lead)", "sales funnel|tunnel de vente", "conversion rate|taux de conversion",
          "click-through rate (CTR)|taux de clic", "return on investment (ROI)|retour sur investissement",
          "dashboard|tableau de bord", "to track|suivre / mesurer", "retention|fidélisation / rétention",
          "benchmark|point de référence / étalon", "insight|enseignement / insight"
        ],
        phrases: [
          "Our conversion rate has gone up by two percent.|Notre taux de conversion a augmenté de deux pour cent.",
          "We need to track this KPI every week.|Nous devons suivre ce KPI chaque semaine.",
          "Most leads drop out at this stage of the funnel.|La plupart des leads décrochent à cette étape du tunnel.",
          "The dashboard gives us useful insights.|Le tableau de bord nous donne des enseignements utiles.",
          "Customer retention is our main priority.|La fidélisation client est notre priorité principale."
        ],
        grammar: {
          title: "Present perfect pour parler de résultats",
          tip: "On utilise <b>have/has + participe passé</b> pour un résultat visible maintenant, sans date précise : <b>Sales have increased.</b> Avec une date passée précise → prétérit : <b>Sales increased in May.</b>",
          items: [
            ["Our CTR ___ since we changed the visuals.", "has improved", "improved", "is improving since", "« since » + résultat actuel → present perfect."],
            ["Last month, we ___ 500 new leads.", "generated", "have generated", "generate", "« last month » = moment passé précis → prétérit."],
            ["We ___ the new dashboard yet.", "haven't tested", "didn't test", "don't tested", "« yet » s'emploie avec le present perfect."]
          ]
        },
        dialogue: {
          title: "Réunion KPI du lundi",
          lines: [
            "A|So, what do the numbers look like this week?|Alors, à quoi ressemblent les chiffres cette semaine ?",
            "B|Traffic is stable, but the conversion rate has dropped slightly.|Le trafic est stable, mais le taux de conversion a un peu baissé.|The numbers look like a big dashboard.|We have dropped the traffic on the floor.",
            "A|Any idea why?|Une idée de la raison ?",
            "B|Most leads seem to drop out on the payment page.|La plupart des leads semblent abandonner sur la page de paiement.|Yes, because it is Monday today.|No idea, I don't track the weather.",
            "A|OK. What do you suggest?|OK. Qu'est-ce que tu proposes ?",
            "B|We could run an A/B test to simplify that page.|On pourrait faire un test A/B pour simplifier cette page.|We could run to the shop.|I suggest the page is very simplify."
          ]
        }
      },
      {
        id: "en-pro-3", lvl: "B1", icon: "✉️", title: "E-mails & réunions",
        desc: "Relancer, planifier, envoyer une pièce jointe, animer une réunion.",
        vocab: [
          "meeting|réunion", "agenda|ordre du jour", "deadline|date limite", "to schedule|planifier / programmer",
          "attached|en pièce jointe", "to follow up|relancer / faire le suivi", "reminder|rappel",
          "to reschedule|reporter / reprogrammer", "available|disponible", "feedback|retour / avis"
        ],
        phrases: [
          "I'm following up on my previous email.|Je reviens vers vous concernant mon précédent e-mail.",
          "Please find attached the presentation.|Veuillez trouver ci-joint la présentation.",
          "Could we schedule a call this week?|Pourrions-nous planifier un appel cette semaine ?",
          "I look forward to hearing from you.|Dans l'attente de votre retour.",
          "Let's move on to the next point on the agenda.|Passons au point suivant de l'ordre du jour."
        ],
        grammar: {
          title: "Les formules polies : could / would",
          tip: "Pour demander poliment : <b>Could you…?</b> / <b>Would you mind + V-ing?</b> / <b>I would like to…</b>. Évite « I want » dans un e-mail pro.",
          items: [
            ["Would you mind ___ me the file?", "sending", "to send", "send", "« Would you mind » est suivi de V-ing."],
            ["___ you share your feedback by Friday?", "Could", "Must", "Do", "Demande polie → Could you…?"],
            ["I ___ like to reschedule our meeting.", "would", "will", "am", "« I would like to » = je voudrais (formule polie)."]
          ]
        },
        dialogue: {
          title: "Organiser une réunion client",
          lines: [
            "A|Hello, this is Mark from Bright Agency. Are you available on Thursday?|Bonjour, c'est Mark de Bright Agency. Êtes-vous disponible jeudi ?",
            "B|I'm afraid I'm busy on Thursday. Could we reschedule to Friday morning?|Je crains d'être prise jeudi. Pourrions-nous décaler à vendredi matin ?|I'm afraid of Thursday.|Yes I am busy so yes Thursday is perfect.",
            "A|Friday at 10 works for me. I'll send you the agenda.|Vendredi à 10h me convient. Je vous envoie l'ordre du jour.",
            "B|Perfect, thank you. Could you also attach last month's report?|Parfait, merci. Pourriez-vous aussi joindre le rapport du mois dernier ?|Perfect, I will attach you on Friday.|Thank you, the agenda is very hungry.",
            "A|Of course. Anything else?|Bien sûr. Autre chose ?",
            "B|No, that's all. I look forward to our meeting.|Non, c'est tout. Au plaisir de notre réunion.|No, I look forward to the past.|Yes, nothing more else."
          ]
        }
      },
      {
        id: "en-pro-4", lvl: "B2", icon: "🔎", title: "SEO, SEA & contenu",
        desc: "Mots-clés, trafic organique, landing pages et copywriting.",
        vocab: [
          "keyword|mot-clé", "organic traffic|trafic organique", "ranking|positionnement / classement",
          "backlink|lien entrant (backlink)", "paid search|référencement payant (SEA)", "landing page|page d'atterrissage",
          "bounce rate|taux de rebond", "call to action (CTA)|appel à l'action", "copywriting|rédaction publicitaire",
          "to optimise / to optimize|optimiser"
        ],
        phrases: [
          "We rank on the first page for this keyword.|Nous sommes positionnés en première page sur ce mot-clé.",
          "The bounce rate on the landing page is too high.|Le taux de rebond de la landing page est trop élevé.",
          "We should optimise the meta descriptions.|Nous devrions optimiser les méta-descriptions.",
          "Paid search brings quick results but it's expensive.|Le SEA donne des résultats rapides mais coûte cher.",
          "The call to action needs to stand out more.|L'appel à l'action doit ressortir davantage."
        ],
        grammar: {
          title: "Conseiller et suggérer",
          tip: "<b>should / ought to</b> + verbe ; <b>suggest / recommend + V-ing</b> ou <b>suggest that we + verbe</b>. Jamais « suggest to do ».",
          items: [
            ["I recommend ___ more long-tail keywords.", "targeting", "to target", "target", "recommend + V-ing."],
            ["We ___ improve the loading speed of the page.", "should", "should to", "ought", "should + base verbale (sans to). « ought » demande « to »."],
            ["She suggested that we ___ the headline.", "change", "to change", "changing", "suggest that + sujet + base verbale."]
          ]
        },
        dialogue: {
          title: "Audit SEO avec un client",
          lines: [
            "A|Our website traffic has been falling for months. What's going on?|Le trafic de notre site baisse depuis des mois. Que se passe-t-il ?",
            "B|Your rankings dropped after the last Google update, mainly on key product pages.|Votre positionnement a chuté après la dernière mise à jour Google, surtout sur les pages produits clés.|Your traffic is falling on the floor because of the rain.|Google has been updated your website for months.",
            "A|Should we invest more in paid search then?|Devrions-nous investir davantage dans le SEA alors ?",
            "B|In the short term, yes, but I'd recommend improving your content first.|À court terme oui, mais je recommanderais d'abord d'améliorer votre contenu.|Yes, I recommend to pay more and more.|No, paid search is a free search.",
            "A|What would you start with?|Par quoi commenceriez-vous ?",
            "B|I'd start by optimising the landing pages and reducing the bounce rate.|Je commencerais par optimiser les landing pages et réduire le taux de rebond.|I would start with a coffee and a croissant.|I'd starting by optimise of the pages."
          ]
        }
      },
      {
        id: "en-pro-5", lvl: "B2", icon: "📈", title: "Présenter des résultats",
        desc: "Commenter un graphique, une tendance, une prévision.",
        vocab: [
          "to increase|augmenter", "to decline|baisser / décliner", "steadily|régulièrement / de façon constante",
          "significant|significatif / important", "year-on-year|en glissement annuel", "forecast|prévision",
          "stakeholder|partie prenante", "to peak|atteindre un pic", "slight|léger", "figures|chiffres"
        ],
        phrases: [
          "As you can see on this slide, sales rose sharply in Q3.|Comme vous le voyez sur cette slide, les ventes ont fortement augmenté au T3.",
          "Revenue increased by 12% year-on-year.|Le chiffre d'affaires a augmenté de 12 % sur un an.",
          "Engagement peaked in December and then declined slightly.|L'engagement a atteint un pic en décembre puis a légèrement baissé.",
          "According to our forecast, growth will remain steady.|Selon nos prévisions, la croissance restera stable.",
          "Let me walk you through the key figures.|Laissez-moi vous présenter les chiffres clés."
        ],
        grammar: {
          title: "Décrire une tendance (by / to / of)",
          tip: "<b>increase BY 10%</b> = de 10 % (l'écart). <b>increase TO 500</b> = jusqu'à 500 (la valeur finale). <b>an increase OF 10%</b> = une hausse de 10 % (nom).",
          items: [
            ["Sales went up ___ 15%, reaching 2 million.", "by", "of", "at", "L'écart (+15 %) → by."],
            ["The bounce rate fell ___ 35% in June.", "to", "of", "on", "Valeur finale atteinte → to."],
            ["There was a sharp increase ___ 20% in leads.", "of", "by", "to", "Nom « an increase » + of."]
          ]
        },
        dialogue: {
          title: "Bilan trimestriel devant le comité",
          lines: [
            "A|Could you summarise the results for this quarter?|Pourriez-vous résumer les résultats du trimestre ?",
            "B|Sure. Revenue grew by 8% year-on-year, mainly thanks to our email campaigns.|Bien sûr. Le CA a progressé de 8 % sur un an, surtout grâce à nos campagnes e-mailing.|Sure. The quarter is a quarter of the year.|Revenue grew of 8% to year by year.",
            "A|And what about social media?|Et concernant les réseaux sociaux ?",
            "B|Engagement peaked in October but has declined slightly since then.|L'engagement a culminé en octobre mais a légèrement baissé depuis.|Social media is about media that is social.|Engagement is peak in October since.",
            "A|What's your forecast for next quarter?|Quelle est votre prévision pour le prochain trimestre ?",
            "B|We expect steady growth, provided we keep the same budget.|Nous prévoyons une croissance régulière, à condition de garder le même budget.|We expect the weather to be steady.|We will forecast the next quarter tomorrow maybe."
          ]
        }
      },
      {
        id: "en-pro-6", lvl: "C1", icon: "🤝", title: "Négociation & entretien d'embauche",
        desc: "Défendre une proposition, négocier, se vendre en entretien.",
        vocab: [
          "leverage|levier / tirer parti de", "trade-off|compromis / arbitrage", "to push back|s'opposer / contester",
          "value proposition|proposition de valeur", "to meet halfway|couper la poire en deux",
          "strength|point fort", "to lead (led)|diriger / piloter", "to outperform|surpasser",
          "bottom line|résultat net / l'essentiel", "track record|parcours / historique de résultats"
        ],
        phrases: [
          "I led a campaign that increased sign-ups by 30%.|J'ai piloté une campagne qui a augmenté les inscriptions de 30 %.",
          "My main strength is turning data into actionable insights.|Mon principal atout est de transformer la donnée en actions concrètes.",
          "Could we meet halfway on the price?|Pourrait-on trouver un terrain d'entente sur le prix ?",
          "That's a fair point, but let me push back a little.|C'est un argument valable, mais permettez-moi de nuancer.",
          "What's the bottom line for your team?|Qu'est-ce qui compte avant tout pour votre équipe ?"
        ],
        grammar: {
          title: "Conditionnels pour négocier",
          tip: "Négocier = conditionner : <b>If you increased the volume, we would lower the price.</b> / <b>Provided that…</b> / <b>As long as…</b> / <b>Unless…</b>",
          items: [
            ["If you ___ a two-year contract, we would offer a 10% discount.", "signed", "sign", "will sign", "2e conditionnel : if + prétérit, would + verbe."],
            ["We can accept, ___ you deliver by June.", "provided that", "unless", "despite", "« provided that » = à condition que."],
            ["___ we get a better offer, we'll stay with our current supplier.", "Unless", "Provided", "If not that", "« Unless » = à moins que / sauf si."]
          ]
        },
        dialogue: {
          title: "Entretien pour un poste de Digital Marketing Manager",
          lines: [
            "A|Tell me about a project you're proud of.|Parlez-moi d'un projet dont vous êtes fière.",
            "B|I led a social campaign that grew our community by 40% in six months, on a limited budget.|J'ai piloté une campagne social media qui a fait croître notre communauté de 40 % en six mois, avec un budget limité.|I am proud of my project because it is mine.|I leaded a campaign of social which is grow.",
            "A|Impressive. What would you say is your main weakness?|Impressionnant. Quel serait votre principal point faible ?",
            "B|I tend to take on too much, so I've learnt to prioritise and delegate.|J'ai tendance à trop en prendre, donc j'ai appris à prioriser et à déléguer.|I have no weakness, I am perfect.|My weakness is weak sometimes.",
            "A|And what are your salary expectations?|Et quelles sont vos prétentions salariales ?",
            "B|Based on my track record and the market, I'd expect around 42k, but I'm open to discussion.|Vu mon parcours et le marché, j'attendrais environ 42k, mais je suis ouverte à la discussion.|I expect a salary every month.|Give me the money and the bottom line."
          ]
        }
      }
    ],

    /* =============================== DÉBROUILLE =============================== */
    life: [
      {
        id: "en-life-1", lvl: "A1", icon: "✈️", title: "Arrivée & transports",
        desc: "Aéroport, métro, billets : se déplacer sans stress.",
        vocab: [
          "ticket|billet / ticket", "return ticket / round-trip ticket|aller-retour", "platform / track|quai / voie",
          "underground / subway|métro", "bus stop|arrêt de bus", "luggage|bagages", "delay|retard",
          "on the left|à gauche", "straight on / straight ahead|tout droit", "timetable / schedule|horaires"
        ],
        phrases: [
          "Where is the nearest underground station?|Où est la station de métro la plus proche ?",
          "A return ticket to Oxford, please.|Un aller-retour pour Oxford, s'il vous plaît.",
          "Which platform does the train leave from?|De quel quai part le train ?",
          "Excuse me, does this bus go to the city centre?|Excusez-moi, ce bus va-t-il au centre-ville ?",
          "My flight has been delayed.|Mon vol a été retardé."
        ],
        grammar: {
          title: "Poser une question",
          tip: "Inversion avec un auxiliaire : <b>Is</b> this the right bus? / <b>Does</b> this train stop here? / <b>Where is</b>…? / <b>How much is</b>…?",
          items: [
            ["___ this train stop at Cambridge?", "Does", "Is", "Do", "Verbe d'action (stop) + sujet singulier → Does."],
            ["How much ___ a ticket to Brighton?", "is", "does", "are", "How much is… ? = combien coûte… ?"],
            ["Where ___ the toilets, please?", "are", "is", "do", "toilets est pluriel → are."]
          ]
        },
        dialogue: {
          title: "Au guichet de la gare",
          lines: [
            "A|Hello, how can I help you?|Bonjour, que puis-je faire pour vous ?",
            "B|Hi, a return ticket to Brighton, please.|Bonjour, un aller-retour pour Brighton, s'il vous plaît.|Hi, I am a ticket to Brighton.|Hello, I help you very well.",
            "A|That's 25 pounds. Are you coming back today?|Ça fait 25 livres. Vous revenez aujourd'hui ?",
            "B|Yes, this evening. Which platform is it?|Oui, ce soir. C'est quel quai ?|Yes, I am coming back yesterday.|No, I am 25 pounds.",
            "A|Platform 4. The next train leaves in ten minutes.|Quai 4. Le prochain train part dans dix minutes.",
            "B|Great, thanks a lot!|Super, merci beaucoup !|Great, you leave in ten minutes.|Thanks, I am a platform."
          ]
        }
      },
      {
        id: "en-life-2", lvl: "A1", icon: "🍔", title: "Restaurant & courses",
        desc: "Commander, payer, gérer une allergie, faire ses courses.",
        vocab: [
          "the bill / the check|l'addition", "menu|carte / menu", "tip|pourboire", "still water|eau plate",
          "sparkling water|eau gazeuse", "vegetarian|végétarien", "allergic to|allergique à",
          "starter / appetizer|entrée", "takeaway / takeout|à emporter", "receipt|ticket de caisse / reçu"
        ],
        phrases: [
          "Can I have the bill, please?|Je peux avoir l'addition, s'il vous plaît ?",
          "I'd like a table for two, please.|Je voudrais une table pour deux, s'il vous plaît.",
          "I'm allergic to nuts.|Je suis allergique aux fruits à coque.",
          "Is service included?|Le service est-il compris ?",
          "Could I pay by card?|Est-ce que je peux payer par carte ?"
        ],
        grammar: {
          title: "Commander poliment : I'd like / Can I have",
          tip: "<b>I'd like</b> (= I would like) + nom / to + verbe. <b>Can I have…?</b> / <b>Could I get…?</b> sont naturels. « I want » sonne brusque.",
          items: [
            ["I'd ___ the fish, please.", "like", "liking", "likes", "I'd like = je voudrais."],
            ["___ I have some still water?", "Can", "Do", "Am", "Can I have… ? = Puis-je avoir… ?"],
            ["We'd like ___ now, please.", "to order", "order", "ordering", "would like + to + verbe."]
          ]
        },
        dialogue: {
          title: "Dîner dans un pub",
          lines: [
            "A|Are you ready to order?|Vous êtes prête à commander ?",
            "B|Yes, I'd like the vegetarian burger, please.|Oui, je voudrais le burger végétarien, s'il vous plaît.|Yes, I'd like to be ready.|Yes, I am order a burger.",
            "A|Any drinks?|Quelque chose à boire ?",
            "B|Just some sparkling water, please. Oh, and I'm allergic to nuts.|Juste de l'eau gazeuse. Ah, et je suis allergique aux fruits à coque.|Yes, drinks are very any.|I drink nuts with water.",
            "A|No problem, I'll tell the chef.|Pas de problème, je préviens le chef.",
            "B|Thank you. Can I pay by card at the end?|Merci. Je pourrai payer par carte à la fin ?|Thank you, the chef is allergic.|Card the end please you."
          ]
        }
      },
      {
        id: "en-life-3", lvl: "A2", icon: "🏠", title: "Logement & banque",
        desc: "Louer un appart, ouvrir un compte, gérer les factures.",
        vocab: [
          "rent|loyer / louer", "deposit|caution / dépôt de garantie", "landlord|propriétaire (bailleur)",
          "flatmate / roommate|colocataire", "tenancy agreement / lease|bail", "bills / utilities|factures (eau, gaz, électricité)",
          "flat / apartment|appartement", "bank account|compte bancaire", "furnished|meublé", "neighbourhood / neighborhood|quartier"
        ],
        phrases: [
          "Are bills included in the rent?|Les charges sont-elles comprises dans le loyer ?",
          "How much is the deposit?|Combien est la caution ?",
          "I'd like to open a bank account.|Je voudrais ouvrir un compte bancaire.",
          "Is the flat furnished?|L'appartement est-il meublé ?",
          "When can I move in?|Quand est-ce que je peux emménager ?"
        ],
        grammar: {
          title: "Countable / uncountable : much, many, a lot of",
          tip: "<b>many</b> + pluriel dénombrable (many rooms), <b>much</b> + indénombrable (much money), <b>a lot of</b> avec les deux. Questions : How many / How much.",
          items: [
            ["How ___ bedrooms are there?", "many", "much", "lot", "bedrooms est dénombrable → many."],
            ["I don't have ___ furniture.", "much", "many", "a", "furniture est indénombrable en anglais → much."],
            ["There are ___ shops in the neighbourhood.", "a lot of", "much", "a lot", "« a lot of » + nom."]
          ]
        },
        dialogue: {
          title: "Visite d'un appartement",
          lines: [
            "A|So this is the living room. The flat is fully furnished.|Voici le salon. L'appartement est entièrement meublé.",
            "B|It's lovely! How much is the rent?|Il est super ! Combien est le loyer ?|It's lovely, how many is the rent?|I'm furnished, thank you.",
            "A|It's 950 pounds a month, bills not included.|950 livres par mois, charges non comprises.",
            "B|I see. And how much is the deposit?|D'accord. Et combien est la caution ?|I see the bills on the table.|And how many deposit you want me?",
            "A|One month's rent. You can move in on the first of March.|Un mois de loyer. Vous pouvez emménager le 1er mars.",
            "B|Perfect. Can I sign the tenancy agreement next week?|Parfait. Je peux signer le bail la semaine prochaine ?|Perfect, I move the rent in March.|I sign you the first of March."
          ]
        }
      },
      {
        id: "en-life-4", lvl: "A2", icon: "💊", title: "Santé & urgences",
        desc: "Pharmacie, médecin, urgences : savoir se faire comprendre.",
        vocab: [
          "chemist's / pharmacy|pharmacie", "prescription|ordonnance", "painkiller|antidouleur",
          "appointment|rendez-vous", "headache|mal de tête", "sore throat|mal de gorge", "fever / temperature|fièvre",
          "emergency|urgence", "insurance|assurance", "to feel sick|avoir la nausée / se sentir mal"
        ],
        phrases: [
          "I'd like to make an appointment with a doctor.|Je voudrais prendre rendez-vous chez un médecin.",
          "I've had a headache since yesterday.|J'ai mal à la tête depuis hier.",
          "Do I need a prescription for this?|Ai-je besoin d'une ordonnance pour ça ?",
          "Call an ambulance, it's an emergency!|Appelez une ambulance, c'est une urgence !",
          "I don't feel very well.|Je ne me sens pas très bien."
        ],
        grammar: {
          title: "Décrire un symptôme",
          tip: "<b>I have / I've got</b> a headache. <b>My … hurts</b> (My back hurts). <b>I've had … since/for …</b> pour la durée (since = depuis un moment précis, for = pendant une durée).",
          items: [
            ["I've had a fever ___ two days.", "for", "since", "during", "Durée (two days) → for."],
            ["My stomach ___.", "hurts", "hurt", "is hurt", "Sujet singulier → hurts."],
            ["I've been coughing ___ Monday.", "since", "for", "from", "Point de départ (Monday) → since."]
          ]
        },
        dialogue: {
          title: "À la pharmacie",
          lines: [
            "A|Hello, what can I do for you?|Bonjour, que puis-je pour vous ?",
            "B|Hi, I've had a sore throat and a slight fever since yesterday.|Bonjour, j'ai mal à la gorge et un peu de fièvre depuis hier.|Hi, I am a sore throat since yesterday.|I do for you a fever.",
            "A|Are you taking any other medication?|Prenez-vous d'autres médicaments ?",
            "B|No, nothing. Do I need a prescription for antibiotics?|Non, rien. Ai-je besoin d'une ordonnance pour des antibiotiques ?|No, I am taking the bus.|Yes, I take every medication.",
            "A|Yes, you do. But I can give you some lozenges and painkillers.|Oui. Mais je peux vous donner des pastilles et des antidouleurs.",
            "B|That would be great, thank you.|Ce serait super, merci.|That is great, I give you.|Thank you, I am a painkiller."
          ]
        }
      },
      {
        id: "en-life-5", lvl: "B1", icon: "🍻", title: "Small talk & vie sociale",
        desc: "Se faire des amis, papoter, comprendre les expressions du quotidien.",
        vocab: [
          "How's it going?|Comment ça va ?", "to catch up|se donner des nouvelles", "mate|pote (UK)",
          "Fancy a drink?|Ça te dit d'aller boire un verre ?", "Cheers!|Santé ! / Merci (UK)", "to hang out|traîner / passer du temps",
          "awesome|génial", "no worries|pas de souci", "to be up for something|être partant(e) pour",
          "What do you do?|Qu'est-ce que tu fais dans la vie ?"
        ],
        phrases: [
          "What do you do for a living?|Qu'est-ce que tu fais dans la vie ?",
          "We should catch up sometime.|On devrait se voir pour prendre des nouvelles.",
          "Are you up for a drink after work?|Tu es partant(e) pour un verre après le boulot ?",
          "I've been here for about three months.|Je suis là depuis environ trois mois.",
          "No worries, see you later!|Pas de souci, à plus tard !"
        ],
        grammar: {
          title: "Les question tags",
          tip: "Pour relancer une conversation : <b>It's cold, isn't it?</b> / <b>You're French, aren't you?</b> / <b>You live here, don't you?</b> Phrase positive → tag négatif, et inversement.",
          items: [
            ["It's a lovely day, ___?", "isn't it", "is it", "doesn't it", "Phrase positive avec « is » → isn't it."],
            ["You work in marketing, ___?", "don't you", "aren't you", "do you", "Verbe « work » au présent → don't you."],
            ["She isn't coming tonight, ___?", "is she", "isn't she", "does she", "Phrase négative → tag positif."]
          ]
        },
        dialogue: {
          title: "Soirée entre collègues",
          lines: [
            "A|Hey! You're the new intern, aren't you?|Salut ! Tu es la nouvelle stagiaire, non ?",
            "B|Yes, I am! I started last week. I'm in the marketing team.|Oui ! J'ai commencé la semaine dernière. Je suis dans l'équipe marketing.|Yes, I'm the new intern, aren't I you?|No, I am a week.",
            "A|Nice! How are you finding London so far?|Cool ! Tu trouves comment Londres pour l'instant ?",
            "B|I love it, although the weather takes some getting used to!|J'adore, même si la météo demande un temps d'adaptation !|I find London on the map.|I am finding my keys so far.",
            "A|Ha, tell me about it! Fancy a drink after work on Friday?|Ha, à qui le dis-tu ! Un verre vendredi après le boulot ?",
            "B|Sounds great, I'm up for it!|Avec plaisir, je suis partante !|Yes, I fancy the weather.|I drink after Friday the work."
          ]
        }
      },
      {
        id: "en-life-6", lvl: "B2", icon: "🛠️", title: "Régler un problème & expressions",
        desc: "Réclamer, se faire rembourser, comprendre les idiomes.",
        vocab: [
          "to complain|se plaindre / faire une réclamation", "refund|remboursement", "faulty|défectueux",
          "to sort out|régler / arranger", "piece of cake|du gâteau (très facile)", "under the weather|patraque",
          "to break the ice|briser la glace", "to call it a day|s'arrêter là pour aujourd'hui",
          "a rip-off|une arnaque (trop cher)", "to get the hang of it|prendre le coup de main"
        ],
        phrases: [
          "I'm afraid there's been a mistake with my order.|Je crains qu'il y ait eu une erreur dans ma commande.",
          "I'd like a refund, please. The item is faulty.|Je voudrais un remboursement. L'article est défectueux.",
          "Could you sort it out as soon as possible?|Pourriez-vous régler ça au plus vite ?",
          "I'm feeling a bit under the weather today.|Je suis un peu patraque aujourd'hui.",
          "Don't worry, you'll get the hang of it.|Ne t'inquiète pas, tu vas prendre le coup de main."
        ],
        grammar: {
          title: "Se plaindre poliment mais fermement",
          tip: "Adoucir : <b>I'm afraid…</b>, <b>I was wondering if…</b>, <b>It seems that…</b>. Insister : <b>I would appreciate it if you could…</b>",
          items: [
            ["I was wondering if you ___ exchange this jacket.", "could", "can to", "would to", "I was wondering if you could… = formule très polie."],
            ["I would appreciate it if you ___ me a refund.", "gave", "give", "will give", "I'd appreciate it if + prétérit."],
            ["I'm afraid the parcel ___ yet.", "hasn't arrived", "didn't arrived", "isn't arrive", "« yet » + present perfect négatif."]
          ]
        },
        dialogue: {
          title: "Réclamation au service client",
          lines: [
            "A|Customer service, how can I help?|Service client, que puis-je faire pour vous ?",
            "B|Hi, I'm afraid the headphones I ordered are faulty: the left side doesn't work.|Bonjour, je crains que le casque commandé soit défectueux : le côté gauche ne marche pas.|Hi, I'm afraid of headphones.|Hello, the left side is a piece of cake.",
            "A|I'm sorry to hear that. Would you like a replacement or a refund?|Désolé de l'apprendre. Vous voulez un remplacement ou un remboursement ?",
            "B|I'd rather have a refund, if that's possible.|Je préférerais un remboursement, si c'est possible.|I'd rather to having a refund maybe.|I like a replacement of refund.",
            "A|Of course. I'll send you a prepaid return label by email.|Bien sûr. Je vous envoie une étiquette de retour prépayée par e-mail.",
            "B|Brilliant, thanks for sorting it out so quickly.|Parfait, merci d'avoir réglé ça si vite.|Brilliant, thanks for sorting out me quickly so.|Thanks, I call it a rip-off day."
          ]
        }
      }
    ]
  }
};
