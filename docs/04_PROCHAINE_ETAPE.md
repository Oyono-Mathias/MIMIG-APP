# 04 — PROCHAINE ÉTAPE UNIQUE

## Étape suivante : faire tester le prototype APK par le client

Ne pas commencer une nouvelle fonctionnalité et ne pas connecter Firebase pendant cette étape.

### Ce qu'il faut faire

1. Ouvrir le run GitHub Actions n°26 : https://github.com/Oyono-Mathias/MIMIG-APP/actions/runs/50465602226
2. Dans la section Artifacts, télécharger mimig-android-apk.
3. Extraire l'archive sur le téléphone Android et installer l'APK.
4. Tester les écrans principaux et écouter l'audio de démonstration.
5. Envoyer les problèmes observés ou confirmer que le prototype peut passer à la suite.

### Comment saura-t-on que c'est terminé ?

Le client aura installé l'application sur son téléphone, testé le parcours principal (accueil → catégorie → audio → lecteur) et donné son retour. Le résultat du test sera ajouté au journal et à l'état d'avancement.

### Important

L'APK a été généré par GitHub Actions, mais cela ne prouve pas à lui seul que toutes les fonctions marchent sur un vrai téléphone. Ne pas commencer l'étape 2 (Firebase/Cloudinary) sans validation du client.
