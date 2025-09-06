# **Architecture des Fichiers et Dossiers \- Projet DocMystère (Next.js)**

Ce document décrit l'organisation des dossiers et des fichiers pour le développement de l'application DocMystère avec Next.js 14+ (App Router).

/docmystere-app  
|  
├── 📂 \*\*.next/\*\* \# Dossier de build (généré automatiquement)  
|  
├── 📂 \*\*src/\*\* \# Cœur du code source de l'application  
|   |  
|   ├── 📂 \*\*app/\*\* \# Structure de routage et des pages (App Router)  
|   |   |  
|   |   ├── 📂 \*\*(game)/\*\* \# Groupe de routes pour les pages principales du jeu  
|   |   |   |  
|   |   |   ├── 📂 \*\*game/\[gameCode\]/\*\* \# Route dynamique pour une partie spécifique  
|   |   |   |   └── 📄 page.tsx         \# Composant principal de la page de jeu (affiche le lobby, le jeu, les résultats)  
|   |   |   |  
|   |   |   └── 📄 \*\*page.tsx\*\* \# Page d'accueil pour rejoindre ou créer une partie  
|   |   |  
|   |   ├── 📂 \*\*api/\*\* \# Endpoints de l'API (API Routes)  
|   |   |   |  
|   |   |   ├── 📂 \*\*game/\*\* \# Routes liées à la gestion d'une partie  
|   |   |   |   └── 📄 \*\*route.ts\*\* \# Pour créer une nouvelle partie (POST)  
|   |   |   |  
|   |   |   ├── 📂 \*\*gemini/\*\* \# Route pour interagir avec l'API Gemini  
|   |   |   |   └── 📄 \*\*route.ts\*\* \# Pour générer une fiche pédagogique (POST)  
|   |   |  
|   |   ├── 📄 \*\*globals.css\*\* \# Styles CSS globaux (importés dans le layout)  
|   |   ├── 📄 \*\*layout.tsx\*\* \# Layout principal de l'application  
|   |   └── 📄 \*\*page.tsx\*\* \# Point d'entrée de l'application (redirige vers /game)  
|   |  
|   ├── 📂 \*\*components/\*\* \# Composants React réutilisables  
|   |   |  
|   |   ├── 📂 \*\*game/\*\* \# Composants spécifiques à la logique du jeu  
|   |   |   ├── 📄 Lobby.tsx          \# Affiche le salon d'attente  
|   |   |   ├── 📄 RoleCard.tsx       \# Affiche la carte de rôle au joueur  
|   |   |   ├── 📄 GameBoard.tsx      \# Interface principale du jeu (indices, débat)  
|   |   |   ├── 📄 VoteScreen.tsx     \# Écran de vote  
|   |   |   └── 📄 ResultsScreen.tsx  \# Écran des résultats de fin de partie  
|   |   |  
|   |   ├── 📂 \*\*ui/\*\* \# Petits composants d'interface génériques  
|   |   |   ├── 📄 Button.tsx         \# Bouton stylisé  
|   |   |   ├── 📄 Modal.tsx          \# Fenêtre modale  
|   |   |   ├── 📄 Input.tsx          \# Champ de saisie  
|   |   |   └── 📄 Card.tsx           \# Conteneur type "carte"  
|   |  
|   ├── 📂 \*\*hooks/\*\* \# Hooks React personnalisés  
|   |   └── 📄 useGameSession.ts    \# Hook pour gérer la logique temps réel et l'état d'une partie  
|   |  
|   ├── 📂 \*\*lib/\*\* \# Fonctions utilitaires, configuration, et types  
|   |   ├── 📄 firebase.ts          \# Initialisation et configuration de Firebase/Firestore  
|   |   ├── 📄 gemini.ts            \# Fonctions pour interagir avec l'API Gemini  
|   |   └── 📄 types.ts             \# Définitions TypeScript (Game, Player, etc.)  
|  
├── 📂 \*\*public/\*\* \# Fichiers statiques (images, icônes, fonts)  
|   └── 📂 \*\*icons/\*\*  
|  
├── 📄 \*\*.eslintrc.json\*\* \# Configuration pour ESLint  
├── 📄 \*\*next.config.mjs\*\* \# Configuration de Next.js  
├── 📄 \*\*package.json\*\* \# Dépendances et scripts du projet  
├── 📄 \*\*tailwind.config.ts\*\* \# Configuration de Tailwind CSS  
└── 📄 \*\*tsconfig.json\*\* \# Configuration de TypeScript

### **Explications des Choix**

* **src/** : Placer tout le code de l'application dans le dossier src est une bonne pratique pour le séparer clairement des fichiers de configuration à la racine.  
* **app/(game)** : L'utilisation d'un "Route Group" (game) permet d'organiser les routes liées au jeu sans que (game) n'apparaisse dans l'URL. C'est utile si vous souhaitez ajouter plus tard d'autres sections (ex: un blog, une page "à propos") avec des layouts différents.  
* **components/ui vs components/game** : Cette séparation permet de distinguer les composants purement visuels et réutilisables partout (ui) de ceux qui contiennent de la logique métier spécifique au jeu (game).  
* **lib/** : Ce dossier centralise la logique "non-React". L'initialisation de Firebase, les appels API, et les définitions de types y sont bien placés.  
* **hooks/** : Isoler la logique complexe et réutilisable des composants dans des hooks personnalisés (comme la gestion d'une session de jeu avec Firestore) rendra vos composants plus lisibles et plus faciles à maintenir.