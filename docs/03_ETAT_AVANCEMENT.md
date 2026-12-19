# 03 — ÉTAT D'AVANCEMENT

**Dernière mise à jour : 19 décembre 2026 (Bangui, UTC+1).**  
Dépôt : Oyono-Mathias/MIMIG-APP — branche main.

## Décision du client

Le site internet passe avant l'application. La page Facebook professionnelle est déjà créée. Le client a demandé un site et une page pro, mais n'a pas confirmé les audios. L'application Flutter existante est mise en pause, conservée dans le dépôt et ne doit pas être effacée.

## Site internet créé dans site/

- 7 pages HTML : accueil, présentation, activités, guides, horaires et lieu, contacts, dons.
- CSS responsive avec priorité aux téléphones, palette noir/blanc/doré.
- JavaScript simple : menu mobile, copie des numéros de dons et messages de confirmation.
- Guides de méditation : deux textes de démonstration clairement marqués EXEMPLE.
- Contacts : boutons Appeler, WhatsApp et e-mail.
- Bouton Facebook visible, en attente du lien exact de la page professionnelle.
- Métadonnées de partage Open Graph et Twitter, sitemap.xml, robots.txt et .nojekyll.
- Logo provisoire typographique et visuel de partage provisoire; ils ne sont pas le logo officiel.
- Aucun Firebase, Cloudinary ou Flutter Web.

## Publication publique — NON EFFECTUÉE

Le dépôt est actuellement privé. GitHub Free permet Pages pour les dépôts publics; un dépôt privé demande un plan compatible. Je n'ai pas modifié la visibilité du dépôt, car cela exposerait aussi le code Flutter et les documents privés du projet.

Le workflow .github/workflows/publish-site.yml est ajouté avec déclenchement manuel uniquement. Il ne doit pas être lancé tant que l'accès GitHub Pages n'est pas confirmé. Le site n'a donc pas encore de lien public vérifié.

Lien attendu si Pages est activé : https://oyono-mathias.github.io/MIMIG-APP/  
Ce lien est une adresse prévue, pas encore un site publié ni testé.

## Fichiers créés

- site/index.html
- site/presentation.html
- site/activites.html
- site/guides.html
- site/horaires.html
- site/contacts.html
- site/dons.html
- site/styles.css
- site/script.js
- site/assets/logo-mimig-provisoire.svg
- site/assets/partage-mimig.svg
- site/.nojekyll
- site/robots.txt
- site/sitemap.xml
- .github/workflows/publish-site.yml

## Fichiers de l'application Flutter

Aucun fichier de l'application Flutter n'a été modifié pour créer le site. Le mobile reste en pause.

## Problèmes restants

1. Confirmer la possibilité d'utiliser GitHub Pages avec le dépôt privé ou autoriser explicitement le passage du dépôt en public.
2. Recevoir le vrai logo MIMIG.
3. Recevoir le lien exact de la page Facebook professionnelle.
4. Recevoir les photos officielles.
5. Recevoir les vrais textes des guides de méditation.
6. Confirmer l'adresse précise du lieu de rencontre.
7. Valider la présentation institutionnelle provisoire.

## Tests et publication

- Vérification de la présence des fichiers dans GitHub : effectuée après commit.
- Aucun test navigateur mobile réel n'a encore été effectué.
- GitHub Pages non activé et aucun déploiement public vérifié.
- Ne pas présenter le lien attendu comme disponible tant que le déploiement n'a pas réussi.

## Prochaine étape unique

Le client confirme s'il dispose d'un plan GitHub compatible avec Pages pour un dépôt privé, ou s'il autorise explicitement à rendre le dépôt public. Ne pas changer la visibilité sans son accord.
