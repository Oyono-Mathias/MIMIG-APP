# 03 — ÉTAT D'AVANCEMENT

**Dernière mise à jour : 19 décembre 2026 (Bangui, UTC+1).**
Dépôt : Oyono-Mathias/MIMIG-APP — branche main — public par décision du client.

## Décision du client

Le client a lui-même rendu public le dépôt unique MIMIG-APP pour tester gratuitement GitHub Pages. Il sait que si le dépôt redevient privé, le site gratuit sera coupé. Avant livraison, décider si le dépôt reste public, si le site est déplacé vers un autre hébergement, ou si un nom de site propre au client est configuré. Aucun nouveau dépôt ne doit être créé. Ne jamais ajouter de mot de passe, clé privée, jeton ou secret au dépôt public.

L'application Flutter reste en pause, conservée dans le dépôt. Aucun code Flutter n'a été modifié pendant cette opération.

## Site internet créé dans site/

- Sept pages HTML : accueil, présentation, activités, guides, horaires et lieu, contacts, dons.
- CSS responsive mobile-first, palette noir/blanc/doré.
- JavaScript simple pour le menu et la copie des numéros de dons.
- Deux guides de démonstration marqués EXEMPLE.
- Contacts téléphone, WhatsApp et e-mail; bouton Facebook en attente du lien exact.
- Logo typographique provisoire et image sociale provisoire.
- Sitemap, robots.txt et .nojekyll.
- Pas de Firebase, Cloudinary ni Flutter Web.

## Publication GitHub Pages — DÉPLOIEMENT RÉUSSI, URL EXTERNE NON CONFIRMÉE

Le client a activé lui-même GitHub Pages dans Settings > Pages > Build and deployment > Source > GitHub Actions, puis GitHub a confirmé « GitHub Pages source saved ».

Le workflow .github/workflows/publish-site.yml a été relancé avec la tentative 2 du run 50488350053. Résultat GitHub Actions : completed / success le 19 décembre 2026. Les étapes Configurer GitHub Pages, Préparer le site et Publier le site ont réussi. Le journal de déploiement indique « Reported success! » et donne l'URL de destination https://oyono-mathias.github.io/MIMIG-APP/ . Seul le dossier site/ a été publié.

Limite de vérification : l'outil de navigation externe utilisé ici renvoie « URL is not accessible via this tool » et l'environnement de test réseau ne résout pas le domaine. Cela ne prouve pas que le site est hors ligne, mais je ne peux pas confirmer moi-même une réponse HTTP 200 ni l'affichage réel dans un navigateur. Par conséquent, le lien n'est pas encore certifié comme ouvrant publiquement.

Lien de destination déclaré par GitHub, en attente de test navigateur : https://oyono-mathias.github.io/MIMIG-APP/

## Éléments manquants

1. Vrai logo officiel MIMIG.
2. Photos officielles.
3. Lien exact de la page Facebook professionnelle.
4. Vrais textes des guides de méditation.
5. Adresse précise du lieu à Bangui.
6. Validation de la présentation institutionnelle.

## Prochaine étape unique

Ouvrir l'adresse de destination sur un téléphone Android connecté à Internet et confirmer si la page d'accueil s'affiche. Si elle ne s'ouvre pas, relever le message affiché et corriger le problème avant de déclarer le lien vérifié.