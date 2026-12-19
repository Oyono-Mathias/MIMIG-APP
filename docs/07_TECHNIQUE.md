# 07 — DOCUMENTATION TECHNIQUE

## Technologies retenues

- Application mobile : Flutter / Dart.
- Base de données : Firebase Cloud Firestore pour les informations, textes et métadonnées.
- Connexion admin : Firebase Authentication pour un seul administrateur; aucun compte pour les utilisateurs publics.
- Médias : Cloudinary pour les audios et images. Ne pas utiliser Firebase Storage.
- Audio : lecteur Flutter basé actuellement sur just_audio.
- Téléchargement : stocker les fichiers audio dans l'espace privé de l'application pour l'écoute hors connexion.
- Automatisation : GitHub Actions pour analyser, construire et publier l'APK Android.
- Notifications : besoin à préciser avant de choisir et intégrer un service; aucune notification n'est actuellement configurée.

## Structure actuelle connue

.github/workflows/android-apk.yml
docs/00_LIRE_EN_PREMIER.md
docs/01_MEMOIRE_PROJET.md
docs/02_DECISIONS.md
docs/03_ETAT_AVANCEMENT.md
docs/04_PROCHAINE_ETAPE.md
docs/05_JOURNAL.md
docs/06_REGLES_POUR_IA.md
docs/07_TECHNIQUE.md
docs/MEMOIRE-PROJET.md
lib/main.dart
lib/app.dart
lib/data/demo_data.dart
lib/screens/about_screen.dart
lib/screens/admin_screen.dart
lib/screens/audio_list_screen.dart
lib/screens/categories_screen.dart
lib/screens/downloads_screen.dart
lib/screens/favorites_screen.dart
lib/screens/guides_screen.dart
lib/screens/home_screen.dart
lib/screens/player_screen.dart
test/widget_test.dart
pubspec.yaml
README.md

Les fichiers Android sont générés dans le workflow avec flutter create --platforms=android --org org.mimig --project-name mimig_app .. Vérifier l'arbre réel avant de supposer qu'un fichier généré est versionné.

## Rôle des principales parties Flutter

- lib/main.dart : démarrage.
- lib/app.dart : application et navigation.
- lib/data/demo_data.dart : catégories et audios temporaires de démonstration, avec URL de média, image de couverture et durée indicative.
- lib/screens/ : écrans publics et maquette admin.
- lib/screens/home_screen.dart : accueil et cartes des nouveaux audios.
- lib/screens/audio_list_screen.dart : liste filtrée par catégorie, recherche et commandes de lecture.
- test/widget_test.dart : test widget de base.
- pubspec.yaml : dépendances et configuration Flutter.

Dépendances utilisées ou mentionnées dans le prototype : just_audio (lecture), dio (téléchargement), path_provider (chemins locaux), share_plus (partage), url_launcher (liens/appels). Vérifier les versions réellement présentes dans pubspec.yaml avant de les modifier.

## Cartes des audios de démonstration

Le modèle AudioItem contient actuellement :
- title : titre.
- category : catégorie.
- url : URL de l'audio de démonstration.
- imageUrl : URL distante de l'image de couverture.
- durationLabel : durée affichée à titre indicatif.

Les images de démonstration sont hébergées à l'extérieur et demandent une connexion internet. Une image de remplacement s'affiche si le chargement échoue. Les durées préfixées par « ≈ » sont des estimations de démonstration; elles doivent être remplacées par les durées réelles des audios du ministère.

Le bouton Lecture des cartes ouvre le lecteur audio existant. Le cadenas Admin dans l'AppBar de l'accueil reste accessible, mais sa taille et sa visibilité sont réduites.

## Modèle de données proposé pour Firebase

### Audio — document audios/{audioId}

| Champ | Type | Description |
|---|---|---|
| title | string | Titre de l'audio |
| categoryId | string | Identifiant de la catégorie |
| imageUrl | string | URL de l'image de couverture hébergée sur Cloudinary |
| audioUrl | string | URL du fichier audio hébergé sur Cloudinary |
| durationSeconds | number | Durée en secondes |
| createdAt | timestamp | Date d'ajout |
| updatedAt | timestamp | Date de dernière modification |
| description | string, facultatif | Présentation de l'audio |
| speaker | string, facultatif | Nom de l'orateur |
| published | boolean | Visible par le public ou non |

### Catégorie — categories/{categoryId}

- name : nom de catégorie.
- sortOrder : ordre d'affichage.
- active : catégorie active ou non.

### Guide — meditationGuides/{guideId}

- title : titre.
- month : mois concerné.
- body : texte du guide.
- published : visible ou non.
- createdAt et updatedAt : dates.

Ce modèle est une proposition de départ pour l'étape Firebase, pas une base déjà créée. Valider les index, règles de sécurité, champs obligatoires et stratégie de publication avant production.

## Sécurité et envoi des médias

- Les auditeurs lisent les contenus publiés sans s'authentifier.
- Seul l'administrateur autorisé peut créer, modifier ou supprimer les contenus.
- Ne jamais placer le secret Cloudinary dans l'application mobile.
- Utiliser un upload signé ou un endpoint serveur sécurisé pour envoyer les médias.
- Les règles Firestore doivent être testées avant mise en production.

## Téléchargement et écoute hors connexion

Le prototype doit permettre de télécharger un audio et de le relire sans internet. Pour une version robuste, conserver un index local persistant contenant au minimum : identifiant audio, titre, chemin du fichier, taille et date de téléchargement. Gérer les téléchargements interrompus, les doublons, l'espace disque et la suppression locale. La liste Téléchargés doit lire cet index et ouvrir le fichier local, pas l'URL réseau.

## GitHub Actions et APK

Workflow : .github/workflows/android-apk.yml.

- Déclenchement : push sur main ou lancement manuel.
- Environnement : Ubuntu, Java 17, Flutter stable.
- Étapes : génération plateforme Android, flutter pub get, flutter analyze --no-fatal-infos, flutter build apk --release, publication de l'artifact mimig-android-apk.
- Conservation configurée : 30 jours.

Dernier build terminé avec succès avant les corrections visuelles : run n°26. La correction du 19 décembre 2026 a lancé le run n°28; consulter l'état GitHub Actions avant d'annoncer le résultat ou donner le lien APK.

## Évolutions à planifier plus tard

- Intégrer le fichier du logo officiel MIMIG quand le client l'aura transmis.
- Firebase Core, Firestore et Auth admin.
- Cloudinary avec téléversement sécurisé.
- Gestion complète audio et guides depuis l'admin.
- Favoris persistants.
- Index et lecture hors connexion fiables.
- Notifications, après définition des événements souhaités.
- Tests sur appareils Android réels, gestion des interruptions et lecture en arrière-plan si souhaitée.
- Site internet seulement après l'application, selon la priorité décidée.
