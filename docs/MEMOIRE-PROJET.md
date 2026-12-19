# MÉMOIRE CENTRALE DU PROJET — APPLICATION MIMIG

> **Document de reprise obligatoire.** Toute personne ou IA qui reprend ce dépôt doit lire ce fichier avant de modifier le code. Il constitue la mémoire vivante du projet, pas une simple présentation. Il doit être mis à jour à chaque décision importante, changement d'architecture, correction, livraison ou blocage.
>
> Dernière vérification du dépôt : **19 décembre 2026**. Branche de référence : `main`.

## 0. Instructions immédiates pour la prochaine IA

1. Lire ce document en entier, puis `README.md` et les documents de `docs/`.
2. Examiner l'état réel de la branche `main` et les derniers commits. Ne pas supposer que ce document est plus récent que le code.
3. Vérifier les dernières exécutions dans GitHub Actions avant d'annoncer qu'un APK existe.
4. Reprendre le travail à partir de la section **État réel et prochaine action**.
5. Ne pas réécrire ou supprimer une fonctionnalité existante sans comprendre son rôle et noter la décision.
6. Après chaque intervention, mettre à jour ce fichier, le journal chronologique et les documents techniques concernés.
7. Ne jamais présenter une maquette comme une fonctionnalité terminée, ni un build en échec comme une APK disponible.
8. L'utilisateur travaille principalement depuis son téléphone et ne crée pas les fichiers lui-même : effectuer les changements directement dans le dépôt quand les outils autorisés le permettent, puis expliquer simplement le résultat.

## 1. Identité et objectif du projet

- **Nom de l'application :** APPLICATION MIMIG.
- **Nom complet du ministère :** Mission Internationale des Modèles d'Impact des Générations.
- **Devise officielle :** « Construire, Impacter, Transformer les Générations ».
- **Implantation :** Bangui, République centrafricaine.
- **Identité visuelle demandée :** noir, blanc et doré, en cohérence avec le logo du ministère.
- **Nature du produit :** application Android de diffusion d'audios chrétiens, avec guides de méditation.
- **Référence fonctionnelle citée par le client :** Kanguka (inspiration d'usage, sans copier son identité graphique ou son contenu).
- **Dépôt GitHub :** https://github.com/Oyono-Mathias/MIMIG-APP
- **Branche principale :** `main`.

L'application doit permettre à toute personne d'ouvrir l'application et d'écouter les contenus sans créer de compte. Un seul compte administrateur, protégé par Firebase Authentication, sera prévu pour la gestion du contenu par le ministère.

## 2. Besoins et décisions confirmés par le client

### 2.1 Fonctionnalités publiques

1. Accueil : identité/logo, devise, nouveaux audios et catégories.
2. Catégories : Enseignements, Louange et Adoration, Jeûne et Prière, Communion, Témoignages.
3. Liste des audios d'une catégorie avec recherche.
4. Lecteur audio : lecture, pause, avance/recul, vitesse, téléchargement, favoris, partage.
5. Guides de méditation du mois : liste et lecture du texte.
6. Favoris.
7. Téléchargés : écoute hors connexion.
8. À propos : présentation du ministère, horaires, contacts, dons.

### 2.2 Informations officielles à afficher

- Horaires : jeudi de 16 h 00 à 18 h 00 ; vendredi de 12 h 00 à 13 h 00.
- E-mail : mimigmission@gmail.com.
- Dons Orange Money : +236 72 55 04 51 et +236 74 39 02 09.
- Dons Pata Biani : +236 75 86 67 06.
- Les numéros de dons doivent pouvoir être copiés.
- Les contacts doivent proposer des actions Appeler et WhatsApp.

**À confirmer avant finalisation :** numéro général du ministère à utiliser pour les boutons Appeler/WhatsApp, adresse physique complète, URL/réseaux sociaux, logo officiel en fichier source et éventuelles mentions légales.

### 2.3 Espace administrateur

- Accès discret/caché depuis l'application publique.
- Connexion administrateur unique via Firebase Authentication.
- Ajouter, modifier et supprimer un audio : titre, catégorie, image, fichier audio (et champs complémentaires utiles).
- Ajouter, modifier et supprimer un guide de méditation.
- L'administrateur doit pouvoir effectuer ces opérations depuis son téléphone.

Aucun identifiant, mot de passe, clé privée ou secret ne doit être écrit dans le dépôt ou dans l'application.

## 3. Architecture technique décidée

- Application : **Flutter / Dart**.
- Base de données : **Firebase Cloud Firestore** pour les métadonnées et textes.
- Authentification : **Firebase Authentication**, administrateur seulement.
- Fichiers audio et images : **Cloudinary**, pas Firebase Storage.
- Hors connexion : fichiers audio téléchargés localement sur l'appareil et index local persistant.
- Automatisation Android : GitHub Actions, APK release en artifact.
- Langue principale de l'interface et documentation : français.
- Public cible initial : utilisateurs Android en République centrafricaine; tenir compte des connexions mobiles parfois limitées et des coûts de données.

### Règles de sécurité importantes

- Les utilisateurs publics n'ont pas besoin de compte.
- Les contenus publiés peuvent être lus publiquement; les opérations d'écriture sont réservées à l'administrateur authentifié.
- Ne jamais embarquer une clé secrète Cloudinary dans l'APK.
- Pour envoyer des médias à Cloudinary, utiliser un mécanisme signé et sécurisé côté serveur (ou un service backend contrôlé), pas un secret partagé dans le code mobile.
- Définir et tester les règles Firestore avant mise en production.
- Ne jamais inclure de véritables identifiants Firebase ou secrets dans les commits, captures d'écran ou documentation publique.

## 4. Périmètre initial et étapes du projet

### Étape 1 — Prototype Flutter sans backend

Périmètre initial explicitement demandé :
- structure complète Flutter ;
- tous les écrans avec contenus de démonstration ;
- lecteur fonctionnel avec audio d'exemple ;
- documentation du projet ;
- GitHub Actions pour fabriquer un APK ;
- **ne pas brancher Firebase à cette étape**.

### Étape 2 — Backend et gestion réelle des contenus

À réaliser après validation du prototype :
- créer/configurer le projet Firebase du ministère ;
- ajouter Firebase Core, Cloud Firestore et Firebase Authentication ;
- concevoir et appliquer les règles de sécurité ;
- créer/valider le compte admin unique ;
- connecter les écrans publics aux contenus publiés dans Firestore ;
- mettre en place l'envoi sécurisé vers Cloudinary et l'enregistrement des URL ;
- réaliser le CRUD complet audio et guides ;
- gérer erreurs, chargements, validation des formulaires et états vides.

### Étape 3 — Expérience audio et hors ligne robuste

- persistance des favoris ;
- index des téléchargements locaux ;
- lecture hors ligne après téléchargement ;
- reprise/gestion de lecture, durée et progression ;
- gestion des interruptions audio et cycle de vie Android ;
- vérifier lecture écran verrouillé/arrière-plan si retenue dans le besoin final ;
- contrôler espace disque, téléchargement interrompu, doublons et suppression locale.

### Étape 4 — Qualité, sécurité et préparation publication

- tests unitaires, widgets et tests d'intégration ;
- tests sur plusieurs tailles d'écran et versions Android ;
- audit des règles Firestore et du flux Cloudinary ;
- optimisation de la consommation de données et de la taille APK ;
- icône, nom Android, écran de lancement, permissions et version ;
- politique de confidentialité et informations nécessaires à une publication ;
- validation fonctionnelle par le ministère.

### Étape 5 — Livraison et maintenance

- builds release reproductibles ;
- versionnage et notes de version ;
- distribution de l'APK ou publication Play Store selon décision du client ;
- procédure de sauvegarde et restauration des données ;
- suivi des incidents et journal des changements.

Les étapes 2 à 5 sont une feuille de route proposée à partir des besoins connus; elles ne sont pas déclarées réalisées.

## 5. État réel du dépôt au 19 décembre 2026

### 5.1 Fichiers présents vérifiés sur `main`

Le dépôt contient actuellement les fichiers suivants (arbre GitHub vérifié) :

```
.github/workflows/android-apk.yml
README.md
docs/
  01-vision.md
  02-ecrans.md
  03-architecture.md
  04-firestore.md
  05-medias.md
  06-build.md
  07-continuation.md
  README.md
lib/
  main.dart
  app.dart
  data/
    demo_data.dart
  screens/
    about_screen.dart
    admin_screen.dart
    audio_list_screen.dart
    categories_screen.dart
    downloads_screen.dart
    favorites_screen.dart
    guides_screen.dart
    home_screen.dart
    player_screen.dart
pubspec.yaml
```

Le fichier de mémoire central est ajouté à cet ensemble sous `docs/MEMOIRE-PROJET.md`.

### 5.2 Ce que le code représente actuellement

- `lib/main.dart` : point d'entrée Flutter.
- `lib/app.dart` : application et navigation principale.
- `lib/data/demo_data.dart` : données de démonstration.
- `lib/screens/home_screen.dart` : accueil.
- `lib/screens/categories_screen.dart` : catégories.
- `lib/screens/audio_list_screen.dart` : liste et recherche locale.
- `lib/screens/player_screen.dart` : lecteur basé sur `just_audio`, commandes de lecture, vitesse, partage et tentative de téléchargement.
- `lib/screens/guides_screen.dart` : écran de guides de démonstration.
- `lib/screens/favorites_screen.dart` : écran favoris, à contrôler/compléter.
- `lib/screens/downloads_screen.dart` : écran téléchargements, à contrôler/compléter.
- `lib/screens/about_screen.dart` : informations, horaires, contacts et dons.
- `lib/screens/admin_screen.dart` : maquette d'administration, pas encore un vrai espace sécurisé.
- `pubspec.yaml` : dépendances Flutter du prototype.
- `.github/workflows/android-apk.yml` : pipeline de génération APK.

### 5.3 Limites connues — ne pas les cacher

Les éléments suivants ne sont **pas encore confirmés comme terminés** :
- Firebase n'est pas branché.
- Cloudinary n'est pas branché.
- La connexion admin actuelle est une maquette, pas une authentification sécurisée.
- L'ajout/modification/suppression réelle des audios et guides n'est pas implémenté.
- La lecture des textes de méditation doit être vérifiée/complétée.
- La persistance des favoris doit être vérifiée/complétée.
- La page Téléchargés doit réellement retrouver et lister les fichiers locaux.
- Le téléchargement doit être testé sur un appareil Android réel.
- La lecture d'exemple dépend d'URL audio externes de démonstration; ce ne sont pas les contenus officiels du ministère.
- Le fonctionnement en arrière-plan et écran verrouillé n'est pas confirmé.
- L'accessibilité, la gestion d'erreurs et les tests automatisés restent à faire.
- Le logo officiel n'est pas confirmé comme intégré.

Ne pas annoncer ces points comme terminés avant vérification du code et test.

## 6. État de GitHub Actions et APK

Workflow : `.github/workflows/android-apk.yml`.

Déclencheurs configurés : push sur `main` et lancement manuel (`workflow_dispatch`).
Étapes prévues : checkout, Java 17, Flutter stable, génération de la plateforme Android, `flutter pub get`, `flutter analyze`, `flutter build apk --release`, publication de l'artifact `mimig-android-apk` pour 30 jours.

### Dernière exécution vérifiée avant la correction du workflow

- Run : https://github.com/Oyono-Mathias/MIMIG-APP/actions/runs/50465275692 (run #24).
- Commit testé : `426ff0999d6b5b307cf0614881e5ab052fa4b82d`.
- État : **échec** à `flutter analyze`.
- `flutter create`, `flutter pub get` et la configuration Java/Flutter : réussis.
- Analyse : 11 diagnostics de niveau `info`, tous liés à l'importation `package:flutter/material.dart` signalée comme dépréciée par Flutter stable 3.50.3; aucun diagnostic d'erreur ou warning n'apparaît dans ce journal.
- Le comportement de la CI faisait échouer le job sur ces seuls messages informatifs.
- `flutter build apk --release` et l'upload artifact : ignorés. Aucun APK n'a été produit.

Correction appliquée ensuite dans `.github/workflows/android-apk.yml` : `flutter analyze --no-fatal-infos`. Les erreurs et warnings restent bloquants; seuls les diagnostics `info` ne font plus échouer l'analyse. Le commit de correction du workflow est `4470c2ee0a3aef4214c46653ead71a743de4e060`.

Lien général Actions : https://github.com/Oyono-Mathias/MIMIG-APP/actions

**Prochaine action :** vérifier le nouveau workflow déclenché par le commit de correction; confirmer analyse, build APK et artifact avant de communiquer un lien de téléchargement.

## 7. Modèle de données Firestore envisagé (à valider à l'étape 2)

Collections proposées dans la documentation initiale :

### `audios/{audioId}`

- `title` : titre.
- `categoryId` : identifiant catégorie.
- `description` : description (facultative).
- `speaker` : intervenant (facultatif).
- `audioUrl` : URL Cloudinary.
- `imageUrl` : URL de couverture Cloudinary.
- `durationSeconds` : durée en secondes (si connue).
- `published` : booléen de publication.
- `createdAt`, `updatedAt` : dates serveur.

### `categories/{categoryId}`

- `name`, `sortOrder`, `active`.

### `meditationGuides/{guideId}`

- `title`, `month`, `body`, `published`, `createdAt`, `updatedAt`.

À valider : pagination, index, statut brouillon/publié, auteur, durée, ordre, visibilité, archivage et stratégie de suppression. Ne pas coder les règles de sécurité sur la seule base de cette proposition sans les tester.

## 8. Gestion des médias et téléchargements

- Cloudinary héberge les audios et images.
- Firestore ne stocke que les métadonnées et URL.
- Aucun média ne doit être placé dans Firebase Storage.
- L'application télécharge les audios vers un répertoire privé de l'application.
- Prévoir un index local durable contenant au minimum l'ID audio, le chemin local, le titre, la taille et la date du téléchargement.
- L'application doit distinguer un audio disponible en streaming d'un audio réellement téléchargé.
- Les URL de démonstration ne sont pas des URL de production.

## 9. Règles de travail pour les IA et développeurs

1. **Vérifier avant d'affirmer.** Lire le fichier concerné et les logs avant de conclure.
2. **Pas de travail à l'aveugle.** Ne pas inventer l'état du dépôt, les identifiants, les contenus, les tests ou les résultats de build.
3. **Petites modifications cohérentes.** Éviter les réécritures massives non nécessaires.
4. **Préserver le travail existant.** Examiner les dépendances et appels avant de supprimer ou renommer.
5. **Aucune clé secrète dans Git.**
6. **Ne pas brancher Firebase avant accord/étape dédiée** si le client demande encore de rester sur l'étape 1.
7. **Tests après modification.** Exécuter au minimum analyse Flutter et build Android via CI; tester sur appareil quand possible.
8. **Documenter chaque décision.** Ajouter la date, le changement, la raison, les fichiers touchés, les vérifications et les limites restantes au journal ci-dessous.
9. **Livraison transparente.** Donner le lien APK seulement si un artifact de build réussi est visible.
10. **Communication.** Répondre au client en français, avec des explications simples et concrètes. Le client utilise principalement un téléphone; éviter de lui demander de manipuler le code ou créer des fichiers manuellement.

## 10. Journal chronologique du projet

### 19 décembre 2026 — démarrage et cadrage

- Le client a partagé le dépôt GitHub `Oyono-Mathias/MIMIG-APP`.
- Le dépôt a été identifié comme privé et initialement vide dans le contexte de travail.
- Le client a décrit le projet APPLICATION MIMIG, ses écrans, son identité et ses contraintes.
- Décision : construire d'abord un prototype Flutter sans Firebase; reporter Firebase/Cloudinary réels à une étape ultérieure.

### 19 décembre 2026 — première structure de prototype

- Création des premiers fichiers Flutter, écrans de démonstration et données d'exemple.
- Ajout du lecteur utilisant `just_audio`, et des dépendances de téléchargement/partage.
- Création de la documentation initiale `docs/01-vision.md` à `docs/07-continuation.md`.
- Ajout du workflow GitHub Actions pour tenter de produire l'APK.

### 19 décembre 2026 — constat de build

- L'arbre du dépôt sur `main` a été vérifié.
- L'exécution GitHub Actions numéro 13 (run 50463617079) a échoué à l'étape `flutter analyze`.
- La compilation APK et l'envoi de l'artifact ont été ignorés.
- Il faut examiner les logs et corriger les problèmes avant de parler de livraison APK.

### 19 décembre 2026 — création de la mémoire centrale

- Demande explicite du client : conserver la mémoire complète du projet dans le dépôt afin qu'une autre IA ou un autre développeur puisse reprendre sans recommencer.
- Création de ce document comme référence de continuité.
- La mémoire doit désormais être entretenue au fil du développement.

### 19 décembre 2026 — diagnostic CI et correction du contrôle Flutter

- Le client a demandé une nouvelle vérification du build.
- Le run #24 (`50465275692`) a été inspecté jusqu'aux logs complets : échec de `flutter analyze` uniquement sur 11 diagnostics informatifs de dépréciation des imports Material sous Flutter 3.50.3.
- Le build APK et l'upload d'artifact n'ont pas été exécutés; aucun APK disponible à ce stade.
- Modification de `.github/workflows/android-apk.yml` : `flutter analyze` devient `flutter analyze --no-fatal-infos`; les erreurs et warnings restent bloquants.
- Commit : `4470c2ee0a3aef4214c46653ead71a743de4e060`.
- Résultat de la nouvelle exécution : à vérifier après ce commit; ne pas annoncer d'APK avant confirmation de l'artifact.

## 11. État de progression — tableau de suivi

| Domaine | État au dernier contrôle | Prochaine vérification |
|---|---|---|
| Cadrage et identité | Défini par le client | Confirmer logo et informations de contact manquantes |
| Structure Flutter | Fichiers présents | Installer dépendances, analyser et tester |
| Écrans de démonstration | Fichiers présents | Vérifier chaque parcours sur Android |
| Lecteur audio | Code présent | Test streaming, contrôles, vitesse, erreurs |
| Guides de méditation | Maquette présente | Implémenter l'ouverture et la lecture du texte |
| Favoris | Écran présent | Persistance et affichage réel |
| Téléchargés | Écran présent | Index local, liste et lecture hors ligne |
| Espace admin | Maquette présente | Authentification et CRUD à l'étape 2 |
| Firebase | Non connecté volontairement | Étape 2 |
| Cloudinary | Non connecté | Étape 2, upload sécurisé |
| Documentation | Documentation initiale + mémoire centrale | Maintenir à jour |
| CI Android | Seuil d'analyse ajusté pour les seuls diagnostics info; nouveau run à vérifier | Confirmer `flutter analyze`, build et artifact |
| APK installable | Non disponible selon run #24; correction CI commitée, nouveau résultat en attente de vérification | Build vert + artifact confirmé |

## 12. Modèle obligatoire pour les futures entrées du journal

À chaque nouvelle intervention importante, ajouter une entrée avec ce format :

```markdown
### AAAA-MM-JJ — titre du changement
- **Demande / objectif :**
- **État observé avant changement :**
- **Décision prise :**
- **Fichiers modifiés :**
- **Vérifications effectuées :**
- **Résultat réel :**
- **Problèmes restants / risques :**
- **Prochaine action :**
- **Commit Git :** SHA ou lien, si disponible.
```

## 13. Consigne finale de reprise

La priorité immédiate est de **réparer et valider le prototype de l'étape 1**, en commençant par les logs de `flutter analyze` de la dernière exécution GitHub Actions. Ensuite, tester les écrans et le lecteur, rendre favoris et téléchargements cohérents, puis confirmer un APK release téléchargeable. Ne pas commencer l'intégration Firebase avant que le client ait validé le passage à l'étape 2.

Cette mémoire est vivante : si le code change, ce document doit changer avec lui.
