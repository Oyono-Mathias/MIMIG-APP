# 07 — DOCUMENTATION TECHNIQUE

## Architecture globale et priorité

Le dépôt contient deux parties distinctes :
- site/ : site institutionnel prioritaire, statique, en HTML/CSS/JavaScript simple.
- lib/, pubspec.yaml, test/ : application Flutter Android existante, mise en pause. Ne pas modifier son code pendant le chantier du site.

Le site n'est pas en Flutter Web. Aucun Firebase ni Cloudinary pour le site.

## Site statique

### Structure créée

site/
  index.html
  presentation.html
  activites.html
  guides.html
  horaires.html
  contacts.html
  dons.html
  styles.css
  script.js
  .nojekyll
  robots.txt
  sitemap.xml
  assets/
    logo-mimig-provisoire.svg
    partage-mimig.svg

.github/workflows/
  android-apk.yml
  publish-site.yml

### Fonctions

- Navigation entre sept pages.
- Menu adapté au mobile.
- Mise en page responsive et palette noir, blanc et doré.
- Boutons Appeler (tel:), WhatsApp (wa.me) et e-mail (mailto:).
- Boutons de copie pour chaque numéro de don via JavaScript.
- Deux guides de démonstration avec balise EXEMPLE et lecture dépliable via HTML details/summary.
- Métadonnées Open Graph et Twitter pour les partages, titre, description et image de partage provisoire.
- Sitemap XML, robots.txt et .nojekyll.
- Aucun framework JavaScript, aucune dépendance distante obligatoire et aucun backend.

### Éléments provisoires

- Le fichier logo-mimig-provisoire.svg est un emblème typographique de remplacement, pas le logo officiel.
- partage-mimig.svg est une image sociale provisoire. Pour une compatibilité maximale des aperçus WhatsApp/Facebook, remplacer par une image officielle PNG/JPG lorsque le client en transmet une.
- Le bouton Facebook est visible mais ne mène pas encore à la page, car le lien exact n'a pas été fourni.
- Les deux guides sont des textes EXEMPLE, non des textes validés du ministère.
- Les images/photos officielles ne sont pas encore fournies; le site privilégie pour le moment un design graphique léger plutôt que des photos inventées.
- L'adresse précise du lieu de rencontre reste à communiquer.

## GitHub Pages

URL de projet prévue : https://oyono-mathias.github.io/MIMIG-APP/

Le dépôt a été vérifié privé. GitHub Free offre Pages pour les dépôts publics; un dépôt privé demande un plan compatible (par exemple GitHub Pro). La publication Pages est publique sur le web même si le dépôt source reste privé, lorsque le plan le permet.

Ne pas modifier la visibilité du dépôt sans autorisation explicite. Le workflow .github/workflows/publish-site.yml utilise workflow_dispatch seulement, avec actions/configure-pages, upload-pages-artifact et deploy-pages. Ne pas lancer avant confirmation de l'éligibilité et de l'autorisation.

Documentation GitHub : https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Application Flutter — mise en pause

- Flutter/Dart; source actuelle dans lib/.
- Prototype audio avec just_audio.
- Firestore/Auth et Cloudinary étaient prévus pour une étape future mais ne sont pas branchés.
- Le client n'ayant pas confirmé le besoin audio, ne pas continuer cette application avant d'avoir terminé le site et reçu une confirmation.
- Ne pas supprimer les fichiers Flutter existants.

## GitHub Actions

- .github/workflows/android-apk.yml : ancien workflow Android conservé; ne pas modifier pendant la création du site.
- .github/workflows/publish-site.yml : workflow Pages manuel, non encore exécuté ni validé.
- Ne jamais annoncer un site en ligne tant que le workflow n'a pas réussi et que l'URL publique n'a pas été testée.

## Évolutions après publication

1. Ajouter le vrai logo, les photos et le lien Facebook.
2. Remplacer les guides EXEMPLE par les vrais textes.
3. Valider la présentation officielle et l'adresse.
4. Demander au client s'il confirme le besoin d'audios.
5. Reprendre ensuite l'application Android selon le périmètre confirmé.
