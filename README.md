# EcoBud 💸

> Application web de gestion de budget pour étudiants : noter ses dépenses en quelques secondes, fixer un budget mensuel et voir en un coup d'œil ce qu'il reste à dépenser.

**Site en ligne : [ecobud-app.vercel.app](https://ecobud-app.vercel.app)**

![Statut](https://img.shields.io/badge/statut-en%20développement-orange)
![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Prisma-4169E1?logo=postgresql&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?logo=pwa&logoColor=white)

---

## Sommaire

- [Présentation](#présentation)
- [Données et confidentialité](#données-et-confidentialité)
- [Le problème de l'oubli](#le-problème-de-loubli)
- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Modèle de données](#modèle-de-données)
- [Sécurité](#sécurité)
- [Mise en ligne](#mise-en-ligne)
- [Structure du projet](#structure-du-projet)
- [Installation](#installation)
- [API](#api)
- [Planning](#planning)
- [Auteur](#auteur)

## Présentation

Un étudiant gère souvent un petit budget (bourse, job, aide des parents) sans outil adapté. Les applications bancaires montrent les opérations, mais pas où part l'argent, et un tableur demande trop de rigueur au quotidien.

**EcoBud** permet de :

- saisir une dépense en quelques secondes ;
- la classer dans une catégorie proposée par le site ;
- suivre son budget du mois et voir ce qu'il reste ;
- être prévenu avant de dépasser son budget.

Le but final : aider l'étudiant à **faire des économies** en tenant son budget.

### Récap de fin de mois

Le 1er de chaque mois, une notification ouvre le récap du mois écoulé :

- le **montant économisé** = budget du mois − dépenses du mois ;
- une section **« Mets-les de côté »** qui suggère de virer cette somme sur un livret d'épargne (boutons « C'est fait » et « Me le rappeler demain ») ;
- les 3 catégories qui ont le plus pesé.

En cas de dépassement, le récap affiche le montant dépassé à la place, sans suggestion d'épargne.

L'application est disponible **en français et en anglais**. Elle est **responsive** : utilisable dans de bonnes conditions sur téléphone, tablette et ordinateur. Elle s'installe aussi sur l'écran d'accueil du téléphone (PWA).

La page d'accueil des visiteurs présente l'appli avec une **vidéo de 30 secondes** en boucle, sans son. Elle existe en 12 versions (3 thèmes, 2 langues, format large ou vertical pour les téléphones) : le visiteur voit celle de son thème et de sa langue, et une seule est téléchargée. Elle ne se charge qu'en arrivant près d'elle, se met en pause hors de l'écran, a un bouton pause, et ne démarre pas seule si le téléphone demande de limiter les animations.

### Aide

Une page **Aide** (`/help`), dans le menu « Plus » et en pied de page pour les visiteurs, explique chaque partie de l'appli : tableau de bord, ajout d'une dépense, historique, budget, récurrences, récap, compte et installation. Chaque partie a sa vignette. En cliquant, on voit une courte vidéo de démonstration, les étapes écrites, puis un bouton « J'y vais » vers la page concernée (ou vers l'inscription pour un visiteur). Un bouton « ? » à côté du titre de chaque page mène directement au bon tutoriel. Les 96 vidéos (8 parties, 3 thèmes, 2 langues, format PC ou téléphone) suivent le thème et la langue de l'utilisateur, et sont enregistrées sur un compte de démonstration fictif. La partie « Ma banque » n'a pas de tutoriel, car elle n'est ouverte qu'au compte du développeur.

**Référencement** : les pages publiques (accueil, inscription, connexion, aide, confidentialité, mentions légales) ont chacune leur titre, dans la langue choisie, et sont listées dans `sitemap.xml`. `robots.txt` demande aux moteurs de recherche de ne pas visiter l'espace connecté. Un lien partagé (messagerie, réseaux sociaux) s'affiche avec une image d'aperçu, un titre et une description.

### Langues

La langue suit celle du navigateur au premier lancement, puis se change à tout moment avec le bouton « English / Français » présent en haut de chaque page (aussi dans « Mon compte »). Un appui bascule toute l'interface : textes, catégories, messages d'erreur, dates et montants (`1 234,56 €` en français, `€1,234.56` en anglais). Le choix est retenu sur l'appareil et, une fois connecté, enregistré sur le compte : il est retrouvé sur tous les appareils et servira aussi pour les notifications.

### Thèmes et mode sombre

Chaque utilisateur choisit le look de l'application parmi trois thèmes. Le contenu et les pages restent identiques, seul l'habillage change :

| Thème | Idée | Salutation |
| --- | --- | --- |
| Ticket de caisse (par défaut) | Chaque mois s'imprime comme un ticket : chiffres façon caisse, surligneur jaune, tampon pour les alertes | Bonjour |
| Le bocal | Le budget est un bocal d'eau qui baisse à chaque dépense, formes douces et arrondies | Salut |
| Pop campus | Couleurs franches, contours noirs épais, ombres décalées et stickers | Hey |

Le choix est proposé à la première connexion, puis modifiable à tout moment dans « Mon compte », avec le mode : automatique (suit le téléphone), clair ou sombre. Il est enregistré sur le compte. Techniquement, la page porte deux attributs (`data-skin` et `data-mode`) et chaque thème redéfinit les mêmes variables CSS : les composants ne changent jamais. Seules les polices du thème choisi sont téléchargées, et elles sont servies par le site lui-même (aucune requête vers Google Fonts).

### Logo et performances

Le logo est une pièce d'où pousse un bourgeon (« bud » en anglais) : l'argent mis de côté qui grandit. Dans l'application, il prend les couleurs du thème choisi ; l'icône sur l'écran d'accueil du téléphone est aux couleurs du thème Bocal.

Pour rester rapide sur un réseau mobile : chaque page n'est téléchargée qu'à sa première ouverture, seules les polices du thème choisi sont chargées, les graphiques et les icônes sont dessinés en SVG sans librairie, et les fichiers du site sont gardés en cache un an par le navigateur (leur nom change à chaque nouvelle version).

### Affichage selon l'appareil

| Largeur d'écran | Appareil | Navigation |
| --- | --- | --- |
| Moins de 900 px | Téléphone, tablette en portrait | Barre en bas avec bouton « + » central et menu « Plus » |
| 900 px et plus | Tablette en paysage, ordinateur | Menu latéral complet |

L'interface est testée à partir de 320 px de large, et toutes les zones cliquables font au moins 44 px. Le zoom à deux doigts est désactivé pour que l'application garde toujours sa taille. À la place, un double appui sur une zone vide agrandit tout le texte à 150 %, un deuxième à 200 % (l'objectif fixé par les règles d'accessibilité WCAG), et un troisième revient à la normale ; la page se réorganise et rien ne dépasse de l'écran, vérifié sur toutes les pages à 320 et 390 px. Les textes sont grands et contrastés, et la fonction Zoom d'accessibilité du téléphone (iPhone et Android) reste disponible pour les personnes qui en ont besoin. Les champs font au moins 16 px pour que Safari ne zoome pas tout seul pendant la saisie.

**Audit d'accessibilité** : axe-core (règles WCAG 2.1 A et AA) sur toutes les pages, dans les 3 thèmes en clair et en sombre, ne signale aucune erreur. Il garde un seul avertissement, voulu : le zoom à deux doigts coupé, remplacé par l'agrandissement du texte jusqu'à 200 % décrit ci-dessus.

> Projet étudiant individuel réalisé dans le cadre d'un cours de développement web.

### Mot de passe oublié : le code de récupération

EcoBud n'envoie aucun e-mail. À l'inscription, l'utilisateur reçoit **une seule fois** un code de récupération (`XXXX-XXXX-XXXX-XXXX`), qu'il peut copier ou télécharger. S'il oublie son mot de passe, ce code lui permet d'en choisir un nouveau ; il reçoit alors un nouveau code, l'ancien ne marchant plus. Garder ce code est sa responsabilité : sans lui, le compte ne peut pas être récupéré.

## Données et confidentialité

EcoBud ne demande **jamais d'identifiants bancaires**, ni IBAN ni numéro de carte.

### Connexion à la banque (open banking)

Une banque peut être reliée depuis **Mon compte**, en **lecture seule**, par l'open banking (directive européenne DSP2) avec [Enable Banking](https://enablebanking.com/docs/). C'est un établissement agréé en Finlande.

1. L'utilisateur choisit sa banque et s'identifie **sur le site ou l'appli de sa banque** : EcoBud ne voit jamais ses identifiants.
2. Il donne son accord pour **180 jours** au plus. La banque le renvoie vers EcoBud, qui lit les opérations **depuis le 1er du mois**.
3. Les opérations arrivent dans **« Opérations à vérifier »** avec une catégorie proposée à partir du libellé (Carrefour → Courses, SNCF → Transport…). L'utilisateur **ajoute** chacune à son historique ou l'**ignore** (virement entre ses comptes, dépense déjà notée).
4. La banque est relue à chaque ouverture du tableau de bord, et toutes les 6 heures par la tâche planifiée (les banques limitent à environ 4 lectures par jour sans l'utilisateur). Quand une lecture en arrière-plan trouve de nouvelles opérations, une notification « X opérations à vérifier » part, jamais entre 22 h et 8 h, et seulement si le rappel du soir est activé ; le rappel du soir devient lui aussi « X opérations à vérifier ». Seules les opérations comptabilisées par la banque sont lues, ce qui peut prendre de quelques heures à 1 à 3 jours ouvrés après un paiement par carte.
5. **Déconnecter ma banque** ferme l'accès chez la banque et efface la connexion et les opérations en attente. Supprimer le compte fait de même.

**Données gardées, le minimum :** pour chaque opération en attente, le montant, la date, le sens, la catégorie proposée et un libellé court (60 caractères au plus, numéros de carte et références coupés). Une fois l'opération traitée, il ne reste qu'une **empreinte HMAC**, pour ne pas la proposer deux fois. **Jamais gardés :** IBAN, nom du titulaire, solde, coordonnées des personnes payées ou payeuses. Les identifiants de connexion Enable Banking sont **chiffrés** dans la base (AES-256-GCM), avec une clé qui n'existe que dans les variables d'environnement.

**Accès limité :** sans contrat avec Enable Banking, leurs conditions autorisent seulement l'usage personnel, sur les comptes reliés par le développeur, gratuitement. La fonctionnalité n'apparaît donc que pour les adresses listées dans `BANK_ALLOWED_EMAILS`. Pour tous les autres comptes, l'appli reste à saisie manuelle. L'ouvrir à tous demanderait un contrat avec Enable Banking, sans changer le code.

### Saisie manuelle

C'est l'utilisateur qui saisit lui-même ses montants, dans des **catégories définies par le site** (courses, loyer, transport, sorties, santé, études, abonnements). Si aucune ne convient, il choisit **« Autre »** et précise la dépense dans un champ de détail obligatoire. Le compte ne stocke que :

- le nom et l'adresse e-mail ;
- le mot de passe, haché avec bcrypt ;
- les montants saisis et les réglages des rappels.

## Le problème de l'oubli

Sans lien avec la banque, les chiffres ne sont justes que si l'utilisateur pense à noter ses dépenses. EcoBud va donc le chercher au bon moment et rend la saisie quasi instantanée :

| Solution | Ce que ça change | Priorité |
| --- | --- | --- |
| Application installable (PWA) | Une icône sur l'écran d'accueil, ouverture en plein écran | MVP |
| Rappel quotidien | Une notification à l'heure choisie (21 h par défaut) : « Tu as dépensé quelque chose aujourd'hui ? » | MVP |
| Ajout express | Depuis la notification : montant et catégorie en 2 touches, date du jour par défaut | MVP |
| Bouton « Rien dépensé aujourd'hui » | Une seule touche pour valider une journée sans dépense | MVP |
| Dépenses récurrentes | Loyer, abonnements et salaire saisis une seule fois, ajoutés automatiquement chaque mois ou chaque année | MVP |
| Rappel avant prélèvement | Pour un abonnement ou un essai gratuit : rappel 1, 3 ou 7 jours avant (3 par défaut), pour résilier à temps et économiser ; activable à tout moment | MVP |
| Série de jours suivis | Un compteur de jours d'affilée remplis | Bonus |
| Récap hebdomadaire par e-mail | Chaque dimanche, le total de la semaine | Bonus |
| Scan de ticket | Le montant est lu sur la photo du ticket (Tesseract.js) | Bonus |

> Installation : sur Android (Chrome, Edge, Samsung Internet), le bouton « Installer » de « Mon compte » suffit, sinon menu ⋮ puis « Installer l'application ». Sur iPhone, Safari ou Chrome puis Partager et « Sur l'écran d'accueil ». Les notifications marchent sur Android même sans installer ; sur iPhone, seulement une fois l'application installée (iOS 16.4 ou plus).

## Fonctionnalités

### MVP

- [x] Inscription, connexion, déconnexion et mot de passe oublié (code de récupération)
- [x] Interface en français et en anglais
- [x] Trois thèmes au choix et mode sombre, proposés à la première connexion
- [ ] Responsive : téléphone, tablette et ordinateur
- [x] Ajout, modification et suppression de dépenses et de revenus (salaire, aide de la famille, virement reçu, autre)
- [x] Catégories prédéfinies par le site, dont « Autre » avec détail obligatoire et « Abonnements » avec le nom de l'abonnement obligatoire, classées par ordre d'utilisation (90 derniers jours), « Autre » toujours en dernier
- [x] Tutoriel à la première connexion en 5 étapes (thème, revenus réguliers, dépenses fixes, budget, rappels et installation), chaque étape pouvant être passée, et à revoir depuis Mon compte
- [x] Budget mensuel global (reconduit automatiquement les mois suivants)
- [x] Suppression du compte et de toutes ses données depuis Mon compte, avec confirmation par mot de passe
- [x] Page « Mes données » : tout ce qui est gardé sur l'utilisateur, lisible et enregistrable en PDF (impression du navigateur), avec une version JSON pour un autre logiciel (droit d'accès et à la portabilité)
- [x] Pages Mentions légales et Confidentialité (RGPD : données collectées, stockage à Francfort, durée de conservation, droits), liées en bas des pages publiques, à l'inscription et dans Mon compte
- [x] Statistiques de visite anonymes sans cookie (Vercel Web Analytics), donc sans bannière de consentement
- [x] Suppression automatique des comptes inutilisés pendant 90 jours, avec une notification 7 jours avant
- [x] Différence budget et revenus expliquée, budget proposé à partir des revenus prévus du mois (les récurrences déjà engagées sont indiquées, sans être retirées deux fois)
- [x] Après l'ajout d'un revenu, proposition de le rendre récurrent (formulaire déjà rempli)
- [x] Alertes de budget par notification : à 80 % du budget, puis en cas de dépassement
- [x] Récap de fin de mois : montant économisé, suggestion de le mettre de côté (« C'est fait » ou « Me le rappeler demain »), 3 catégories qui ont le plus pesé
- [x] Dépenses et revenus récurrents, mensuels ou annuels, ajoutés automatiquement le jour du prélèvement
- [x] Abonnements : période d'essai gratuite et rappel avant prélèvement réglable
- [x] Prochains prélèvements des 30 jours sur le tableau de bord
- [x] Comparaison avec le mois précédent à la même date, sous la pièce signature
- [x] Série de jours notés d'affilée (une dépense ou « Rien dépensé » compte), affichée sans aucune notification
- [x] Tableau de bord : reste à dépenser, alertes à 80 % et 100 %, répartition par catégorie, dernières transactions (graphiques à l'étape design)
- [x] Historique filtrable (mois, type, catégorie, recherche dans la note)
- [x] Application installable (PWA)
- [x] Rappel quotidien par notification, heure et jours réglables (pas envoyé si la journée est déjà notée)
- [x] Bouton « Rien dépensé aujourd'hui » (annulé automatiquement si une dépense est ajoutée ce jour-là)
- [x] Ajout express depuis la notification (boutons « Ajouter une dépense » et « Rien dépensé »)
- [x] Rappels avant prélèvement et fin d'essai gratuit, récap du mois et rappel « Me le rappeler demain » par notification

### Bonus

- [x] Budget par catégorie : des limites ajoutées au besoin sur la page Budget (reprises les mois suivants), une carte « Mes limites » sur le tableau de bord, et une alerte à 80 % puis en cas de dépassement
- [x] Série de jours suivis, sans notification
- [ ] Récap hebdomadaire par e-mail
- [ ] Scan de ticket
- [x] Statistiques : comparaison avec le mois précédent à la même date
- [x] Page d'aide avec un tutoriel vidéo et les étapes pour chaque partie de l'appli
- [ ] Export CSV

## Stack technique

| Couche | Technologie |
| --- | --- |
| Front-end | React (Vite), CSS avec variables (3 thèmes, mode sombre), graphiques SVG faits main, polices auto-hébergées (Fontsource) |
| Traduction | react-i18next, API `Intl` du navigateur (dates et montants) |
| PWA et notifications | service worker écrit à la main (`client/public/sw.js`) qui garde tous les fichiers de la version en cours (liste ajoutée à la construction), manifeste, écran « Pas de connexion » et rechargement automatique si une nouvelle version est en ligne, Web Push (`web-push`), tâche planifiée cron-job.org (GitHub Actions en secours, à la main) |
| Back-end | Node.js, Express |
| Base de données | PostgreSQL, Prisma (ORM) |
| Authentification | JWT dans un cookie httpOnly, bcrypt |
| Sécurité | Helmet, Zod (validation), express-rate-limit |
| Déploiement | Vercel (front et API), Neon (PostgreSQL hébergé) |
| Outils | Git, GitHub, Figma |

## Modèle de données

```
Category (liste fixe)
   │
   ├──< Transaction >──┐
   ├──< Recurrence  >──┤
   └──< Budget      >──┤
                       │
       PushSubscription >── User
```

| Table | Champs principaux |
| --- | --- |
| `User` | id, nom, email, mot de passe haché, heure du rappel, jours du rappel, alertes activées, langue (`fr` ou `en`), thème et mode, tutoriel terminé, dernière activité (suppression après 90 jours sans visite), date de création |
| `Category` | id, clé de traduction, couleur, icône (liste fixe définie par le site, commune à tous) |
| `Transaction` | id, montant, type (dépense / revenu), date, note (obligatoire pour « Autre »), category_id, user_id |
| `Recurrence` | id, libellé, montant, type, fréquence (mensuelle ou annuelle), prochaine date, jour d'ancrage, fin d'essai, rappel (oui ou non, 1, 3 ou 7 jours), category_id, user_id |
| `Budget` | id, mois, montant, category_id (vide = budget global), user_id |
| `PushSubscription` | id, endpoint, clés de chiffrement, user_id (une par appareil) |
| `DayCheck` | id, date, user_id (journée validée « rien dépensé ») |
| `RecapAnswer` | id, mois, réponse (fait ou me le rappeler), date du rappel, user_id |
| `BudgetAlert` | id, seuil (80 ou 100 %), date d'envoi, budget_id (évite d'envoyer deux fois la même alerte) |
| `BankConnection` | id, nom de la banque, identifiants de session et de comptes Enable Banking (chiffrés), fin de l'accord, début de l'import, dernière lecture, user_id (une par utilisateur) |
| `BankImport` | id, empreinte HMAC de l'opération, statut (à vérifier, ajoutée, ignorée), montant, sens, date, libellé court et catégorie proposée (effacés une fois traitée), user_id |

Les montants sont stockés **en centimes** (nombres entiers) pour éviter les erreurs d'arrondi. Le schéma complet est dans [server/prisma/schema.prisma](server/prisma/schema.prisma), et `npm run db:studio` ouvre une interface pour parcourir les données.

## Sécurité

La sécurité est traitée dès la première ligne de code :

| Risque | Protection |
| --- | --- |
| Vol de mots de passe | Hachage bcrypt (coût 12), jamais stockés ni renvoyés en clair ; 12 caractères minimum avec minuscule, majuscule, chiffre et symbole |
| Comptes devinables | Même réponse pour un e-mail inconnu et un mauvais mot de passe, ou un mauvais code de récupération |
| Code de récupération deviné ou volé | 16 caractères aléatoires (80 bits), haché avec bcrypt, à usage unique, essais limités ; en générer un nouveau depuis le compte demande le mot de passe |
| Requêtes venant d'un autre site (CSRF) | Cookie `SameSite=Lax` et refus des requêtes dont l'origine n'est pas le site |
| Vol de session (XSS) | JWT dans un cookie `httpOnly`, `Secure`, `SameSite` ; React échappe tout le contenu affiché ; politique de sécurité du contenu (CSP) qui n'autorise que les scripts du site, aucun script écrit dans la page |
| Site affiché dans une autre page (clickjacking) | `frame-ancestors 'none'` et `X-Frame-Options: DENY` |
| Accès aux données d'un autre utilisateur | Chaque requête en base est filtrée par l'utilisateur connecté |
| Injection SQL | Requêtes paramétrées par Prisma, aucun SQL écrit à la main |
| Données invalides ou piégées | Validation de chaque entrée avec Zod, corps de requête limité à 10 ko |
| Force brute sur la connexion | Nombre de tentatives limité par adresse IP |
| Fuite de secrets | Clés dans les variables d'environnement, `.env` exclu de Git |
| Failles dans les dépendances | `npm audit` à chaque ajout, Dependabot |
| Panne ou surcharge | En-têtes Helmet, erreurs sans détail technique, sauvegardes Neon |
| En-têtes des pages | Les pages du site reçoivent aussi leurs en-têtes depuis `vercel.json` : CSP, `nosniff`, `Referrer-Policy`, `Permissions-Policy` (caméra, micro, position et paiement coupés), `Cross-Origin-Opener-Policy` ; HTTPS imposé par Vercel (HSTS) |
| Serveur utilisé pour appeler d'autres sites (SSRF) | Les adresses de notification ne sont acceptées que chez les vrais services (Google, Apple, Mozilla, Microsoft) |
| Base remplie par un script | Plafonds par compte : 20 000 transactions, 200 récurrences, 10 appareils ; comptes inactifs effacés après 90 jours |
| Connexion bancaire | Lecture seule (aucun paiement possible), identification sur le site de la banque, jetons Enable Banking signés en RS256 avec une clé privée hors du code, identifiants de connexion chiffrés en AES-256-GCM, retour de la banque lié à l'utilisateur par un jeton signé valable 15 minutes, aucune réponse de la banque écrite dans les journaux, fonctionnalité réservée aux comptes listés |
| Données personnelles (RGPD) | Données dans l'UE, page Mes données (PDF ou JSON), suppression du compte et de toutes ses données, suppression automatique après 90 jours sans visite, pages Confidentialité et Mentions légales |

L'API ne renvoie jamais de message technique : seulement des codes comme `NOT_FOUND` ou `INVALID_JSON`, que le front traduit.

**Limites connues, assumées :**

- L'inscription indique qu'une adresse est déjà utilisée : on peut donc tester si une adresse a un compte. C'est limité par le nombre d'essais, et l'appli n'envoie pas d'e-mail qui permettrait de faire autrement.
- « Se déconnecter » efface la session de l'appareil utilisé. Une session volée resterait valable jusqu'à 30 jours, mais changer son mot de passe coupe toutes les sessions.
- Le nombre d'essais de connexion est compté dans la mémoire de chaque copie du serveur. Sur Vercel, plusieurs copies peuvent tourner en même temps, donc la limite est un peu moins stricte qu'annoncé ; les mots de passe longs et le hachage bcrypt rendent quand même une attaque par force brute irréaliste.

## Mise en ligne

L'application est déployée sur **Vercel** : le front et l'API sur le même domaine, ce qui permet des cookies `SameSite` stricts. La base PostgreSQL est hébergée chez **Neon**. Comme Vercel ne garde pas de serveur allumé en permanence, les rappels, alertes et récaps sont déclenchés toutes les 15 minutes par **cron-job.org**, via une route protégée par une clé secrète. Un workflow **GitHub Actions** permet aussi de les lancer à la main. Il n'est plus programmé, car GitHub ne garantit pas l'heure de ses tâches planifiées (des passages espacés d'environ 4 heures ont été constatés).

## Structure du projet

```
ecobud/
├── client/          # Front-end React (Vite)
│   ├── public/
│   │   └── manifest.webmanifest
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── locales/     # Traductions
│   │   │   ├── fr.json
│   │   │   └── en.json
│   │   ├── services/    # Appels à l'API
│   │   ├── sw.js        # Service worker (notifications)
│   │   └── App.jsx
│   └── package.json
├── server/          # API Node.js / Express
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js      # Catégories prédéfinies
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middlewares/ # Vérification du JWT
│   │   ├── jobs/        # Rappels, alertes, récurrences, récap
│   │   └── index.js
│   └── package.json
├── api/
│   └── index.js     # Point d'entrée Vercel qui sert l'API Express
├── docs/            # Brief et wireframes
├── package.json     # Workspaces client et server
├── vercel.json      # Build du front et redirection de /api
└── README.md
```

## Installation

### Prérequis

- [Node.js](https://nodejs.org/) 24
- [PostgreSQL](https://www.postgresql.org/) 15 ou plus (installé localement ou hébergé)

### 1. Cloner le dépôt

```bash
git clone https://github.com/mrtmathis/ecobud.git
cd ecobud
```

### 2. Installer et préparer la base

Le dépôt utilise les **workspaces npm** : une seule installation depuis la racine suffit pour le front et l'API.

```bash
npm install             # installe client et server, génère le client Prisma
cd server
cp .env.example .env    # puis renseigner les variables
npx web-push generate-vapid-keys   # clés pour les notifications
npm run db:migrate      # crée les tables
npm run db:seed         # crée les catégories prédéfinies
cd ..
```

Variables d'environnement (`server/.env`) :

```env
DATABASE_URL="postgresql://utilisateur:motdepasse@localhost:5432/ecobud"
JWT_SECRET="une_chaine_secrete_longue"
VAPID_PUBLIC_KEY="..."
VAPID_PRIVATE_KEY="..."
VAPID_SUBJECT="https://github.com/mrtmathis/ecobud"
JOBS_SECRET="une_autre_chaine_secrete_longue"
PORT=4000
```

### 3. Lancer l'application

```bash
npm run dev             # lance l'API (port 4000) et le front (port 5173)
```

L'application est alors disponible sur `http://localhost:5173`. Les appels à `/api` sont relayés vers l'API par Vite.

## API

| Méthode | Route | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Créer un compte |
| `POST` | `/api/auth/login` | Se connecter (pose un cookie de session de 30 jours) |
| `POST` | `/api/auth/logout` | Se déconnecter |
| `GET` | `/api/auth/me` | Utilisateur connecté |
| `POST` | `/api/auth/recover` | Mot de passe oublié : e-mail + code de récupération + nouveau mot de passe (déconnecte les autres sessions, renvoie un nouveau code) |
| `POST` | `/api/auth/recovery-code` | Générer un nouveau code de récupération (mot de passe demandé) |
| `GET` | `/api/transactions` | Lister les transactions d'un mois avec les totaux (filtres : `month`, `type`, `category`, `q`) |
| `GET` | `/api/transactions/:id` | Détail d'une transaction |
| `POST` | `/api/transactions` | Ajouter une transaction |
| `PUT` | `/api/transactions/:id` | Modifier une transaction |
| `DELETE` | `/api/transactions/:id` | Supprimer une transaction |
| `POST` | `/api/days/:date/empty` | Valider une journée sans dépense (refusé s'il y a déjà une dépense) |
| `DELETE` | `/api/days/:date/empty` | Annuler la validation |
| `GET` | `/api/categories` | Lister les catégories prédéfinies |
| `GET` | `/api/recurrences` | Lister les dépenses et revenus récurrents |
| `POST` | `/api/recurrences` | Créer une récurrence |
| `GET` | `/api/recurrences/:id` | Détail d'une récurrence |
| `PUT` | `/api/recurrences/:id` | Modifier une récurrence |
| `PATCH` | `/api/recurrences/:id/reminder` | Activer ou désactiver le rappel |
| `DELETE` | `/api/recurrences/:id` | Arrêter une récurrence (les montants déjà ajoutés restent) |
| `GET` | `/api/budgets?month=YYYY-MM` | Budget du mois (sinon celui du dernier mois qui en a un), revenus prévus du mois et part déjà prise par les dépenses récurrentes |
| `PUT` | `/api/budgets` | Définir ou modifier le budget d'un mois |
| `GET` | `/api/dashboard?month=YYYY-MM` | Tableau de bord : budget, dépensé, reste, pourcentage, niveau d'alerte, répartition, 5 dernières transactions, comparaison avec le mois précédent, série de jours notés |
| `GET` | `/api/recap?month=YYYY-MM` | Récap d'un mois terminé (par défaut le mois dernier) : économisé ou dépassé, 3 catégories qui ont le plus pesé |
| `PUT` | `/api/recap/:month/answer` | Réponse à « Mets-les de côté » : `DONE` ou `REMIND_LATER` |
| `GET` | `/api/settings` | Lire les réglages des notifications |
| `PUT` | `/api/settings/reminder` | Régler l'heure et les jours du rappel |
| `PUT` | `/api/settings/alerts` | Activer ou désactiver les alertes de budget |
| `PUT` | `/api/settings/theme` | Changer le thème (`ticket`, `bocal`, `pop`) et le mode (`auto`, `light`, `dark`) |
| `GET` | `/api/account/export` | Télécharger toutes ses données (fichier JSON, sans mot de passe ni secret) |
| `DELETE` | `/api/account` | Supprimer son compte et toutes ses données (mot de passe demandé) |
| `PUT` | `/api/settings/onboarding` | Marquer le tutoriel comme terminé, ou le relancer depuis Mon compte |
| `PUT` | `/api/settings/language` | Changer la langue du compte (`fr` ou `en`) |
| `PUT` | `/api/settings/timezone` | Mettre à jour le fuseau horaire (envoyé automatiquement par le navigateur) |
| `GET` | `/api/push/key` | Clé publique dont le navigateur a besoin pour s'abonner |
| `POST` | `/api/push/subscribe` | Enregistrer un appareil pour les notifications |
| `DELETE` | `/api/push/subscribe` | Désactiver les notifications sur un appareil |
| `POST` | `/api/push/test` | Envoyer une notification de test sur tous les appareils du compte |
| `DELETE` | `/api/account` | Supprimer son compte et toutes ses données |
| `POST` | `/api/jobs/run` | Lancer les tâches planifiées : suppression des comptes inutilisés depuis 90 jours, lecture des banques reliées (toutes les 6 heures), puis notifications (réservé à cron-job.org et GitHub Actions, clé secrète) |
| `GET` | `/api/bank` | État de la connexion bancaire et nombre d'opérations à vérifier (`available: false` si la fonctionnalité n'est pas ouverte au compte) |
| `GET` | `/api/bank/banks` | Banques françaises proposées |
| `POST` | `/api/bank/connect` | Démarrer l'accord avec une banque ; renvoie l'adresse de la banque |
| `GET` | `/api/bank/callback` | Retour de la banque : enregistre la connexion, lit les opérations du mois, renvoie vers `/bank` |
| `POST` | `/api/bank/sync` | Relire la banque maintenant (l'utilisateur est présent) |
| `GET` | `/api/bank/imports` | Opérations à vérifier |
| `POST` | `/api/bank/imports/:id/accept` | Ajouter une opération à l'historique avec une catégorie |
| `POST` | `/api/bank/imports/:id/ignore` | Ignorer une opération |
| `DELETE` | `/api/bank` | Déconnecter la banque (accès fermé chez la banque, opérations en attente effacées) |

Toutes les routes sauf `/api/auth/*`, `/api/health`, `/api/push/key` et `/api/jobs/run` nécessitent d'être connecté (cookie de session).

## Planning

| Semaine | Étape |
| --- | --- |
| 1 | Conception : brief, wireframes, schéma de base de données |
| 2 | Mise en place : dépôt Git, projets React et Express, base PostgreSQL, traduction FR / EN |
| 3 | Authentification |
| 4-5 | Transactions, catégories, récurrences, budget, historique |
| 6 | Tableau de bord, graphiques, récap de fin de mois, premier déploiement |
| 7 | Rappels et PWA : application installable, rappels, alertes de budget, ajout express, tests sur téléphone, tablette et ordinateur |
| 8 | Finitions, README, soutenance |

## Auteur

**Mathis** · [GitHub](https://github.com/mrtmathis)
