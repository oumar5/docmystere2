# **Description du Modèle de Données NoSQL pour DocMystère (Sans Authentification)**

Ce document détaille la structure des collections et des documents pour la base de données de l'application DocMystère, dans une version simplifiée sans gestion des utilisateurs.

### **Collection : games**

Stocke l'état en temps réel de chaque partie. C'est la collection principale de l'application. Un seul document contient toutes les informations nécessaires pour une partie.

| Nom du Champ | Type | Description |
| :---- | :---- | :---- |
| \_id | string | Identifiant unique de la partie. |
| gameCode | string | Code court à 4 ou 5 chiffres pour rejoindre la partie. |
| status | string | État actuel (waiting, in\_progress, finished). |
| settings | object | Paramètres de la partie (mode, specialtyId, difficulty). |
| mysteryTerm | object | Contient l'\_id et le name du diagnostic secret. |
| players | array (object) | Liste des objets joueurs. { playerId: string, username: string, isHost: boolean, role: string, assignedTerm: object, status: string ('alive', 'eliminated') }. playerId est un identifiant unique pour la session de jeu. |
| currentRound | object | État du tour en cours. { roundNumber: number, phase: string ('indices', 'debat', 'vote'), indices: array, votes: array }. |
| gameHistory | array (object) | Historique des événements clés (ex: { round: 1, eliminatedPlayerId: '...' }). |
| createdAt | timestamp | Date et heure de la création de la partie. |
| finishedAt | timestamp | Date et heure de la fin de la partie (null si en cours). |

### **Collection : diagnostics**

Base de données centrale contenant tous les termes médicaux et leur contenu pédagogique.

| Nom du Champ | Type | Description |
| :---- | :---- | :---- |
| \_id | string | Identifiant unique du diagnostic. |
| name | string | Nom du diagnostic (ex: "Sinusites"). |
| specialtyId | string | \_id de la spécialité ou sous-spécialité parente. |
| difficulty | number | Niveau de difficulté (1, 2, ou 3). |
| relatedTerms | array (object) | Liste de termes proches pour le rôle "Médecin Égaré". Chaque objet contient { \_id: string, name: string }. |
| pedagogicalSheet | object | Contenu de la fiche pédagogique (definition, signs, causes). |

### **Collection : specialties**

Référence des spécialités (ex: Chirurgie) et sous-spécialités (ex: ORL).

| Nom du Champ | Type | Description |
| :---- | :---- | :---- |
| \_id | string | Identifiant unique de la spécialité. |
| name | string | Nom de la spécialité. |
| icon | string | Nom ou URL de l'icône associée. |
| parentId | string | \_id de la spécialité parente. Null ou absent si c'est une spécialité principale. |

