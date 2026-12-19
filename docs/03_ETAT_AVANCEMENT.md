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

## Mise à jour du 19 décembre 2026 — accueil refait et vérification Android

Le client confirme avoir testé le lien GitHub Pages sur son téléphone Android et que le site s'ouvre et s'affiche.

- Page d'accueil refaite selon la maquette, avec priorité Android-first et mobile-first.
- Vrai logo officiel transmis en image intégré au header, au footer et en favicon (format WebP léger, image complète non recadrée).
- Quatre activités en cartes : Enseignement de la Parole, Louange et Adoration, Jeûne et Prière, Communion Fraternelle.
- Photos d'exemple Unsplash optimisées par paramètres de taille/qualité; elles ne sont pas des photos du ministère et doivent être remplacées par les photos du client. Références dans site/PHOTOS-DEMO.md.
- Zone Guides en fond noir avec trois couvertures de livres illustratives et bouton d'ouverture des guides existants.
- Horaires visibles : jeudi 16h00–18h00 et vendredi 12h00–13h00, localisation Bangui, RCA.
- Footer noir avec logo officiel et liens Nous contacter, Faire un don, Guides de méditation et Facebook (lien provisoire tant que l'URL exacte n'est pas fournie).
- Bouton WhatsApp flottant sur les pages, liens WhatsApp et Appeler conservés, boutons de copie des dons conservés.
- Menu tactile avec fermeture par sélection d'un lien, clic hors menu et touche Échap.
- Métadonnées Open Graph/Twitter actualisées avec le nom, la description et le logo officiel. Aperçu WhatsApp non encore vérifié dans l'application WhatsApp.
- Les pages Présentation, Activités, Guides, Horaires, Contacts et Dons sont conservées.
- Les textes de guides restent des exemples; les couvertures sont des illustrations de présentation.
- Aucun fichier Flutter modifié. Aucun secret ajouté au dépôt public.

### Éléments manquants

1. Vraies photos du ministère (remplacer les photos Unsplash d'exemple).
2. Lien exact de la page Facebook professionnelle.
3. Textes officiels des guides de méditation.
4. Adresse précise du lieu de rencontre à Bangui.

### Publication

Le commit de refonte déclenche automatiquement le workflow GitHub Pages. Vérifier que le dernier run se termine avec succès avant de demander au client de recharger le site sur son Android.


## Publication de la refonte — 19 décembre 2026

Le workflow `Publish MIMIG website`, run **50491107608**, a terminé avec le statut **completed / success**. Les étapes de configuration Pages, préparation de l'artifact et publication ont toutes réussi. GitHub Actions confirme donc le nouveau déploiement du dossier `site/`.

L'outil de navigation externe ne parvient toujours pas à ouvrir le domaine GitHub Pages; cette limite ne démontre pas que le site est indisponible. Le client a confirmé que la version précédente s'affichait sur Android. La nouvelle version doit maintenant être rechargée et vérifiée sur le téléphone du client.
