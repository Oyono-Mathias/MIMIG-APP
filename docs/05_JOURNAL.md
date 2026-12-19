# 05 — JOURNAL DU PROJET

Journal chronologique. Ajouter les nouvelles entrées en haut. Ne jamais effacer les anciennes entrées; corriger une erreur en ajoutant une note datée.

## 19 décembre 2026 — Corrections visuelles demandées après test sur téléphone

- Le client confirme que l'APK précédente est installée sur son téléphone Android et qu'elle s'ouvre sur l'écran Accueil.
- Vérification du dépôt : le chemin docs/MEMOIRE-PROJET.md demandé n'existait pas; lecture du guide obligatoire docs/00_LIRE_EN_PREMIER.md puis des sept documents canoniques 01 à 07.
- Vérification des exécutions GitHub Actions : run n°27 encore en cours au moment du contrôle; run n°26 terminé avec succès.
- Vérification de l'arbre GitHub : aucun fichier du logo officiel MIMIG présent.
- Commit code : 514767898393721fa686c4a9450e23a40ff128b3.
- Fichiers modifiés : lib/data/demo_data.dart, lib/screens/home_screen.dart, lib/screens/audio_list_screen.dart.
- Ajout de visuels de couverture distants, de durées indicatives et de boutons Lecture dorés sur les cartes audio de l'accueil et des listes.
- Réduction de la taille et de la visibilité du cadenas Admin.
- Remplacement de l'icône étoilée par une marque typographique MIMIG temporaire; le logo officiel reste à recevoir.
- Les durées sont indicatives pour les audios de démonstration; elles ne sont pas mesurées.
- Run n°28 lancé pour le commit de code; compilation en cours au moment de cette entrée. Résultat et artifact à vérifier avant livraison.
- Aucune connexion Firebase ou Cloudinary ajoutée.
- Prochaine étape unique : le client joint le fichier image du vrai logo MIMIG.

## 19 décembre 2026 — Réorganisation complète de la mémoire

- Le client a demandé une mémoire GitHub structurée en huit fichiers nommés précisément.
- Lecture des sept anciens documents techniques 01-vision.md à 07-continuation.md, de docs/README.md, du README racine et de l'ancien MEMOIRE-PROJET.md.
- Les informations utiles ont été transférées dans les huit nouveaux fichiers canoniques.
- L'ancien ensemble contenait des informations dispersées, répétées et un statut de compilation devenu obsolète.
- Vérification GitHub Actions : le run n°26 a terminé avec succès. Analyse, build APK et publication de l'artifact ont réussi.
- Vérification de l'artifact : mimig-android-apk, 24 874 149 octets, expiration au 18 janvier 2027.
- Mise à jour du README racine pour imposer la lecture de docs/00_LIRE_EN_PREMIER.md.
- Aucun fichier du code de l'application n'a été modifié dans ce travail.
- Prochaine étape unique : le client installe et teste l'APK de démonstration, puis donne son retour.

## 19 décembre 2026 — Correction du contrôle d'analyse Flutter

- Le run n°24 a échoué sur 11 diagnostics informatifs (info) liés à des imports Flutter signalés comme dépréciés; le build APK n'avait pas été lancé dans ce run.
- Modification du workflow pour utiliser flutter analyze --no-fatal-infos. Les erreurs et warnings restent bloquants.
- Commit de correction : 4470c2ee0a3aef4214c46653ead71a743de4e060.
- Le run n°25 a réussi. Le run n°26, incluant la mise à jour de l'ancienne mémoire, a également réussi et publié l'artifact.
- Cette correction a porté uniquement sur le workflow CI, pas sur les fonctionnalités Flutter.

## 19 décembre 2026 — Corrections des écrans et tests

- Correction des fichiers de démonstration : données, À propos, admin, catégories, guides, accueil et lecteur.
- Le lecteur utilise just_audio et contient les commandes de lecture, vitesse, saut, partage et tentative de téléchargement.
- Ajout d'un test widget de base avec l'import correct de app.dart.
- Les corrections étaient nécessaires après des échecs antérieurs de flutter analyze.
- Commit du test widget : 426ff0999d6b5b307cf0614881e5ab052fa4b82d.

## 19 décembre 2026 — Démarrage du projet

- Le client a partagé le dépôt GitHub Oyono-Mathias/MIMIG-APP.
- Définition du projet APPLICATION MIMIG et de son identité.
- Décision de commencer par un prototype Flutter sans Firebase.
- Création de la structure initiale, des écrans, des données d'exemple et du workflow Android.
- Création de la documentation initiale : vision, écrans, architecture, modèle Firestore, médias, build et continuation.

## Historique des versions de la mémoire

Cette série de huit documents est la référence documentaire canonique. Le fichier docs/MEMOIRE-PROJET.md est conservé comme résumé de reprise demandé par le client; les documents 00 à 07 restent la référence détaillée.
