/* Contenu PORTUGAIS EUROPÉEN 🇵🇹 — mêmes conventions que data-en.js
   Quand le mot diffère : "portugais / brésilien" (🇵🇹 / 🇧🇷). Le portugais européen est affiché en premier.
*/
window.LANG_DATA = window.LANG_DATA || {};
window.LANG_DATA.pt = {
  code: "pt",
  name: "Portugais",
  native: "Português",
  flag: "🇵🇹",
  variants: { PT: { label: "Portugal 🇵🇹", tts: "pt-PT" }, BR: { label: "Brésil 🇧🇷", tts: "pt-BR" } },
  defaultVariant: "PT",

  placement: [
    // ---------- A1
    ["A1", "grammar", "Eu ___ francesa.", ["sou", "estou", "é", "está"]],
    ["A1", "vocab", "« Obrigado / Obrigada » signifie :", ["merci", "s'il vous plaît", "bonjour", "pardon"]],
    ["A1", "grammar", "Nós ___ em Paris.", ["moramos", "mora", "moro", "moram"]],
    ["A1", "listening", "Quel âge a Ana ?", ["25 ans", "20 ans", "35 ans", "15 ans"], { au: "Chamo-me Ana e tenho vinte e cinco anos." }],
    ["A1", "vocab", "« Segunda-feira », c'est :", ["lundi", "mardi", "samedi", "dimanche"]],
    ["A1", "reading", "Qu'est-ce que Pedro aime ?", ["La plage", "La montagne", "Le football", "Le cinéma"], { tx: "Olá! Sou o Pedro. Moro no Porto com o meu irmão. Gosto muito de praia." }],
    ["A1", "listening", "Le bus part à :", ["9h30", "9h00", "19h30", "10h30"], { au: "O autocarro sai às nove e meia." }],
    // ---------- A2
    ["A2", "grammar", "Ontem eu ___ ao mercado.", ["fui", "vou", "ia", "vai"]],
    ["A2", "grammar", "Ela ___ cansada hoje.", ["está", "é", "tem", "são"]],
    ["A2", "vocab", "Au restaurant, pour demander l'addition :", ["A conta, se faz favor.", "A nota, se faz favor.", "O preço, se faz favor.", "A carta, se faz favor."]],
    ["A2", "grammar", "Este apartamento é ___ caro do que o outro.", ["mais", "muito", "tão", "mas"]],
    ["A2", "listening", "La personne cherche :", ["une pharmacie", "une gare", "un hôpital", "une banque"], { au: "Com licença, onde fica a farmácia mais próxima?" }],
    ["A2", "reading", "Quand a lieu la réunion maintenant ?", ["Lundi à 10h", "Vendredi à 10h", "Lundi à 12h", "Elle est annulée sans nouvelle date"], { tx: "Caros colegas, a reunião de sexta-feira foi cancelada. Vamos reunir-nos na segunda-feira às dez horas." }],
    ["A2", "vocab", "« Arrendar um apartamento » :", ["louer un appartement", "acheter un appartement", "nettoyer un appartement", "chercher un appartement"]],
    // ---------- B1
    ["B1", "grammar", "Quando era criança, ___ as férias no Algarve.", ["passava", "passei", "passo", "passarei"]],
    ["B1", "grammar", "Espero que ___ bem. (tu)", ["estejas", "estás", "estar", "estarás"]],
    ["B1", "vocab", "« Prazo » signifie :", ["délai / échéance", "prix", "plaisir", "place"]],
    ["B1", "grammar", "A campanha ___ pela equipa de marketing no mês passado.", ["foi criada", "criou", "tem criado", "está a criar"]],
    ["B1", "listening", "La personne…", ["ne pourra pas venir à la réunion", "sera en retard à la réunion", "organise la réunion", "a oublié la réunion"], { au: "Infelizmente não vou conseguir ir à reunião, surgiu um imprevisto." }],
    ["B1", "reading", "Qu'est-ce qui n'a PAS progressé ?", ["Les ventes", "Le trafic du site", "La campagne", "Le budget"], { tx: "A nova campanha aumentou o tráfego do site em 40%, mas as vendas mantiveram-se estáveis." }],
    ["B1", "vocab", "« Fico a aguardar o seu contacto » (fin d'e-mail) :", ["j'attends votre retour", "je reste à l'agence", "je suis de garde", "je suis d'accord"]],
    // ---------- B2
    ["B2", "grammar", "Se eu ___ do problema antes, teria resolvido a situação.", ["tivesse sabido", "saberei", "sabia", "tenho sabido"]],
    ["B2", "grammar", "Quando ___ os resultados, avisa-me. (tu)", ["tiveres", "ter", "tens", "tivesses"]],
    ["B2", "vocab", "« Taxa de rejeição » (web) :", ["taux de rebond", "taux de refus de candidature", "taux d'intérêt", "taux de conversion"]],
    ["B2", "grammar", "É importante que a equipa ___ os prazos.", ["cumpra", "cumpre", "cumprir", "cumpriu"]],
    ["B2", "listening", "Que s'est-il passé ?", ["L'équipe a dépassé ses objectifs malgré un petit budget", "L'équipe a manqué ses objectifs", "Le budget a été augmenté", "Les objectifs ont été revus à la baisse"], { au: "Apesar do orçamento apertado, a equipa conseguiu superar os objetivos do trimestre." }],
    ["B2", "reading", "Selon le texte, la principale difficulté est de :", ["mesurer l'impact réel sur les ventes", "trouver des influenceurs", "augmenter la notoriété", "réduire les coûts"], { tx: "Embora o marketing de influência aumente a notoriedade rapidamente, muitas marcas têm dificuldade em medir o impacto real nas vendas." }],
    ["B2", "vocab", "« Desenrascar-se » signifie :", ["se débrouiller / trouver une solution", "se démêler les cheveux", "se fâcher", "abandonner"]],
    // ---------- C1
    ["C1", "grammar", "Caso o cliente não ___ a proposta, teremos de renegociar.", ["aceite", "aceita", "aceitar", "aceitou"]],
    ["C1", "vocab", "« Pagar o pato » :", ["payer pour les autres / porter le chapeau", "payer le canard", "faire les courses", "payer comptant"]],
    ["C1", "grammar", "Por mais que ___, não conseguimos fechar o contrato.", ["tentássemos", "tentámos", "tentaríamos", "tentar"]],
    ["C1", "vocab", "« Alavancar as vendas » :", ["stimuler / doper les ventes", "freiner les ventes", "solder les ventes", "déclarer les ventes"]],
    ["C1", "listening", "Le locuteur exprime :", ["un regret de ne pas avoir anticipé", "sa satisfaction", "une prévision optimiste", "une demande d'aide"], { au: "Se tivéssemos antecipado a mudança no comportamento do consumidor, não estaríamos agora a correr atrás do prejuízo." }],
    ["C1", "reading", "Quel a été l'effet du repositionnement ?", ["Il a éloigné une partie des clients fidèles", "Il a attiré beaucoup de nouveaux clients", "Il a été critiqué par les designers", "Il a été abandonné"], { tx: "O reposicionamento da marca, embora elogiado pelos designers, afastou boa parte dos clientes fiéis." }],
    ["C1", "grammar", "Ao ___ os dados, percebemos o erro.", ["analisarmos", "analisamos", "analisávamos", "analisaremos"]],
    // ---------- C2
    ["C2", "vocab", "« Estar com a pulga atrás da orelha » :", ["avoir des soupçons / se méfier", "avoir des démangeaisons", "être distrait", "être fatigué"]],
    ["C2", "grammar", "Quem ___ fazer melhor, que o faça.", ["souber", "sabe", "saber", "soubesse"]],
    ["C2", "vocab", "« Ubíquo » signifie :", ["omniprésent", "unique", "ambigu", "rare"]],
    ["C2", "grammar", "Tivesse a equipa seguido o plano, o resultado ___ outro.", ["teria sido", "será", "é", "fosse"]],
    ["C2", "reading", "Le texte suggère que la stratégie :", ["paraissait centrée client mais visait surtout les marges", "était réellement centrée client", "a échoué à cause des clients", "privilégiait le long terme"], { tx: "A estratégia alegadamente centrada no cliente escondia uma obsessão implacável pelas margens de curto prazo." }],
    ["C2", "listening", "Quel était le problème de la présentation ?", ["Elle passait à côté des points clés pour le client", "Elle était trop longue", "Elle était mal présentée", "Elle était trop technique"], { au: "A apresentação era impecável, mas passou ao lado precisamente das questões que mais importavam ao cliente." }],
    ["C2", "vocab", "« Chover no molhado » :", ["enfoncer des portes ouvertes", "pleuvoir à verse", "perdre son temps sous la pluie", "ne pas avoir de chance"]]
  ],

  themes: {
    /* =============================== PRO =============================== */
    pro: [
      {
        id: "pt-pro-1", lvl: "A2", icon: "📣", title: "Les bases du marketing digital",
        desc: "Campanha, público-alvo, redes sociais : l'essentiel.",
        vocab: [
          "campanha|campagne", "público-alvo|cible / audience cible", "marca|marque", "alcance|portée",
          "envolvimento / engajamento|engagement (interactions)", "redes sociais|réseaux sociaux", "orçamento|budget",
          "lançar|lancer", "equipa / equipe|équipe", "notoriedade|notoriété"
        ],
        phrases: [
          "Vamos lançar uma nova campanha na próxima semana.|Nous allons lancer une nouvelle campagne la semaine prochaine.",
          "O nosso público-alvo são jovens profissionais.|Notre cible, ce sont les jeunes actifs.",
          "A publicação teve um ótimo alcance no Instagram.|La publication a eu une très bonne portée sur Instagram.",
          "Qual é o orçamento desta campanha?|Quel est le budget de cette campagne ?",
          "Queremos aumentar a notoriedade da marca.|Nous voulons accroître la notoriété de la marque."
        ],
        grammar: {
          title: "Ser vs estar",
          tip: "<b>Ser</b> = identité, caractéristique durable (<b>A marca é jovem</b>). <b>Estar</b> = état temporaire ou action en cours : au Portugal, <b>estar a + infinitif</b> (<b>A campanha está a correr bem</b>).",
          items: [
            ["A nossa marca ___ conhecida pela qualidade.", "é", "está", "tem", "Caractéristique durable → ser (é)."],
            ["A campanha ___ a correr muito bem.", "está", "é", "fica", "Action en cours (estar a + infinitif) → está a correr."],
            ["Os clientes ___ satisfeitos com o novo produto.", "estão", "são", "é", "État ressenti actuellement → estar (estão)."]
          ]
        },
        dialogue: {
          title: "Point rapide avec ta responsable",
          lines: [
            "A|Olá! Como está a correr a nova campanha?|Salut ! Comment se passe la nouvelle campagne ?",
            "B|Está a correr bem, o alcance está acima do esperado.|Ça se passe bien, la portée est au-dessus de ce qu'on attendait.|Está a correr para o escritório às nove.|Eu sou bem, muito obrigada.",
            "A|Ótimo! Qual é o nosso público-alvo, mesmo?|Super ! C'est quoi déjà notre cible ?",
            "B|Sobretudo estudantes e jovens profissionais.|Surtout des étudiants et des jeunes actifs.|Sobretudo à terça e à sexta.|Sim, é um alvo muito grande.",
            "A|Perfeito. Podes enviar-me os números amanhã?|Parfait. Tu peux m'envoyer les chiffres demain ?",
            "B|Claro, envio-te os números logo de manhã.|Bien sûr, je t'envoie les chiffres dès le matin.|Claro, enviei ontem amanhã.|Não, os números é bom."
          ]
        }
      },
      {
        id: "pt-pro-2", lvl: "B1", icon: "📊", title: "Funil, KPIs & dados",
        desc: "Leads, conversion, ROI, tableaux de bord.",
        vocab: [
          "lead / potencial cliente|prospect (lead)", "funil de vendas|tunnel de vente", "taxa de conversão|taux de conversion",
          "taxa de cliques|taux de clic (CTR)", "retorno do investimento|retour sur investissement (ROI)",
          "painel / dashboard|tableau de bord", "acompanhar|suivre", "fidelização|fidélisation",
          "objetivo / meta|objectif", "desempenho|performance"
        ],
        phrases: [
          "A nossa taxa de conversão subiu dois por cento.|Notre taux de conversion a augmenté de deux pour cent.",
          "Temos de acompanhar este indicador todas as semanas.|Nous devons suivre cet indicateur chaque semaine.",
          "A maioria dos leads desiste nesta etapa do funil.|La plupart des leads abandonnent à cette étape du tunnel.",
          "O painel dá-nos informações muito úteis.|Le tableau de bord nous donne des informations très utiles.",
          "Atingimos o objetivo do mês!|Nous avons atteint l'objectif du mois !"
        ],
        grammar: {
          title: "Pretérito perfeito vs imperfeito",
          tip: "<b>Perfeito</b> = action terminée, ponctuelle (<b>As vendas subiram em maio</b>). <b>Imperfeito</b> = habitude, description passée (<b>Antes, vendíamos menos</b>). Au Portugal : <b>nós falámos</b> (passé) ≠ <b>nós falamos</b> (présent).",
          items: [
            ["No mês passado, nós ___ 500 novos leads.", "gerámos", "gerávamos", "geramos-se", "Action ponctuelle terminée → perfeito (gerámos, avec accent au Portugal)."],
            ["Antigamente, a empresa ___ só em lojas físicas.", "vendia", "vendeu", "vende", "Habitude passée (antigamente) → imperfeito."],
            ["Ontem a taxa de cliques ___ muito.", "desceu", "descia", "desce", "Fait ponctuel daté (ontem) → perfeito."]
          ]
        },
        dialogue: {
          title: "Réunion KPI du lundi",
          lines: [
            "A|Então, como estão os números desta semana?|Alors, comment sont les chiffres cette semaine ?",
            "B|O tráfego está estável, mas a taxa de conversão desceu um pouco.|Le trafic est stable, mais le taux de conversion a un peu baissé.|Os números estão na mesa da cozinha.|O tráfego desceu as escadas.",
            "A|Fazes ideia porquê?|Tu as une idée de la raison ?",
            "B|A maioria dos leads desiste na página de pagamento.|La plupart des leads abandonnent sur la page de paiement.|Sim, porque hoje é segunda-feira.|Não sei, não acompanho o tempo.",
            "A|Percebo. O que sugeres?|Je vois. Qu'est-ce que tu proposes ?",
            "B|Podemos fazer um teste A/B para simplificar essa página.|On peut faire un test A/B pour simplifier cette page.|Podemos correr até à loja.|Eu sugere a página muito simples."
          ]
        }
      },
      {
        id: "pt-pro-3", lvl: "B1", icon: "✉️", title: "E-mails & reuniões",
        desc: "Les formules qui font pro au Portugal : Caro…, Com os melhores cumprimentos.",
        vocab: [
          "reunião|réunion", "ordem de trabalhos / pauta|ordre du jour", "prazo|délai / date limite", "marcar / agendar|planifier",
          "em anexo|en pièce jointe", "ficheiro / arquivo|fichier", "lembrete|rappel",
          "reagendar / remarcar|reporter / reprogrammer", "disponível|disponible", "Com os melhores cumprimentos|Cordialement"
        ],
        phrases: [
          "Cara Ana, espero que esteja bem.|Chère Ana, j'espère que vous allez bien.",
          "Envio em anexo a apresentação.|Je vous envoie ci-joint la présentation.",
          "Podemos marcar uma reunião esta semana?|Pouvons-nous planifier une réunion cette semaine ?",
          "Fico a aguardar o seu contacto.|Dans l'attente de votre retour.",
          "Conforme combinado, envio-lhe o relatório.|Comme convenu, je vous envoie le rapport."
        ],
        grammar: {
          title: "Pronoms après le verbe (ênclise)",
          tip: "Au Portugal, le pronom se place <b>après</b> le verbe avec un trait d'union : <b>Envio-lhe</b> o relatório, <b>Pode enviar-me</b>…? Mais il passe <b>avant</b> après une négation ou certains mots : <b>Não lhe</b> enviei, <b>Já me</b> disseram.",
          items: [
            ["Pode ___ o ficheiro, por favor?", "enviar-me", "me enviar-me", "enviar me", "Phrase affirmative → pronom après le verbe : enviar-me."],
            ["Ainda não ___ o contrato.", "lhe enviei", "enviei-lhe", "enviei lhe", "Après « não » → le pronom passe avant : não lhe enviei."],
            ["Eu ___ de reagendar a nossa reunião.", "gostaria", "gosto-me", "gostaria-me", "gostaria de + infinitif = je voudrais."]
          ]
        },
        dialogue: {
          title: "Organiser une réunion client",
          lines: [
            "A|Bom dia, fala o Marco da agência Brilho. Está disponível na quinta-feira?|Bonjour, c'est Marco de l'agence Brilho. Êtes-vous disponible jeudi ?",
            "B|Infelizmente, na quinta não posso. Podíamos reagendar para sexta de manhã?|Malheureusement, jeudi je ne peux pas. Pourrait-on décaler à vendredi matin ?|Infelizmente eu sou quinta-feira.|Sim, não posso, então quinta é perfeito.",
            "A|Sexta às dez está ótimo. Envio-lhe a ordem de trabalhos.|Vendredi à 10h c'est parfait. Je vous envoie l'ordre du jour.",
            "B|Perfeito, obrigada. Pode também enviar-me o relatório do mês passado?|Parfait, merci. Pouvez-vous aussi m'envoyer le rapport du mois dernier ?|Perfeito, vou anexar-lhe na sexta.|Obrigada, a ordem de trabalhos tem fome.",
            "A|Com certeza. Mais alguma coisa?|Bien sûr. Autre chose ?",
            "B|Não, é tudo. Até sexta, e obrigada!|Non, c'est tout. À vendredi, et merci !|Não, eu fico no passado.|Sim, nada mais coisa."
          ]
        }
      },
      {
        id: "pt-pro-4", lvl: "B2", icon: "🔎", title: "SEO, anúncios & conteúdo",
        desc: "Palavra-chave, tráfego orgânico, landing pages, copy.",
        vocab: [
          "palavra-chave|mot-clé", "tráfego orgânico|trafic organique", "posicionamento|positionnement / classement",
          "anúncios pagos / links patrocinados|référencement payant (SEA)", "página de destino|page d'atterrissage (landing page)",
          "taxa de rejeição|taux de rebond", "apelo à ação / chamada para ação|appel à l'action (CTA)", "redação publicitária|rédaction publicitaire (copy)",
          "otimizar|optimiser", "conteúdo|contenu"
        ],
        phrases: [
          "Estamos na primeira página para esta palavra-chave.|Nous sommes en première page sur ce mot-clé.",
          "A taxa de rejeição da página de destino está demasiado alta.|Le taux de rebond de la landing page est trop élevé.",
          "Devíamos otimizar as meta descrições.|Nous devrions optimiser les méta-descriptions.",
          "Os anúncios pagos dão resultados rápidos, mas são caros.|Les annonces payantes donnent des résultats rapides mais coûtent cher.",
          "O apelo à ação tem de se destacar mais.|L'appel à l'action doit davantage ressortir."
        ],
        grammar: {
          title: "Le subjonctif présent pour recommander",
          tip: "Après <b>é importante que, recomendo que, sugiro que, é preciso que</b> → subjonctif : <b>Sugiro que otimizem o site.</b> (falar → fale, fazer → faça, ter → tenha, ser → seja)",
          items: [
            ["Recomendo que ___ mais conteúdo em vídeo. (vocês)", "produzam", "produzem", "produzir", "recomendo que + subjonctif (produzam)."],
            ["É preciso que o site ___ mais rápido.", "seja", "é", "esteja a ser", "é preciso que + subjonctif de ser → seja."],
            ["Sugiro que ___ o título. (nós)", "mudemos", "mudamos", "mudar", "sugiro que + subjonctif (nós → mudemos)."]
          ]
        },
        dialogue: {
          title: "Audit SEO avec un client",
          lines: [
            "A|O tráfego do nosso site está a cair há meses. O que se passa?|Le trafic de notre site baisse depuis des mois. Que se passe-t-il ?",
            "B|O posicionamento caiu depois da última atualização do Google, sobretudo nas páginas de produto.|Le positionnement a chuté après la dernière mise à jour de Google, surtout sur les pages produits.|O tráfego está a cair por causa da chuva.|O Google atualizou-vos há meses no chão.",
            "A|Então devemos investir mais em anúncios pagos?|Alors on doit investir davantage dans les annonces payantes ?",
            "B|A curto prazo sim, mas recomendo que melhorem primeiro o conteúdo.|À court terme oui, mais je vous recommande d'améliorer d'abord le contenu.|Sim, recomendo que pagam tudo.|Não, os anúncios pagos são grátis.",
            "A|Por onde começaria?|Par où commenceriez-vous ?",
            "B|Começaria por otimizar as páginas de destino para reduzir a taxa de rejeição.|Je commencerais par optimiser les landing pages pour réduire le taux de rebond.|Começaria com um café e um pastel de nata.|Eu começa otimizar de páginas."
          ]
        }
      },
      {
        id: "pt-pro-5", lvl: "B2", icon: "📈", title: "Apresentar resultados",
        desc: "Commenter des chiffres et des tendances en réunion.",
        vocab: [
          "aumentar|augmenter", "diminuir / descer|diminuer / baisser", "crescimento|croissance",
          "em comparação com|par rapport à", "previsão|prévision", "partes interessadas|parties prenantes",
          "atingir o pico|atteindre un pic", "ligeiramente|légèrement", "trimestre|trimestre", "volume de negócios / faturamento|chiffre d'affaires"
        ],
        phrases: [
          "Como podemos ver neste diapositivo, as vendas subiram muito no terceiro trimestre.|Comme on le voit sur cette diapo, les ventes ont beaucoup augmenté au T3.",
          "O volume de negócios cresceu 12% em comparação com o ano passado.|Le CA a progressé de 12 % par rapport à l'an dernier.",
          "O envolvimento atingiu o pico em dezembro e depois desceu ligeiramente.|L'engagement a atteint un pic en décembre puis a légèrement baissé.",
          "Segundo a nossa previsão, o crescimento vai manter-se estável.|Selon nos prévisions, la croissance va rester stable.",
          "Vou apresentar-vos os principais números.|Je vais vous présenter les principaux chiffres."
        ],
        grammar: {
          title: "Le futur proche et le futur simple",
          tip: "À l'oral : <b>ir + infinitif</b> (<b>Vamos crescer</b>). À l'écrit soutenu : futur simple (<b>cresceremos</b>, <b>haverá</b>). Les deux sont corrects.",
          items: [
            ["No próximo trimestre, ___ lançar dois produtos. (nós)", "vamos", "iremos de", "vai", "ir + infinitif : nós vamos lançar."],
            ["Segundo a previsão, as vendas ___ 5%. (registre écrit)", "aumentarão", "aumentaram", "aumentariam", "Futur simple : aumentar + -ão."],
            ["___ uma reunião com as partes interessadas amanhã.", "Haverá", "Haveria", "Houve", "Futur de haver (il y aura) → haverá."]
          ]
        },
        dialogue: {
          title: "Bilan trimestriel devant le comité",
          lines: [
            "A|Pode resumir os resultados do trimestre?|Pouvez-vous résumer les résultats du trimestre ?",
            "B|Claro. O volume de negócios cresceu 8% em comparação com o ano passado, graças ao e-mail marketing.|Bien sûr. Le CA a progressé de 8 % par rapport à l'an dernier, grâce à l'e-mailing.|Claro. O trimestre é um quarto do ano.|O volume crescer de 8% no ano a ano.",
            "A|E as redes sociais?|Et les réseaux sociaux ?",
            "B|O envolvimento atingiu o pico em outubro, mas desceu ligeiramente desde então.|L'engagement a culminé en octobre mais a un peu baissé depuis.|As redes sociais são redes que são sociais.|O envolvimento é pico outubro desde.",
            "A|E qual é a previsão para o próximo trimestre?|Et quelle est la prévision pour le prochain trimestre ?",
            "B|Esperamos um crescimento estável, desde que o orçamento se mantenha.|Nous prévoyons une croissance stable, à condition que le budget soit maintenu.|Esperamos que o tempo esteja estável.|Vamos prever o trimestre amanhã talvez."
          ]
        }
      },
      {
        id: "pt-pro-6", lvl: "C1", icon: "🤝", title: "Negociação & entrevista de emprego",
        desc: "Négocier, convaincre et réussir un entretien.",
        vocab: [
          "alavancar|stimuler / tirer parti de", "contrapartida|contrepartie", "proposta de valor|proposition de valeur",
          "margem de negociação|marge de négociation", "chegar a acordo|trouver un accord",
          "ponto forte|point fort", "liderar|diriger / piloter", "superar|dépasser",
          "expectativa salarial / pretensão salarial|prétentions salariales", "percurso|parcours"
        ],
        phrases: [
          "Liderei uma campanha que aumentou as inscrições em 30%.|J'ai piloté une campagne qui a augmenté les inscriptions de 30 %.",
          "O meu ponto forte é transformar dados em ações concretas.|Mon point fort est de transformer la donnée en actions concrètes.",
          "Podemos chegar a acordo quanto ao preço?|Pouvons-nous trouver un accord sur le prix ?",
          "Compreendo o seu ponto de vista, mas gostaria de fazer uma ressalva.|Je comprends votre point de vue, mais j'aimerais apporter une nuance.",
          "Qual seria a contrapartida?|Quelle serait la contrepartie ?"
        ],
        grammar: {
          title: "Subjonctif imparfait + conditionnel",
          tip: "Hypothèse : <b>Se fechassem um contrato de dois anos, daríamos um desconto.</b> / <b>Desde que…</b> (à condition que) + subjonctif / <b>A não ser que…</b> (à moins que).",
          items: [
            ["Se ___ o volume, baixaríamos o preço. (vocês)", "aumentassem", "aumentam", "aumentarem", "Se + subjonctif imparfait, conditionnel."],
            ["Aceitamos, desde que a entrega ___ em junho.", "seja", "é", "será", "desde que + subjonctif présent."],
            ["Vamos manter o fornecedor, a não ser que ___ uma oferta melhor.", "recebamos", "recebemos", "receber", "a não ser que + subjonctif."]
          ]
        },
        dialogue: {
          title: "Entretien pour un poste de Digital Marketing Manager à Lisbonne",
          lines: [
            "A|Fale-me de um projeto de que se orgulhe.|Parlez-moi d'un projet dont vous êtes fière.",
            "B|Liderei uma campanha nas redes que fez crescer a comunidade 40% em seis meses, com um orçamento limitado.|J'ai piloté une campagne social media qui a fait croître la communauté de 40 % en six mois, avec un budget limité.|Orgulho-me do projeto porque é meu.|Eu liderou uma campanha de rede que cresce.",
            "A|Impressionante. E qual diria que é o seu ponto fraco?|Impressionnant. Et quel serait votre point faible ?",
            "B|Tenho tendência a assumir demasiadas coisas, por isso aprendi a priorizar e a delegar.|J'ai tendance à trop en prendre, alors j'ai appris à prioriser et à déléguer.|Não tenho pontos fracos, sou perfeita.|O meu ponto fraco é fraco às vezes.",
            "A|E qual é a sua expectativa salarial?|Et quelles sont vos prétentions salariales ?",
            "B|Tendo em conta o meu percurso e o mercado, cerca de 30 mil euros brutos por ano, mas estou aberta a negociar.|Vu mon parcours et le marché, environ 30 000 € bruts par an, mais je suis ouverte à la négociation.|Pretendo um salário todos os meses.|Dê-me o dinheiro e pronto."
          ]
        }
      }
    ],

    /* =============================== DÉBROUILLE =============================== */
    life: [
      {
        id: "pt-life-1", lvl: "A1", icon: "🚋", title: "Arrivée & transports",
        desc: "Autocarro, metro, comboio, elétrico : bouger à Lisbonne et Porto.",
        vocab: [
          "bilhete / passagem|billet", "ida e volta|aller-retour", "autocarro / ônibus|bus",
          "metro / metrô|métro", "paragem / ponto de ônibus|arrêt de bus", "comboio / trem|train",
          "elétrico / bonde|tramway", "atrasado|en retard", "à esquerda|à gauche", "sempre em frente|tout droit"
        ],
        phrases: [
          "Onde fica a estação de metro mais próxima?|Où est la station de métro la plus proche ?",
          "Um bilhete de ida e volta para Sintra, se faz favor.|Un aller-retour pour Sintra, s'il vous plaît.",
          "Este autocarro vai para a Baixa?|Ce bus va au centre (la Baixa) ?",
          "O meu voo está atrasado.|Mon vol est retardé.",
          "Quanto custa o bilhete?|Combien coûte le billet ?"
        ],
        grammar: {
          title: "Poser une question simple",
          tip: "L'intonation suffit : <b>Este autocarro vai para a Baixa?</b> Mots interrogatifs : <b>Onde</b> (où), <b>Quanto</b> (combien), <b>Quando</b> (quand), <b>Qual</b> (quel). Très portugais : <b>Onde é que fica…?</b>",
          items: [
            ["___ fica a casa de banho, se faz favor?", "Onde", "Quando", "Quanto", "Où → Onde. (casa de banho = toilettes au Portugal)"],
            ["___ custa um bilhete para Cascais?", "Quanto", "Qual", "Onde", "Combien → Quanto."],
            ["A que horas ___ o comboio?", "parte", "parto", "partem", "Le train (3e pers. sing.) → parte."]
          ]
        },
        dialogue: {
          title: "À la bilheteira de la gare du Rossio",
          lines: [
            "A|Bom dia, diga.|Bonjour, je vous écoute.",
            "B|Bom dia! Um bilhete de ida e volta para Sintra, se faz favor.|Bonjour ! Un aller-retour pour Sintra, s'il vous plaît.|Bom dia, eu sou um bilhete.|Sim, eu digo você muito.",
            "A|São 4,60 euros. Volta hoje?|Ça fait 4,60 €. Vous revenez aujourd'hui ?",
            "B|Sim, ao fim do dia. De que linha parte o comboio?|Oui, en fin de journée. Le train part de quelle voie ?|Sim, eu volto ontem.|Não, eu sou 4,60 euros.",
            "A|Linha 2. O próximo parte daqui a dez minutos.|Voie 2. Le prochain part dans dix minutes.",
            "B|Ótimo, muito obrigada!|Super, merci beaucoup !|Ótimo, você parte daqui a dez minutos.|Obrigada, eu sou a linha."
          ]
        }
      },
      {
        id: "pt-life-2", lvl: "A1", icon: "🍲", title: "Restaurant, café & marché",
        desc: "Commander une bica, payer, gérer une allergie.",
        vocab: [
          "a conta|l'addition", "ementa / cardápio|carte / menu", "empregado de mesa / garçom|serveur",
          "água sem gás|eau plate", "água com gás|eau gazeuse", "uma bica / um cafezinho|un expresso",
          "alérgico a|allergique à", "gorjeta|pourboire", "pequeno-almoço / café da manhã|petit-déjeuner", "sobremesa|dessert"
        ],
        phrases: [
          "A conta, se faz favor.|L'addition, s'il vous plaît.",
          "Queria uma mesa para dois, por favor.|Je voudrais une table pour deux, s'il vous plaît.",
          "Sou alérgica a amendoins.|Je suis allergique aux cacahuètes.",
          "O serviço está incluído?|Le service est compris ?",
          "Posso pagar com cartão?|Je peux payer par carte ?"
        ],
        grammar: {
          title: "Commander : queria / vou querer",
          tip: "Au comptoir on dit <b>Queria…</b> (je voudrais, imparfait de politesse) ou <b>Vou querer…</b> (je vais prendre). <b>Se faz favor</b> = s'il vous plaît, typiquement portugais.",
          items: [
            ["___ uma bica e um pastel de nata, se faz favor.", "Queria", "Quis", "Quero-me", "Imparfait de politesse → Queria."],
            ["Eu ___ querer o peixe grelhado.", "vou", "vai", "fui", "Futur proche : vou querer = je vais prendre."],
            ["Nós ___ pedir agora.", "gostaríamos de", "gostamos", "gostaria", "nós → gostaríamos de + infinitif."]
          ]
        },
        dialogue: {
          title: "Déjeuner dans une tasca",
          lines: [
            "A|Já escolheu?|Vous avez choisi ?",
            "B|Sim, queria o prato vegetariano, se faz favor.|Oui, je voudrais le plat végétarien, s'il vous plaît.|Sim, escolhi ontem o empregado.|Sim, eu sou um prato.",
            "A|E para beber?|Et comme boisson ?",
            "B|Uma água com gás. Ah, e sou alérgica a amendoins.|Une eau gazeuse. Ah, et je suis allergique aux cacahuètes.|Para beber eu sou alérgica.|Eu bebo amendoins com água.",
            "A|Não há problema, vou avisar a cozinha.|Pas de problème, je préviens la cuisine.",
            "B|Obrigada! Posso pagar com cartão no fim?|Merci ! Je pourrai payer par carte à la fin ?|Obrigada, a cozinha é alérgica.|Cartão fim por favor você."
          ]
        }
      },
      {
        id: "pt-life-3", lvl: "A2", icon: "🏠", title: "Logement & banque",
        desc: "Renda, T1, NIF, conta bancária : les démarches au Portugal.",
        vocab: [
          "renda / aluguel|loyer", "caução|caution", "senhorio / proprietário|propriétaire (bailleur)",
          "colega de casa / colega de quarto|colocataire", "contrato de arrendamento|bail",
          "despesas (luz, água, gás)|charges (électricité, eau, gaz)", "um T1|un appartement 1 chambre (T1, T2…)",
          "conta bancária|compte bancaire", "mobilado / mobiliado|meublé", "NIF|numéro fiscal (indispensable au Portugal)"
        ],
        phrases: [
          "As despesas estão incluídas na renda?|Les charges sont comprises dans le loyer ?",
          "Quanto é a caução?|Combien est la caution ?",
          "Gostaria de abrir uma conta bancária.|Je voudrais ouvrir un compte bancaire.",
          "O apartamento é mobilado?|L'appartement est meublé ?",
          "Quando é que me posso mudar?|Quand est-ce que je peux emménager ?"
        ],
        grammar: {
          title: "Les contractions : no, na, do, da, pelo…",
          tip: "<b>em + o = no</b>, <b>em + a = na</b>, <b>de + o = do</b>, <b>de + a = da</b>, <b>por + o = pelo</b>. Ex. : <b>Moro no centro, perto da praia.</b>",
          items: [
            ["O apartamento fica ___ centro.", "no", "em o", "na", "em + o (centro, masc.) = no."],
            ["É perto ___ estação.", "da", "de a", "do", "de + a (estação, fém.) = da."],
            ["Paguei a renda ___ aplicação do banco.", "pela", "por a", "pelo", "por + a (aplicação, fém.) = pela."]
          ]
        },
        dialogue: {
          title: "Visite d'un T1 à Lisbonne",
          lines: [
            "A|Esta é a sala. O apartamento é todo mobilado.|Voici le salon. L'appartement est entièrement meublé.",
            "B|Que giro! Quanto é a renda?|Trop mignon ! Combien est le loyer ?|Que giro, quantos é a renda?|Eu sou mobilada, obrigada.",
            "A|São 900 euros por mês, sem as despesas.|900 € par mois, sans les charges.",
            "B|Está bem. E quanto é a caução?|D'accord. Et combien est la caution ?|Está bem as despesas na mesa.|E quantos caução você me quer?",
            "A|Dois meses de renda. Pode mudar-se no dia um de março.|Deux mois de loyer. Vous pouvez emménager le 1er mars.",
            "B|Perfeito. Posso assinar o contrato na próxima semana?|Parfait. Je peux signer le bail la semaine prochaine ?|Perfeito, eu mudo a renda em março.|Eu assino-lhe no um de março."
          ]
        }
      },
      {
        id: "pt-life-4", lvl: "A2", icon: "💊", title: "Santé & urgences",
        desc: "Farmácia, centro de saúde, SNS 24, 112 : se faire comprendre.",
        vocab: [
          "farmácia|pharmacie", "receita|ordonnance", "medicamento / remédio|médicament",
          "consulta|consultation / rendez-vous médical", "dores de cabeça|mal de tête", "dores de garganta|mal de gorge",
          "febre|fièvre", "urgências / pronto-socorro|urgences (hôpital)", "centro de saúde|centre de santé (médecin généraliste)",
          "Socorro!|Au secours !"
        ],
        phrases: [
          "Gostaria de marcar uma consulta.|Je voudrais prendre rendez-vous chez le médecin.",
          "Tenho dores de cabeça desde ontem.|J'ai mal à la tête depuis hier.",
          "Preciso de receita para este medicamento?|J'ai besoin d'une ordonnance pour ce médicament ?",
          "Chame uma ambulância, é uma emergência!|Appelez une ambulance, c'est une urgence ! (112)",
          "Não me sinto bem.|Je ne me sens pas bien."
        ],
        grammar: {
          title: "Dire où on a mal : doer + pronom",
          tip: "<b>Dói-me a cabeça</b> (j'ai mal à la tête), <b>Doem-me as costas</b> (pluriel). Sensation passagère : <b>Estou com febre / fome / frio</b>. Au Portugal on dit souvent <b>Tenho dores de…</b>",
          items: [
            ["Eu ___ febre desde ontem.", "estou com", "sou com", "fico de", "Sensation passagère → estar com."],
            ["___ a cabeça.", "Dói-me", "Doem-me", "Dor-me", "Un seul élément (a cabeça) → dói-me."],
            ["___ as costas desde segunda-feira.", "Doem-me", "Dói-me", "Doer-me", "Pluriel (as costas) → doem-me."]
          ]
        },
        dialogue: {
          title: "À la farmácia",
          lines: [
            "A|Boa tarde, diga.|Bonjour, je vous écoute.",
            "B|Boa tarde. Tenho dores de garganta e um pouco de febre desde ontem.|Bonjour. J'ai mal à la gorge et un peu de fièvre depuis hier.|Boa tarde, eu sou dores de garganta.|Eu digo-lhe com febre.",
            "A|Está a tomar algum outro medicamento?|Vous prenez un autre médicament ?",
            "B|Não, nenhum. Preciso de receita para um antibiótico?|Non, aucun. J'ai besoin d'une ordonnance pour un antibiotique ?|Não, estou a tomar o autocarro.|Sim, tomo todos os medicamentos.",
            "A|Precisa, sim. Mas posso dar-lhe umas pastilhas e um analgésico.|Oui. Mais je peux vous donner des pastilles et un antidouleur.",
            "B|Seria ótimo, obrigada.|Ce serait super, merci.|É ótimo, eu dou-lhe.|Obrigada, eu sou um analgésico."
          ]
        }
      },
      {
        id: "pt-life-5", lvl: "B1", icon: "🎉", title: "Conversa & vie sociale",
        desc: "Small talk, sorties, expressions de Lisbonne et Porto.",
        vocab: [
          "Tudo bem?|Ça va ?", "fixe / legal|cool", "giro / bonito|mignon, joli",
          "Vamos beber um copo?|On va boire un verre ?", "Saúde!|Santé !", "combinado|c'est convenu / ça marche",
          "uma imperial / um chope|une pression (bière)", "Bora!|Allez, on y va ! (familier)",
          "cá / aqui|ici", "Obrigadinho! / Valeu!|Merci ! (familier)"
        ],
        phrases: [
          "O que é que fazes na vida?|Qu'est-ce que tu fais dans la vie ?",
          "Podíamos sair um dia destes.|On pourrait sortir un de ces jours.",
          "Bora beber um copo depois do trabalho?|On va boire un verre après le boulot ?",
          "Estou cá há uns três meses.|Je suis ici depuis environ trois mois.",
          "Combinado! Até logo!|Ça marche ! À tout à l'heure !"
        ],
        grammar: {
          title: "Estar a + infinitif (le présent en cours au Portugal)",
          tip: "Au Portugal : <b>Estou a trabalhar</b> (je suis en train de travailler). Au Brésil : <b>Estou trabalhando</b>. Avec <b>tu</b> : <b>Estás a gostar?</b>",
          items: [
            ["Neste momento ___ a ler um livro.", "estou", "sou", "tenho", "estar a + infinitif → estou a ler."],
            ["O que é que tu ___ a fazer?", "estás", "está", "és", "tu → estás."],
            ["Eles estão ___ para Lisboa.", "a ir", "indo-se", "de ir", "Au Portugal : estar + a + infinitif → estão a ir."]
          ]
        },
        dialogue: {
          title: "Afterwork avec des collègues",
          lines: [
            "A|Olá! És a nova estagiária, não és?|Salut ! Tu es la nouvelle stagiaire, non ?",
            "B|Sou, sim! Comecei na semana passada, na equipa de marketing.|Oui ! J'ai commencé la semaine dernière, dans l'équipe marketing.|Sim, eu estou a nova, não és tu?|Não, eu sou uma semana.",
            "A|Que fixe! E estás a gostar de Lisboa?|Trop cool ! Et tu aimes Lisbonne ?",
            "B|Estou a adorar! Só as subidas é que custam!|J'adore ! Il n'y a que les montées qui sont dures !|Estou a gostar do mapa.|Eu gosto Lisboa é fixe de.",
            "A|Ha, nem me digas! Bora beber um copo na sexta depois do trabalho?|Ha, ne m'en parle pas ! On va boire un verre vendredi après le boulot ?",
            "B|Bora! Combinado!|Allez ! Ça marche !|Sim, eu bebo a sexta.|Eu copo depois de trabalho sexta."
          ]
        }
      },
      {
        id: "pt-life-6", lvl: "B2", icon: "🛠️", title: "Régler un problème & expressions",
        desc: "Livro de reclamações, remboursements, et l'art de se desenrascar.",
        vocab: [
          "fazer uma reclamação|faire une réclamation", "livro de reclamações|cahier de réclamations (obligatoire partout au Portugal)",
          "reembolso|remboursement", "avariado / com defeito|en panne / défectueux",
          "resolver|régler / résoudre", "fatura / nota fiscal|facture", "desenrascar-se|se débrouiller (LE mot portugais)",
          "ter saudades de|regretter / avoir le manque de", "custar os olhos da cara|coûter les yeux de la tête",
          "apanhar o jeito / pegar o jeito|prendre le coup de main"
        ],
        phrases: [
          "Acho que houve um engano na minha encomenda.|Je crois qu'il y a eu une erreur dans ma commande.",
          "Queria um reembolso, o produto veio avariado.|Je voudrais un remboursement, le produit est arrivé défectueux.",
          "Podem resolver isto o mais depressa possível?|Pouvez-vous régler cela au plus vite ?",
          "Tenho muitas saudades da minha família.|Ma famille me manque beaucoup.",
          "Não te preocupes, vais apanhar o jeito.|Ne t'inquiète pas, tu vas prendre le coup de main."
        ],
        grammar: {
          title: "Adoucir et insister pour réclamer",
          tip: "Adoucir : <b>Acho que…</b>, <b>Parece que…</b>, <b>Será que podiam…?</b> Insister : <b>Agradecia que…</b> + subjonctif imparfait. En dernier recours : <b>Quero o livro de reclamações.</b>",
          items: [
            ["Será que ___ trocar este casaco?", "podiam", "podem-se", "poderem", "Será que + imparfait de politesse (podiam) = formule très polie au Portugal."],
            ["Agradecia que me ___ o dinheiro.", "devolvessem", "devolvem", "devolverão", "agradecia que + subjonctif imparfait."],
            ["Parece que a encomenda ainda não ___.", "chegou", "chegava", "chega-se", "Fait ponctuel (ainda não) → pretérito perfeito."]
          ]
        },
        dialogue: {
          title: "Réclamation à l'apoio ao cliente",
          lines: [
            "A|Apoio ao cliente, boa tarde. Em que posso ajudar?|Service client, bonjour. En quoi puis-je vous aider ?",
            "B|Boa tarde. Os auscultadores que comprei vieram avariados: o lado esquerdo não funciona.|Bonjour. Le casque que j'ai acheté est arrivé en panne : le côté gauche ne marche pas.|Boa tarde, tenho medo dos auscultadores.|O lado esquerdo custa os olhos da cara.",
            "A|Lamento imenso. Prefere a troca ou o reembolso?|Je suis vraiment désolé. Vous préférez un échange ou un remboursement ?",
            "B|Prefiro o reembolso, se for possível.|Je préfère le remboursement, si c'est possible.|Eu prefere de reembolsar talvez.|Gosto troca de reembolso.",
            "A|Com certeza. Vou enviar-lhe uma etiqueta de devolução por e-mail.|Bien sûr. Je vous envoie une étiquette de retour par e-mail.",
            "B|Ótimo, obrigada por resolver isto tão depressa!|Super, merci d'avoir réglé ça si vite !|Ótimo, obrigada por me resolver depressa tão.|Obrigada, isso paga o pato."
          ]
        }
      }
    ]
  }
};
