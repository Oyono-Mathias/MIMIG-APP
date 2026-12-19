# 03 — ÉTAT D'AVANCEMENT

**Dernière mise à jour : 19 décembre 2026 (Bangui, UTC+1).**  
Dépôt : Oyono-Mathias/MIMIG-APP — branche main.

## Retour du client sur le téléphone

Le client confirme que l'APK précédente est installée sur son téléphone Android et qu'elle s'ouvre. Il voit l'écran Accueil avec le nom MIMIG, le nom complet du ministère, la devise, Bangui / République centrafricaine, les nouveaux audios et la navigation du bas. Ce retour est un test réel rapporté par le client; il ne remplace pas encore le test de la nouvelle version.

## Corrections de cette version

Commit de code : 514767898393721fa686c4a9450e23a40ff128b3.

- Les cartes des audios sur l'accueil et dans les listes affichent maintenant une image de couverture, le titre, la catégorie ou la durée indicative, et un bouton Lecture doré.
- Les images de démonstration utilisent des liens d'images distants; une image de remplacement s'affiche si le chargement échoue.
- Les durées affichées sont des estimations de démonstration (préfixe ≈), pas des durées mesurées des fichiers audio.
- Le cadenas Admin est plus petit et moins visible.
- Le symbole étoilé de la bannière a été remplacé par une marque typographique temporaire « MIMIG ». Ce n'est pas le logo officiel.

## Logo officiel — bloquant

Le dépôt ne contient aucun fichier de logo exploitable (PNG, JPG, SVG ou WebP). Le vrai logo ne peut donc pas encore être intégré. Le client doit joindre ici l'image officielle depuis son téléphone, de préférence en PNG transparent et de bonne qualité. La marque typographique affichée reste provisoire.

## Compilation GitHub Actions

- Run n°26 : **réussi**, commit d28c5184a504646a9f417fad86786604d6c12e2e. Artifact mimig-android-apk publié.
- Run n°27 : mise à jour documentaire précédente, encore en cours lors de la vérification du 19 décembre 2026.
- Run n°28 : compilation de ce commit de correction, encore en cours lors de cette mise à jour documentaire. Résultat final à confirmer avant livraison du nouvel APK.
- Run n°28 : https://github.com/Oyono-Mathias/MIMIG-APP/actions/runs/50474748602

Ne pas annoncer la nouvelle compilation comme réussie tant que GitHub Actions n'affiche pas success et que l'artifact n'est pas présent.

## Fichiers de code touchés

- lib/data/demo_data.dart
- lib/screens/home_screen.dart
- lib/screens/audio_list_screen.dart

## Ce qui reste à faire / limites connues

- Intégrer le vrai logo officiel après réception du fichier.
- Les images des audios de démonstration nécessitent une connexion internet; vérifier les liens sur téléphone.
- Les durées sont indicatives et devront être remplacées par les durées exactes des vrais audios.
- Firebase, Firestore et Firebase Authentication ne sont pas connectés.
- Cloudinary n'est pas connecté.
- L'administration reste une maquette.
- Les contenus sont des exemples, pas les audios officiels MIMIG.
- La persistance des favoris et l'écoute hors connexion complète restent à vérifier.
- La lecture en arrière-plan et écran verrouillé n'est pas confirmée.
- Les tests automatisés ne remplacent pas les essais de la nouvelle APK sur le téléphone.

## Résumé par domaine

| Domaine | État |
|---|---|
| Prototype Flutter / écrans | Présents; APK précédente installée et ouverte selon le client |
| Cartes audio avec image, durée et lecture | Code ajouté; build n°28 en cours |
| Logo officiel | En attente du fichier du ministère |
| Cadenas Admin discret | Code corrigé; build n°28 en cours |
| Lecteur audio | Code présent; validation sur nouvelle APK à faire |
| Admin réel | Maquette seulement |
| Firebase / Cloudinary | Pas commencé |
| Hors ligne / favoris | À tester et compléter |
| GitHub Actions | Workflow actif |
| Site internet | Reporté après l'application |

## Prochaine étape unique

Le client envoie le fichier du vrai logo MIMIG dans la conversation pour que je puisse remplacer la marque provisoire par le logo officiel.
