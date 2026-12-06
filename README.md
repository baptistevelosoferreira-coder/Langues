# 🌋 Lingua Lava — ton coach de langues

Une petite appli pour progresser en **portugais européen 🇵🇹** et en **anglais 🇬🇧**, avec quatre parcours :

- 🌱 **Les bases** : saluer, compter, la famille, les verbes essentiels, la routine, raconter au passé (on part de zéro) ;
- 🏡 **Quotidien** : courses, maison et colocation, météo et sorties, téléphone, rendez-vous et opinions ;
- 💼 **Pro marketing** : campagnes, KPI, funnel, SEO/SEA, e-mails, réunions, présentation de résultats, négociation et entretien d'embauche (adapté à un master marketing opérationnel & digital) ;
- 🧭 **Débrouille** : transports, restaurant, logement et banque, santé, vie sociale, réclamations et expressions du quotidien.

## ▶️ Lancer l'appli

Aucune installation : c'est du HTML/CSS/JavaScript pur.

1. Sur GitHub : bouton **Code → Download ZIP** (ou `git clone`), puis dézippe.
2. Ouvre le dossier et **double-clique sur `index.html`**.
3. Utilise **Chrome ou Edge** pour avoir la voix et le micro (reconnaissance vocale).

Tes progrès sont enregistrés dans le navigateur. Pense à faire **Réglages → Exporter mes progrès** de temps en temps (et Importer sur un autre ordinateur).

## 👥 Profils

Chaque personne a sa propre progression (niveau, leçons, révisions, série, badges, clé API), même sur le même ordinateur. Change de profil avec ton prénom en haut à droite, ou donne à chacun son lien personnel : ajoute `?profil=Prénom` à l'adresse de l'appli (par exemple `index.html?profil=Etienne`). Le profil est créé à la première visite, puis rouvert à chaque fois.

## 🎯 Évaluation du niveau

Un **test adaptatif** inspiré de Linguaskill et du Duolingo English Test :

- 3 questions d'auto-évaluation qui fixent le point de départ ;
- un modèle de réponse à l'item (IRT 3PL) : chaque question est choisie pour être la plus informative possible selon ton niveau estimé, en alternant grammaire, vocabulaire, lecture et écoute ;
- le test s'arrête quand la mesure est précise (14 à 26 questions), avec un bouton « Je ne sais pas » pour éviter les réponses au hasard ;
- tu obtiens ton niveau **CECRL avec sous-niveau** (ex. B1.2), un **score sur 100**, un **intervalle de confiance** et un profil par compétence ;
- un **bilan** plus court est proposé toutes les 2 semaines pour mesurer tes progrès.

## 📈 Suivi des compétences

- 6 compétences suivies en continu (vocabulaire, grammaire, compréhension écrite et orale, expression écrite et orale), mises à jour après **chaque réponse** ;
- **checkpoints** toutes les 2 unités (validés à 75 %, et tu peux sauter les unités sous ton niveau) ;
- **révisions espacées** (méthode Leitner, comme Anki) ;
- graphiques : radar des compétences, évolution du niveau, XP sur 14 jours, calendrier de régularité, auto-évaluation « je sais faire », badges.

## 🎮 Côté ludique

Série de jours 🔥, objectif quotidien, XP et combos, badges, dialogues interactifs, phrases à construire, dictées, associations de paires, exercices à l'oral avec le micro, confettis 🎉, et un fond animé en lampe à lave (désactivable dans Réglages).

## 💬 Conversation avec l'IA

Discute librement avec une IA (Claude) qui joue un rôle : café, voisin, médecin, entretien d'embauche, client, négociation, débat… Trois niveaux : débutant, intermédiaire, avancé. Chaque message que tu écris (ou dictes 🎤) est analysé : note sur 100, version corrigée, erreurs expliquées en français. Ensuite l'IA te répond en restant dans son rôle, avec la traduction, des idées de réponse et le vocabulaire nouveau.

Il faut une **clé API Claude** (console.anthropic.com → API Keys, avec un petit crédit) à coller dans **Réglages → IA de conversation**. Compte environ 1 à 2 centimes par message avec Claude Opus 5.5, ou 0,1 centime avec Claude Haiku 5.5. La clé reste uniquement dans ton navigateur et n'est jamais incluse dans l'export des progrès.

## 🌍 Culture & actu

Pour chaque pays : les **dernières actualités** en VO (RTP, Observador, Público / BBC, The Guardian, NPR), chargées en direct quand tu es connectée, avec écoute des titres et +3 XP par article lu. Tu y trouveras aussi une frise des grandes dates, des anecdotes, les codes culturels au travail et sur place, et un quiz.

## 🗂️ Fichiers

| Fichier | Contenu |
|---|---|
| `index.html` | la page |
| `css/style.css` | le design (thème clair/sombre automatique) |
| `js/data-pt.js`, `js/data-en.js` | les leçons Pro et Débrouille, et le test de niveau |
| `js/data-pt-bases.js`, `js/data-en-bases.js` | les leçons Bases et Quotidien |
| `js/culture.js` | histoire, anecdotes, codes culturels, quiz, sources d'actu |
| `js/engine.js` | test adaptatif, répétition espacée, correction, voix |
| `js/app.js` | l'interface |
