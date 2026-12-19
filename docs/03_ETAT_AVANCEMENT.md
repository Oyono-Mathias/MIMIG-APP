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

## Publication GitHub Pages — BLOQUÉE AVANT ACTIVATION

Le workflow .github/workflows/publish-site.yml déclenche un déploiement sur push vers main lorsque site/** ou le workflow lui-même change; le déclenchement manuel reste disponible. Seul le dossier site/ est envoyé à GitHub Pages.

Premier run Pages n°1, ID 50488241967 : échec à l'étape Configurer GitHub Pages, car le site Pages n'était pas activé (404 Not Found). Après ajout de enablement: true, run ID 50488350053 : échec car le jeton GitHub Actions n'a pas le droit de créer le site Pages (Resource not accessible by integration).

La permission Pages: write dans le workflow ne suffit pas pour créer le site Pages depuis cette intégration. Le propriétaire du dépôt doit activer la source dans GitHub : Settings > Pages > Build and deployment > Source > GitHub Actions. Ensuite, relancer le workflow et vérifier l'adresse.

URL visée : https://oyono-mathias.github.io/MIMIG-APP/ — elle n'est PAS en ligne ni vérifiée. Ne pas la présenter comme fonctionnelle.

## Éléments manquants

1. Vrai logo officiel MIMIG.
2. Photos officielles.
3. Lien exact de la page Facebook professionnelle.
4. Vrais textes des guides de méditation.
5. Adresse précise du lieu à Bangui.
6. Validation de la présentation institutionnelle.

## Prochaine étape unique

Le propriétaire active GitHub Pages dans Settings > Pages en choisissant GitHub Actions comme source. Ensuite seulement, relancer le workflow et vérifier l'ouverture du site sur téléphone.