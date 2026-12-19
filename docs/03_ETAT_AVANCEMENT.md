# 03 — ÉTAT D'AVANCEMENT

**Dernière mise à jour : 19 décembre 2026 (Bangui, UTC+1).**  
Dépôt : Oyono-Mathias/MIMIG-APP — branche main.

Cet état correspond aux vérifications réellement faites sur GitHub à la date ci-dessus. Toute IA qui reprend doit contrôler les derniers commits et workflows avant de le considérer comme actuel.

## Déjà présent dans le dépôt

- Structure Flutter : lib/main.dart, lib/app.dart, lib/data/demo_data.dart.
- Écrans : accueil, catégories, liste/recherche, lecteur, guides, favoris, téléchargés, À propos et admin.
- Données de démonstration pour les audios et catégories.
- Lecteur basé sur just_audio; commandes de lecture, vitesse, saut, partage et tentative de téléchargement présentes dans le code.
- Documentation du projet et workflow Android dans GitHub Actions.
- Test widget de base présent.
- Les fichiers Android sont générés dans le workflow par flutter create.

## Build Android — résultat vérifié

**Réussi.**

- Workflow : Android APK.
- Run : n°26.
- Lien : https://github.com/Oyono-Mathias/MIMIG-APP/actions/runs/50465602226
- Commit testé : d28c5184a504646a9f417fad86786604d6c12e2e.
- Conclusion GitHub : success.
- Étapes vérifiées : Flutter installé, génération Android, pub get, analyse Flutter, build APK release et upload artifact — toutes réussies.
- Artifact : mimig-android-apk, présent, taille 24 874 149 octets.
- Expiration affichée par GitHub : 18 janvier 2027.
- Pour télécharger : ouvrir le run, descendre à Artifacts, puis choisir mimig-android-apk. L'archive contient l'APK release.

Le run n°25 est également terminé avec succès. Le run n°26 est la référence retenue car il correspond au commit de la précédente mise à jour documentaire.

## Ce qui n'est pas encore réalisé ou confirmé

- Firebase n'est pas connecté.
- Firestore et Firebase Authentication ne sont pas configurés.
- Cloudinary n'est pas connecté.
- L'authentification et le CRUD admin sont une maquette, pas un service sécurisé opérationnel.
- Les contenus sont des données de démonstration, pas les audios officiels du ministère.
- La persistance réelle des favoris n'est pas confirmée.
- La liste et l'écoute des téléchargements locaux hors ligne ne sont pas confirmées comme complètes.
- Le téléchargement doit être testé sur un téléphone Android réel.
- Le comportement audio en arrière-plan et écran verrouillé n'est pas confirmé.
- Les notifications ne sont pas définies ni intégrées.
- Les tests widget ne remplacent pas les essais fonctionnels sur appareil.
- Le logo officiel et les informations de contact général restent à confirmer.

## Résumé par domaine

| Domaine | État |
|---|---|
| Prototype Flutter / écrans | Présents, à tester sur téléphone |
| Lecteur audio | Code présent, test réel restant |
| Guides / favoris / téléchargés | Démonstration ou fonctions à compléter |
| Admin | Maquette seulement |
| Firebase / Cloudinary | Pas commencé |
| Notifications | À définir |
| GitHub Actions | Fonctionne pour produire l'artifact |
| APK de test | Artifact confirmé au run n°26 |
| Site internet | Reporté après l'application |
