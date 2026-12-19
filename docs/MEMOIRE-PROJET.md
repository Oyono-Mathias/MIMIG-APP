# MÉMOIRE DU PROJET MIMIG — DOCUMENT DE REPRISE

**Mise à jour : 19 décembre 2026**  
**Dépôt :** https://github.com/Oyono-Mathias/MIMIG-APP  
**Branche :** main

> Avant de travailler, lire docs/00_LIRE_EN_PREMIER.md, puis les documents docs/01 à docs/07 dans l'ordre. Ce fichier est un résumé de reprise; les huit documents canoniques restent la documentation détaillée.

## Identité et objectif

APPLICATION MIMIG — Mission Internationale des Modèles d'Impact des Générations.  
Devise : « Construire, Impacter, Transformer les Générations ».  
Bangui, République centrafricaine. Couleurs : noir, blanc et doré.

Application Android Flutter pour écouter des audios chrétiens et lire des guides de méditation. Les auditeurs n'ont pas de compte. Un seul compte administrateur est prévu. Firestore sera utilisé pour les données et Cloudinary pour les images et audios. **Firebase et Cloudinary ne sont pas encore branchés.**

## Retour du client sur téléphone

Le client confirme que l'APK précédente est installée sur son téléphone et qu'elle s'ouvre. Il voit l'écran Accueil et les éléments principaux de présentation/navigation. C'est un test réel rapporté par le client.

## Corrections visuelles du 19 décembre 2026

Commit du code : 514767898393721fa686c4a9450e23a40ff128b3.

- Cartes des audios sur l'accueil et dans les listes : ajout d'une image de couverture, d'une durée indicative et d'un bouton Lecture doré.
- Cadenas Admin : réduit et rendu plus discret.
- Bannière : les étoiles ont été remplacées par une marque typographique temporaire « MIMIG ».
- Le logo officiel n'est pas présent dans le dépôt. Il faut que le client envoie le fichier image dans la conversation depuis son téléphone (PNG transparent conseillé, JPG accepté). Ne pas présenter la marque temporaire comme le vrai logo.
- Les images de démonstration sont des liens distants; elles nécessitent internet. Les durées marquées « ≈ » sont estimatives et non mesurées.

### Fichiers de code modifiés

- lib/data/demo_data.dart
- lib/screens/home_screen.dart
- lib/screens/audio_list_screen.dart

## Résultat des compilations GitHub Actions

- Run n°26 : terminé avec succès; artifact mimig-android-apk publié.
- Run n°27 : encore en cours lors de la vérification du 19 décembre 2026.
- Run n°28 : compilation du commit de correction, en cours lors de cette mise à jour. Résultat à confirmer avant de remettre le nouvel APK.
- Lien du run n°28 : https://github.com/Oyono-Mathias/MIMIG-APP/actions/runs/50474748602

Ne jamais dire que le run n°28 a réussi avant de voir conclusion=success et l'artifact mimig-android-apk.

## Problèmes restants

1. Le logo officiel manque et doit être envoyé par le client.
2. Les images et durées sont temporaires pour les contenus de démonstration.
3. Les contenus officiels du ministère ne sont pas encore chargés.
4. Firebase, Firestore, Authentication et Cloudinary ne sont pas connectés.
5. L'espace Admin reste une maquette.
6. Les favoris persistants et le téléchargement/écoute hors connexion doivent être testés et complétés.
7. La lecture en arrière-plan et écran verrouillé n'est pas confirmée.

## Prochaine étape unique

Le client joint le vrai logo MIMIG dans cette conversation. Ensuite, remplacer la marque temporaire et reconstruire l'APK. Ne pas commencer Firebase avant validation explicite.
