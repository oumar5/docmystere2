# **Cahier des Charges \- Application DocMystère**

**Version :** 1.1

**Date :** 06/09/2025

**Auteur :** \[Votre Nom/Équipe\]

### **1\. Introduction et Contexte**

#### **1.1. Présentation du Projet**

DocMystère est une application web et mobile de type "serious game" destinée aux étudiants et professionnels de la santé. Inspirée des jeux de déduction sociale (type *Undercover*), elle vise à transformer l'apprentissage de la médecine en une expérience ludique, collaborative et mémorable. L'application combat l'isolement et le stress liés aux études médicales en proposant une méthode de révision active basée sur le jeu et l'interaction sociale.

#### **1.2. Objectifs**

* **Pédagogique :** Faciliter la mémorisation de notions médicales complexes par l'apprentissage actif et la répétition espacée.  
* **Social :** Créer du lien entre les étudiants et internes en offrant un support de révision en groupe.  
* **Santé Mentale :** Réduire le stress et l'anxiété liés aux révisions en proposant une alternative ludique et engageante.  
* **Technologique :** Proposer une plateforme moderne, réactive et scalable en utilisant des technologies de pointe.

### **2\. Spécifications Fonctionnelles**

Cette section décrit les fonctionnalités attendues de l'application.

#### **2.1. Cœur du Jeu : Mode "Mystère Diagnostique"**

* **Création de Partie :** Un utilisateur (hôte) peut créer un salon de jeu privé.  
* **Paramétrage :** L'hôte choisit la spécialité, la sous-spécialité (si applicable) et le niveau de difficulté.  
* **Salon d'Attente (Lobby) :** Un code de partie est généré pour inviter d'autres joueurs. L'hôte voit la liste des participants (identifiés par un pseudonyme temporaire) et peut lancer la partie.  
* **Distribution des Rôles :** Le système distribue aléatoirement et secrètement les rôles :  
  * **Médecins :** Reçoivent le diagnostic secret.  
  * **Médecin Égaré :** Reçoit un diagnostic voisin.  
  * **DocMystère :** Ne reçoit aucun diagnostic.  
* **Phases de Jeu :**  
  1. **Indices :** Chaque joueur soumet un mot-indice.  
  2. **Débat :** Phase de discussion libre.  
  3. **Vote :** Chaque joueur vote pour éliminer un suspect.  
* **Conditions de Fin :** La partie se termine lorsque tous les imposteurs sont démasqués (victoire des Médecins) ou lorsque les imposteurs sont majoritaires (victoire des Imposteurs).

#### **2.2. Autres Modes de Jeu**

* **Diagnostic en Solo :** Un mode solo où l'utilisateur doit résoudre des cas cliniques contre la montre ou en suivant un parcours.  
* **Défi Tournant :** Un mode compétitif en groupe avec un système de classement.  
* **Mode "Un Seul Appareil" (Pass and Play) :** Permet à un groupe de jouer sur le même téléphone, qui passe de main en main pour la distribution des rôles et la soumission des indices.

#### **2.3. Contenu Pédagogique**

* **Base de Données de Diagnostics :** Une collection structurée de termes médicaux, classés par spécialité et difficulté.  
* **Fiches Pédagogiques :** À la fin de chaque partie, une fiche détaillée sur le diagnostic joué est disponible. **Cette fiche sera générée dynamiquement par l'IA Gemini.**  
* **Flashcards :** Un module de révision permettant aux utilisateurs de s'entraîner sur les notions vues en jeu.

### **3\. Spécifications Techniques**

#### **3.1. Architecture Générale**

L'application sera une Progressive Web App (PWA) développée sur une stack moderne et serverless.

* **Framework Frontend :** **Next.js 14+** (React) avec App Router.  
* **Styling :** **Tailwind CSS** pour une interface utilisateur réactive et cohérente.  
* **Backend :** **API Routes de Next.js**, intégrées avec Firebase App Hosting pour le rendu côté serveur et les appels sécurisés.  
* **Base de Données :** **Firebase Firestore** (NoSQL) pour sa flexibilité et ses capacités temps réel.  
* **Communication Temps Réel :** Utilisation des listeners onSnapshot de Firestore pour synchroniser l'état du jeu entre tous les clients instantanément.  
* **Déploiement :** **Firebase App Hosting**.

#### **3.2. Intégration de l'IA (Google Gemini)**

L'API Gemini sera utilisée pour la génération du contenu pédagogique à forte valeur ajoutée.

* **Modèle :** gemini-2.5-flash-preview-05-20.  
* **Flux de Génération :**  
  1. À la fin d'une partie, le serveur (via une **API Route Next.js**) récupère le nom du diagnostic joué (ex: "Sinusites").  
  2. Le serveur envoie une requête à l'API generateContent de Gemini.  
  3. Le **prompt système** sera pré-défini pour garantir un formatage cohérent : *"Tu es un assistant expert en pédagogie médicale. Rédige une fiche synthétique et claire pour des étudiants en médecine."*  
  4. Le **prompt utilisateur** sera le diagnostic : *"Génère une fiche sur le thème suivant : \[Nom du Diagnostic\]. La fiche doit inclure : 1\. Une définition précise. 2\. Les signes cliniques clés. 3\. Les causes fréquentes."*  
  5. La réponse textuelle de Gemini est reçue par le serveur.  
  6. Le serveur sauvegarde la fiche générée dans le document correspondant de la collection diagnostics en base de données pour une réutilisation future (mise en cache).  
  7. La fiche est ensuite envoyée aux clients pour être affichée.

### **4\. Spécifications Non-Fonctionnelles**

* **Performance :** Temps de chargement initial inférieur à 3 secondes. Mises à jour en temps réel avec une latence inférieure à 500ms.  
* **Sécurité :** Règles de sécurité Firestore configurées pour empêcher les accès non autorisés.  
* **Ergonomie (UX/UI) :** L'interface doit être intuitive, esthétiquement fidèle aux prototypes fournis, et entièrement responsive (Mobile First).  
* **Scalabilité :** L'architecture serverless doit pouvoir supporter une montée en charge du nombre d'utilisateurs et de parties simultanées sans dégradation des performances.

### **5\. Livrables**

1. **Code Source :** Dépôt Git complet de l'application Next.js.  
2. **Application Déployée :** URL de l'application fonctionnelle sur Firebase App Hosting.  
3. **Documentation Technique :** Documentation du code, du schéma de base de données et des endpoints API.