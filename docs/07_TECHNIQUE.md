## version 60 — Publication hors ligne de l'espace client (21 décembre 2026)

### Cache et authentification
- site/client.js enregistre ./sw.js. site/sw.js versionne le cache mimig-pwa-v60 et ajoute espace-client.html, client.css?v=59, client.js?v=59 et styles.css?v=40 au shell. La navigation vers espace-client.html est réseau-prioritaire et met la page en cache; si le réseau échoue, le cache de page est servi. Les stratégies publiques précédentes restent inchangées.
- Firebase Auth continue d'utiliser la persistance locale du SDK. Un compte doit avoir réussi une première connexion en ligne sur l'appareil. Au redémarrage hors ligne, le tableau de bord s'affiche uniquement si Firebase restaure un currentUser dont l'e-mail est l'un des deux administrateurs.

### IndexedDB
- Base mimig-admin-publications-v1, version 1; store publications, clé primaire id.
- Enregistrement : {id,type,status,payload,fileBlob,media,state,error,createdLocal,adminEmail}. fileBlob contient l'image/couverture, media contient les métadonnées Cloudinary après upload.
- Les nouvelles créations (pas les modifications) sont mises en file avant toute tentative réseau. Les types sont guides, announcements, photos. Les formulaires brouillon et publié utilisent le même flux durable.
- États : pending et sending. Au démarrage d'une synchronisation, un ancien sending est repris. Après erreur, state redevient pending, error conserve le message en français.

### Synchronisation et idempotence
- Déclencheurs : événement online, focus de fenêtre, retour à visibilité, restauration de session.
- Les images sont envoyées par uploadPhotoToCloudinary(file, stableId). Le Worker vérifie Firebase ID token et compte admin, valide le format de l'identifiant et signe folder=mimig/photos, public_id=stableId, overwrite=true et timestamp. Le secret Cloudinary demeure exclusivement dans les bindings secrets Cloudflare.
- Le formulaire Cloudinary reçoit public_id et overwrite signés. Le même identifiant de ressource est réutilisé après interruption; l'asset est remplacé plutôt que dupliqué. L'upload terminé est écrit dans IndexedDB avant Firestore.
- Firestore reçoit setDoc(doc(db, collection, uuid), data); uuid est le même ID que l'entrée locale. Les dates des annonces sont converties en Timestamp. La file locale n'est supprimée qu'après succès de setDoc.
- Une reprise après succès Firestore mais avant suppression locale réécrit le même document. Une reprise après upload mais avant écriture du résultat local réutilise le même public_id Cloudinary.

### Interface et limites
- Les listes Guides, Annonces et Photos fusionnent les documents Firestore chargés avec les éléments locaux en attente. Badge doré « En attente de connexion » ou « Publication en cours… »; erreur lisible conservée; bouton Annuler la publication disponible hors état sending.
- Les éditions et suppressions de contenus déjà en ligne utilisent toujours les opérations réseau existantes.
- Comptes admin : oyonomathias@gmail.com et mimigmission@gmail.com. Les règles Firestore ne changent pas; elles restent celles de docs/REGLES_FIRESTORE_ACTUELLES.txt.
- Fichiers : site/client.js, site/client.css, site/espace-client.html, site/sw.js, worker/mimig-photo-signature.js.
- Statut : code écrit; tests workflow, déploiement du Worker via Workers Builds et test réel Android en mode avion à confirmer.

## ÉTAT TECHNIQUE CONFIRMÉ — 20 décembre 2026 : tests fonctionnels réels

Le propriétaire confirme que les tests réels Android sont terminés et réussis :
- Guides : brouillon privé, publication publique, suppression.
- Annonces : brouillon privé, publication sur l'accueil dans la période définie, suppression.
- Photos : upload depuis le téléphone via Firebase ID token, Worker Cloudflare mimig-photo-signature, signature Cloudinary et envoi direct; brouillon privé; publication dans site/photos.html; suppression du document Firestore et disparition de la galerie.
- Règles Firestore publiées : lecture visiteur uniquement des contenus publiés dans guides, announcements, photos; création, modification et suppression réservées à oyonomathias@gmail.com.

L'e-mail autorisé est un compte de test et doit être remplacé plus tard par l'adresse confirmée du client final. Ne pas modifier cette autorisation avant confirmation.

**Limite de suppression :** le code retire le document Firestore et la photo n'est plus visible sur le site, mais le fichier image correspondant reste dans Cloudinary. Un nettoyage des fichiers orphelins Cloudinary devra être conçu ultérieurement. La suppression Cloudinary effective n'est donc pas validée.

Les règles Firestore ont été publiées par le propriétaire. La documentation de leur contenu demeure dans docs/REGLES_FIRESTORE_ACTUELLES.txt. Aucun code du site n'a été changé lors de cette mise à jour de mémoire.

---

## 20 décembre 2026 — Architecture Photos effectivement implémentée

### Cloudflare Worker

`worker/mimig-photo-signature.js` vérifie la signature RS256 du Firebase ID token avec les clés publiques Google, les claims du projet et l'adresse exacte `oyonomathias@gmail.com`. L'action par défaut signe les paramètres `folder=mimig/photos` et `timestamp`. L'action `destroy` accepte uniquement un `public_id` commençant par `mimig/photos/` et signe `public_id` + `timestamp`. Le navigateur ne reçoit jamais le secret Cloudinary; le Worker ne reçoit jamais le fichier image. CORS autorise l'origine GitHub Pages du site MIMIG.

Les valeurs publiques `FIREBASE_PROJECT_ID`, `CLOUDINARY_CLOUD_NAME` et `CLOUDINARY_API_KEY` sont déclarées dans `[vars]` de `wrangler.toml` afin que chaque déploiement Workers Builds les conserve. `CLOUDINARY_API_SECRET` reste uniquement comme binding secret dans Cloudflare. Les quatre bindings Production ont été vérifiés par nom et type; ne jamais inspecter la valeur du secret.

### Formulaire administrateur

`site/espace-client.html` contient `#photo-form` et `#photo-list`. `site/client.js` demande un jeton via `auth.currentUser.getIdToken()`, appelle le Worker, puis envoie le fichier directement à `https://api.cloudinary.com/v1_1/{cloud}/image/upload`. Les images de plus de 10 Mo ou non JPG/PNG/WebP sont refusées. Si possible, le navigateur réduit la plus grande dimension à 1600 px et encode en WebP qualité 0,82; si le navigateur ne peut pas le faire, le fichier d'origine est envoyé. En cas d'édition, l'image existante est conservée si aucun nouveau fichier n'est choisi. Une nouvelle image remplace l'ancienne après sauvegarde Firestore.

### Modèle Firestore `photos/{photoId}`

- `title` : string obligatoire.
- `description` : string facultative (vide si absente).
- `category` : string obligatoire.
- `imageUrl` : URL Cloudinary d'origine.
- `optimizedUrl` : URL de livraison Cloudinary `f_auto,q_auto,w_1000,c_limit`.
- `publicId` : identifiant Cloudinary utilisé pour suppression signée.
- `bytes`, `width`, `height`, `format` : métadonnées du fichier.
- `status` : `draft` ou `published`.
- `createdAt`, `updatedAt`, `publishedAt` : timestamps.

Les pages publiques ne chargent que `status == 'published'`. `site/photos.html` utilise `site/photos.js`, affiche les images avec `loading="lazy"` et `decoding="async"`; les textes sont ajoutés via `textContent`.

### Règles Firestore

`docs/REGLES_FIRESTORE_ACTUELLES.txt` contient le fichier complet à coller : lecture publique limitée aux documents publiés pour les collections guides, announcements et photos; création/modification/suppression réservées à `oyonomathias@gmail.com`; refus global pour toutes les autres collections.

### Tests et déploiement

Le workflow `.github/workflows/publish-site.yml` vérifie la syntaxe de client.js, photos.js et Worker, puis publie le dossier site/ et lance Playwright sur l'accueil et l'espace client; un test simulé vérifie la galerie filtrée et le lazy loading. Dernier run contrôlé le 20 décembre 2026 : `Publish MIMIG website` #80, run 50607584294, `completed / success`; les deux jobs `deploy` et `test-publication` sont verts. Le contrôle Photos simule Firestore et la galerie dans Playwright; il ne remplace pas le test réel sur Android et ne prouve pas que les règles ont été publiées dans Firebase.


## Cloudflare Workers Builds — configuration Wrangler du Worker MIMIG

Le Worker existant `mimig-photo-signature` est accessible à l'adresse communiquée par le propriétaire : `https://mimig-photo-signature.oyonomathias.workers.dev`.

Configuration versionnée à la racine du dépôt : `wrangler.toml` :

```toml
name = "mimig-photo-signature"
main = "worker/mimig-photo-signature.js"
compatibility_date = "2026-12-19"
workers_dev = true
```

Le code Worker demeure dans `worker/mimig-photo-signature.js`. Le fichier Wrangler ne contient aucun binding secret, aucune variable d'environnement et aucune valeur Cloudinary confidentielle. Les quatre bindings runtime seront configurés dans Cloudflare Dashboard > Worker > Settings > Variables and Secrets : `FIREBASE_PROJECT_ID` (Text), `CLOUDINARY_CLOUD_NAME` (Text), `CLOUDINARY_API_KEY` (Text), `CLOUDINARY_API_SECRET` (Secret). Le secret doit être saisi directement par le propriétaire dans Cloudflare.

### Paramètres Cloudflare Workers Builds

- Dépôt : `Oyono-Mathias/MIMIG-APP`.
- Branche de production : `main`.
- Build command : vide; ce Worker JavaScript n'a pas d'étape de compilation séparée.
- Deploy command : `npx wrangler deploy`.
- Root directory : vide; Cloudflare utilise la racine du dépôt (`/`) où se trouve `wrangler.toml`.
- Le nom du Worker existant doit correspondre exactement à `name` dans `wrangler.toml`.

Pour connecter le Worker existant : Workers & Pages > ouvrir `mimig-photo-signature` > Settings > Builds > Connect > choisir GitHub, le dépôt et la branche, puis enregistrer. Chaque commit surveillé déclenchera ensuite un build/déploiement selon la configuration Cloudflare. Le premier déploiement connecté doit être contrôlé avant de considérer la liaison opérationnelle.

Attention : les réglages Workers Builds (build/deploy/root directory) sont conservés dans Cloudflare, pas dans Wrangler. Ne pas mettre les secrets dans les variables de build : elles ne sont pas les variables runtime du Worker. Aucun secret n'est dans le dépôt.


## Worker Cloudflare de signature — code initial

Fichier : `worker/mimig-photo-signature.js`.

- Endpoint : POST JSON `{ idToken }`; OPTIONS pour CORS.
- Origine autorisée : `https://oyono-mathias.github.io`.
- Firebase : vérifie la signature RS256 du Firebase ID token avec le JWK Secure Token public de Google, puis `aud`, `iss`, `sub`, `exp`, `iat`, `auth_time`; exige `email === 'oyonomathias@gmail.com'`.
- Cloudinary : signature SHA-1 des paramètres triés `folder` et `timestamp`, secret concaténé côté Worker; dossier imposé `mimig/photos`; retourne `cloudName`, `apiKey`, `timestamp`, `folder`, `signature`.
- Bindings à ajouter dans Cloudflare : `FIREBASE_PROJECT_ID` (Text), `CLOUDINARY_CLOUD_NAME` (Text), `CLOUDINARY_API_KEY` (Text), `CLOUDINARY_API_SECRET` (Secret). Les trois premières sont des valeurs de configuration; la dernière est strictement secrète.
- Le code ne vérifie pas une signature d'upload déjà réalisée ni ne crée le document Firestore. Le formulaire devra envoyer directement le fichier à l'API Cloudinary avec les paramètres signés, puis écrire les métadonnées Firestore sous les règles appropriées.
- Important : le contrôle CORS restreint les navigateurs, mais n'est pas à lui seul une authentification; la sécurité repose sur la vérification cryptographique du Firebase ID token et le contrôle du compte. Ajouter un contrôle de quota/rate-limit si le trafic l'exige.
- Déploiement et test Cloudflare en attente; aucun secret n'est présent dans le dépôt.


## Implémentation Guides — 19 décembre 2026

### Collection Firestore `guides`

Champs : `title` (string), `period` (string), `summary` (string), `content` (string, paragraphes séparés par lignes vides), `status` (`draft` ou `published`), `createdAt` et `updatedAt` (timestamps serveur), `publishedAt` (timestamp serveur pour publication, `null` pour brouillon).

### Interface administrateur

`site/espace-client.html` contient le formulaire et la liste. `site/client.js` utilise Firebase Auth et Firestore SDK 10.14.1. Le compte admin autorisé peut créer, consulter, modifier et supprimer les guides. Les deux actions d'enregistrement définissent le statut `draft` ou `published`.

### Page publique

`site/guides.html` charge `site/guides.js`. La requête publique filtre obligatoirement avec `where('status', '==', 'published')`; les règles Firestore ne sont pas des filtres. Le texte est inséré via `textContent` et éléments DOM, jamais interprété comme HTML. Les brouillons ne doivent jamais être chargés côté public.

Annonces/photos et upload Cloudinary restent hors périmètre. La sécurité Firestore côté serveur reste la référence; le contrôle e-mail du navigateur ne remplace pas les règles.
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

Le client a rendu le dépôt unique MIMIG-APP public lui-même le 19 décembre 2026 pour tester GitHub Pages gratuitement. Il sait que le site gratuit sera coupé si le dépôt redevient privé. Avant livraison au client, décider si le dépôt reste public, si le site est déplacé vers un autre hébergement, ou si un nom de site propre au client est configuré. Ne pas modifier de nouveau la visibilité sans accord.

Le workflow .github/workflows/publish-site.yml utilise actions/configure-pages@v5 (enablement: true), actions/upload-pages-artifact@v3 et actions/deploy-pages@v4. Il se déclenche sur push vers main si site/** ou le workflow change, et conserve workflow_dispatch. Seul le dossier site/ est envoyé dans l'artifact Pages.

Le run 50488241967 a d'abord échoué car Pages n'était pas activé (404). La première tentative du run 50488350053 a échoué avec « Resource not accessible by integration »; le propriétaire a ensuite activé manuellement Settings > Pages > Build and deployment > Source > GitHub Actions.

La tentative 2 du run 50488350053 s'est terminée avec succès le 19 décembre 2026. Le journal de l'action confirme la création du déploiement, l'artifact publié et « Reported success! ». URL déclarée par GitHub : https://oyono-mathias.github.io/MIMIG-APP/ .

L'outil de navigation externe de l'environnement n'a pas réussi à charger le domaine (« URL is not accessible via this tool »); aucune réponse HTTP 200 ni rendu de page n'a donc été confirmé indépendamment. Il faut distinguer le déploiement GitHub réussi de la vérification de l'ouverture dans un navigateur. Le client doit tester l'adresse sur son téléphone.

Ne jamais ajouter de mot de passe, clé privée, jeton ou autre secret dans ce dépôt public. Attention : les sources Flutter et les documents du dépôt sont également visibles publiquement.

Documentation GitHub : https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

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


## Refonte accueil Android-first — 19 décembre 2026

- `site/index.html` : accueil redessiné selon la maquette, sections hero, quatre cartes d'activités, livres illustratifs pour les guides, horaires et footer.
- `site/styles.css` : styles Android-first, grille d'activités sur deux colonnes sur téléphone standard et une colonne sur très petits écrans, images recadrées dans leurs cartes, menu mobile, bouton WhatsApp flottant, livres CSS.
- `site/script.js` : fermeture du menu au choix d'un lien, clic extérieur ou Échap; conservation des boutons Copier et du message provisoire Facebook.
- `site/assets/logo-mimig-officiel.webp` : logo fourni par le client, conservé dans son cadre carré, sans recadrage ni déformation; réutilisé pour l'icône et les métadonnées de partage.
- Les autres pages HTML réutilisent le logo officiel et le bouton WhatsApp flottant.
- `site/PHOTOS-DEMO.md` documente les quatre sources Unsplash et leur licence. Les images sont chargées à partir du CDN Unsplash avec dimensions et qualité réduites; elles restent des images d'exemple, à remplacer par les photos du client.
- Les couvertures de guides sont des compositions CSS de démonstration; les textes de guides déjà présents restent explicitement marqués EXEMPLE.
- Le lien Facebook reste provisoire. L'aperçu WhatsApp est configuré par les métadonnées Open Graph mais nécessite un test réel dans WhatsApp.
- Le workflow `.github/workflows/publish-site.yml` publie automatiquement les changements de `site/**` sur GitHub Pages. Le code Flutter n'a pas été touché.


### Déploiement de la refonte

- Workflow GitHub Pages `Publish MIMIG website`, run 50491107608 : `completed / success` le 19 décembre 2026.
- Toutes les étapes du job `deploy` sont en succès, y compris `Publier le site`.
- Le workflow `.github/workflows/publish-site.yml` déclenche désormais la publication à chaque push sur `main`, ainsi qu'à la demande via `workflow_dispatch`.
- La vérification par navigateur externe reste indisponible dans l'environnement de l'assistant. Le client doit confirmer l'affichage de la nouvelle version sur son Android.


## État technique courant — 19 décembre 2026 (remplace les anciennes notes provisoires ci-dessus)

- Le logo officiel est maintenant présent sous `site/assets/logo-mimig-officiel.webp`. Il est utilisé dans l'en-tête, le pied de page et comme favicon. Le CSS ne doit pas lui appliquer de recadrage circulaire.
- L'accueil `site/index.html` suit la maquette MIMIG et vise d'abord les téléphones Android : lecture verticale, menu tactile, cartes d'activités lisibles, livres de démonstration, horaires et bouton WhatsApp flottant.
- Le CSS ajoute des ajustements Android : logo entier, zones tactiles confortables, une colonne de cartes sur les écrans étroits et typographie agrandie.
- Les images d'activités et de bannière utilisent les URLs Unsplash référencées dans `site/PHOTOS-DEMO.md`, avec des paramètres CDN de largeur et qualité réduites. Ce sont des photos d'exemple, pas les photos du client.
- Les autres pages conservent le logo officiel et le bouton WhatsApp flottant.
- Le partage Open Graph de la page d'accueil utilise le titre, la description et le logo officiel. Le test réel de l'aperçu dans WhatsApp n'est pas encore effectué.
- GitHub Actions publie automatiquement chaque push sur `main`; le dernier commit de site/documentation déclenchera un nouveau déploiement.
- Le client confirme que la version précédente du site s'ouvre sur son téléphone Android; après le nouveau déploiement, il doit simplement actualiser la page pour contrôler les derniers ajustements.
- Éléments en attente : photos réelles, URL Facebook exacte, vrais textes des guides et adresse précise à Bangui.
- Flutter reste en pause; aucun fichier Flutter n'a été modifié.


### Dernière publication vérifiée par GitHub Actions

- Run GitHub Actions `Publish MIMIG website` : **50492154297**.
- Statut : `completed / success` le 19 décembre 2026.
- Configuration Pages, upload de l'artifact et déploiement : succès.
- Le client confirme que le site s'ouvre sur son téléphone Android. Après ce dernier déploiement, il doit actualiser la page pour contrôler les dernières modifications.
- L'outil web de l'assistant ne peut pas ouvrir l'URL GitHub Pages dans son environnement; la validation visuelle finale de cette version revient donc au client sur son Android.


## Correctifs CSS ciblés — 19 décembre 2026

Modifications ajoutées à la fin de `site/styles.css` uniquement :

- `.home-activity-card .activity-symbol` : positionné à l'intérieur du coin supérieur gauche de la photo afin de ne plus recouvrir le titre.
- `.brand img`, `.home-footer > img`, `.footer-brand img` : masque circulaire, bordure dorée fine, fond blanc et `object-fit: contain`; le logo source n'est ni étiré ni recadré.
- `.home-footer` et `.site-footer` : padding inférieur augmenté en tenant compte de `safe-area-inset-bottom` pour dégager les contenus du bouton WhatsApp flottant.

Aucun HTML, texte, couleur de thème, numéro, lien de navigation ou fichier Flutter n'a été modifié pour ces trois corrections.


### Publication des correctifs du 19 décembre 2026

- Run GitHub Actions `Publish MIMIG website` : **50495807237**, statut `completed / success`.
- Étapes de configuration Pages, préparation de l'artifact et publication réussies.
- Commit déployé : `eae5df42450a8d997f11df4045c9b67f67671bfb`.


## Architecture envisagée — espace client de publication (décision du 19 décembre 2026, non implémentée)

### Séparation du site fixe et du contenu dynamique

Le site statique HTML/CSS/JavaScript existant continue d'afficher les informations institutionnelles stables : logo, nom, devise, présentation, quatre activités, horaires, contacts et numéros de dons. Elles restent codées en dur et ne sont pas éditables depuis l'espace client.

Les contenus variables sont gérés dans un espace client privé :
- Guides de méditation : textes et métadonnées dans Firestore.
- Annonces/publicités : texte, dates de publication/expiration et éventuelle image dans Firestore; images sur Cloudinary.
- Photos : fichiers sur Cloudinary; titre, description, catégorie, URL et dates dans Firestore.

### Connexion et autorisation

- Firebase Authentication avec connexion e-mail/mot de passe.
- Création initiale du compte admin par invitation/création contrôlée; pas d'inscription publique.
- Autoriser un seul UID admin, vérifié côté serveur et dans les règles Firestore. Une collection `admins/{uid}` ou un custom claim peut servir d'autorisation, avec règles deny-by-default.
- Le client public ne peut que lire les contenus publiés; seul l'admin peut créer, modifier, supprimer ou publier.
- Masquer le bouton Admin n'est pas une protection : toutes les autorisations doivent être vérifiées côté Firebase.

### Envoi Cloudinary sécurisé

Ne jamais intégrer une API Secret Cloudinary dans le JavaScript public ou le dépôt GitHub. Pour un upload sûr, le navigateur demande une signature à une fonction serveur (par exemple Firebase Cloud Functions) après vérification de l'utilisateur admin. La fonction utilise le secret conservé côté serveur et renvoie une signature courte durée. Le fichier est envoyé directement du téléphone à Cloudinary. Un preset non signé public ne doit pas être considéré comme une protection suffisante.

### Publication et affichage

Le formulaire enregistre d'abord le contenu en brouillon. Le bouton « Publier » vérifie les champs et les droits, puis passe `status` à `published` et renseigne `publishedAt`. Les pages publiques écoutent ou relisent uniquement les documents publiés et les affichent dans les sections Guides, Annonces et Galerie/Photos. Prévoir aussi dépublication, expiration des annonces, modification et suppression, ainsi qu'une confirmation avant suppression.

### Modèle de données indicatif

- `admins/{uid}` : rôle, e-mail de contact, statut actif.
- `guides/{id}` : titre, résumé, contenu, mois/période, statut, createdAt, updatedAt, publishedAt.
- `announcements/{id}` : titre, texte, imageUrl facultative, boutonLabel/url facultatifs, startAt, endAt, status, createdAt, publishedAt.
- `photos/{id}` : title, description facultative, category, imageUrl, publicId Cloudinary, altText, status, createdAt, publishedAt.

### Interface Android-first prévue

1. Connexion : e-mail, mot de passe, bouton « Se connecter », lien « Mot de passe oublié ? ».
2. Tableau de bord : trois gros boutons « Ajouter un guide », « Ajouter une annonce », « Ajouter une photo »; liste des contenus existants et états Brouillon/Publié.
3. Formulaire guide : titre, période/mois, résumé facultatif, texte complet, statut Brouillon/Publier.
4. Formulaire annonce : titre, texte, image facultative, libellé et lien de bouton facultatifs, date de début et date de fin, bouton Publier.
5. Formulaire photo : choisir une photo, titre, description facultative, catégorie, texte alternatif, bouton Publier.
6. Gestion : modifier, dépublier, supprimer avec confirmation; afficher l'état et les dates.

### Limites et risques à anticiper

- Firebase et Cloudinary ont des quotas gratuits et des limites qui peuvent changer; vérifier les tarifs et quotas officiels au moment de créer les comptes et surveiller l'utilisation. Le gratuit n'est pas garanti à vie ni illimité.
- Les photos doivent être redimensionnées/compressées côté téléphone ou avant upload, limiter poids et dimensions, utiliser formats modernes et miniatures.
- Connexion internet nécessaire pour se connecter, publier et charger les nouveaux contenus; les pages déjà mises en cache peuvent fonctionner partiellement, mais aucune publication hors ligne.
- Prévoir réinitialisation du mot de passe par e-mail, protection contre abus, validation des champs, limites de taille/type de fichier, sauvegarde/export Firestore et plan de restauration.
- Les clés de configuration Firebase côté navigateur ne sont pas des mots de passe; la vraie protection vient des règles Firestore, des autorisations et des secrets serveur non exposés.
- GitHub Pages reste statique : les données dynamiques sont chargées depuis Firebase côté navigateur. Les fonctions serveur sont hébergées séparément (Firebase Functions ou autre service compatible).

**Statut : plan technique uniquement. Aucun Firebase, Cloudinary, espace client, fonction serveur ou formulaire n'est implémenté. Attendre la validation du propriétaire avant de coder. Flutter reste en pause.**


## Mise à jour — plan validé et contrainte d'hébergement gratuit (19 décembre 2026)

### Configuration déjà existante

- Firebase Project ID : `studio-735004933-61c31`.
- Firebase Auth domain : `studio-735004933-61c31.firebaseapp.com`.
- Firebase Web App ID : `1:401053589774:web:72c079db32e61f2f76f75f`.
- Cloudinary cloud name : `dk3gqt62e`.
- La clé secrète Cloudinary n'a pas été fournie et ne doit jamais être demandée ni commitée.

### Signature Cloudinary sans carte bancaire — point à valider

La solution privilégiée à étudier est un Cloudflare Worker sur le plan gratuit, qui vérifie le jeton Firebase de l'utilisateur et l'UID admin autorisé, puis génère une signature Cloudinary. Le secret Cloudinary serait stocké uniquement comme secret serveur dans le Worker, jamais dans le dépôt GitHub ni dans le JavaScript public. Vérifier les conditions de création du compte, limites du plan gratuit, déploiement et possibilité d'ajouter des secrets sans moyen de paiement avant tout développement. Si une carte bancaire est exigée, arrêter et demander l'accord du propriétaire avant de poursuivre.

Un preset Cloudinary unsigned peut téléverser sans serveur, mais son nom est visible dans le code et toute personne qui le découvre peut tenter des envois. Les formats autorisés et transformations réduisent certains abus, mais ne prouvent pas que l'utilisateur est l'administrateur. Il ne répond donc pas à l'exigence de protection admin.

### Étape de configuration actuelle

Le plan est validé. Le propriétaire configure lui-même Firebase depuis Android : activer le fournisseur Email/Password dans Authentication, sans formulaire d'inscription publique dans le site. Ensuite créer Firestore en mode production. Ne pas sélectionner de région sans examiner les options affichées au propriétaire. Aucun code de l'espace client n'est encore écrit; Flutter reste en pause.


## Configuration Firebase Web utilisée par l'espace client

`site/client.js` initialise Firebase avec les valeurs de configuration Web communiquées par le propriétaire : `projectId: studio-7350049333-61c31`, `authDomain: studio-7350049333-61c31.firebaseapp.com`, `storageBucket: studio-7350049333-61c31.firebasestorage.app`, `messagingSenderId: 401053589774`, `appId: 1:401053589774:web:72c079db32e61f2f76f75f`. La clé API Web est intégrée au JavaScript client, où Firebase la destine à l'identification du projet; elle ne doit pas être considérée comme un secret d'accès aux données. Protéger le projet avec des règles Firestore, restrictions de clé API si approprié, et autorisations Firebase Auth. Compte admin de test : `oyonomathias@gmail.com`. Mot de passe conservé exclusivement par le propriétaire.


## Contrôle qualité navigateur après chaque publication — 19 décembre 2026

Le workflow .github/workflows/publish-site.yml comprend maintenant deux jobs :
1. deploy publie le dossier site/ sur GitHub Pages.
2. test-publication attend le succès de deploy, puis utilise Playwright avec Chromium pour ouvrir l'accueil et espace-client.html en affichage mobile 393×915 et ordinateur 1365×900.

Le script tests/site-smoke-test.cjs vérifie HTTP, titre, corps visible/non vide, H1, erreurs JavaScript de page, absence de débordement horizontal, section Activités et formulaire de connexion. Les captures d'écran et resultats.json sont téléversés dans l'artifact mimig-site-smoke-test pour 14 jours, y compris quand le test échoue. Une coche verte globale exige désormais que publication ET test navigateur réussissent. Cette émulation Chromium ne garantit pas le comportement sur chaque téléphone Android, ni le cache ou le réseau opérateur; le test réel reste nécessaire.

La page site/espace-client.html utilise des paramètres de version sur styles.css, client.css et client.js pour éviter de réutiliser les anciens fichiers en cache. Le Project ID Firebase correct fourni par le propriétaire est studio-7350049333-61c31 (attention aux anciennes mentions erronées sans le troisième chiffre 3).


## Règles Firestore — étape 3.1 (à coller par le propriétaire)

Projet : `studio-735004933-61c31`. Administrateur unique : `oyonomathias@gmail.com`.

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null
        && request.auth.token.email == 'oyonomathias@gmail.com';
    }

    match /guides/{guideId} {
      allow get, list: if isAdmin() || resource.data.status == 'published';
      allow create, update, delete: if isAdmin();
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

Les visiteurs non connectés ne lisent que les guides publiés; les requêtes publiques de liste doivent filtrer `status == 'published'`. L'administrateur peut lire les brouillons et tous les guides. La règle générale refuse toutes les autres collections et opérations. Ces règles ne sont pas encore installées tant que le propriétaire n'a pas confirmé le clic sur Publish. Lors du remplacement, supprimer toute ancienne règle permissive du fichier.


## Guides validés et deuxième formulaire Annonces — 19 décembre 2026

Le propriétaire confirme le test complet des guides sur Android : brouillon privé, publication visible, suppression et disparition des deux côtés. Ne pas modifier le module Guides.

Le formulaire Annonces est ajouté sans photo : titre, texte, libellé de bouton facultatif, URL facultative, dates de début et fin. Le libellé et l'URL sont à renseigner ensemble ou à laisser vides. La date de fin doit être égale ou postérieure au début. Mes annonces présente les statuts Brouillon/Publié avec Modifier/Supprimer. La page d'accueil n'affiche que les annonces publiées dont la date de début est atteinte et dont la date de fin n'est pas dépassée. Les photos sont reportées au troisième formulaire.

Les règles Firestore complètes sont conservées dans docs/REGLES_FIRESTORE_ACTUELLES.txt. Remplacer entièrement les règles Firebase par ce fichier et cliquer Publier avant le test d'une annonce.


## Correctif de lecture publique des annonces — 19 décembre 2026

Le propriétaire a confirmé que la création d'un brouillon fonctionne et que les règles Firestore Guides + Annonces sont publiées. Il a signalé que l'accueil public affichait un message d'erreur. Cause corrigée : la requête publique combinait status == published et startAt <= now, ce qui ajoutait un filtre de date inutile et pouvait nécessiter un index composé. La requête publique utilise maintenant uniquement where('status','==','published'), conformément aux règles; les dates startAt/endAt sont filtrées en JavaScript dans la page. Si aucune annonce publiée n'est dans sa période de diffusion, la section entière est masquée. En cas d'échec réel de lecture, la section est aussi masquée et l'erreur est seulement journalisée dans la console, sans message alarmant aux visiteurs. Les règles Firestore et le module Guides n'ont pas été modifiés.


## Diagnostic et correction approfondie du module Annonces — 19 décembre 2026

Le propriétaire a signalé qu'une annonce commencée aujourd'hui restait absente de l'accueil après une tentative de publication depuis Modifier. Inspection : les champs de modification étaient préremplis, mais les dates vides ou invalides n'étaient pas contrôlées explicitement avant la création des Timestamp. Après publication, le formulaire était réinitialisé sans ramener l'administrateur à Mes annonces; le message de succès restait dans la zone du formulaire. La liste ne proposait pas de bouton Publier direct et les longues pages n'avaient pas de raccourcis de navigation.

Corrections : validation française du titre, texte, deux dates, ordre chronologique et paire bouton/lien; création des dates à partir des composants locaux année/mois/jour pour éviter les décalages UTC; confirmation et mise à jour du statut published, publishedAt et updatedAt depuis le formulaire ou directement depuis la liste; messages de succès/échec visibles dans Mes annonces; rechargement de la liste et défilement automatique après publication; raccourcis vers les formulaires et listes et liens Retour au tableau de bord. La section publique conserve une requête Firestore limitée à status == published, filtre les dates en JavaScript et n'apparaît qu'après rendu des annonces actives. Elle reste entre la bannière et Nos Activités.

Aucune règle Firestore, aucun fichier du module Guides et aucun fichier Flutter n'a été modifié. Le test automatisé contrôle le placement de la section publique, le rendu d'une annonce active simulée et la structure des pages; il ne modifie pas la base Firebase réelle. La publication réelle d'une annonce reste à confirmer par le propriétaire sur Android après déploiement.


## Photos — architecture prévue, non implémentée

- Interface : formulaire admin dans `site/espace-client.html` et logique dans `site/client.js` (à concevoir après mise en place du Worker).
- Autorisation : Firebase Authentication; le Worker doit vérifier côté serveur le Firebase ID token, puis exiger `email === 'oyonomathias@gmail.com'` et idéalement `email_verified === true` avant toute signature.
- Upload : signature Cloudinary générée exclusivement dans le Worker. Cloud name public `dk3gqt62e`; `api_secret` enregistré uniquement comme secret chiffré dans Cloudflare Dashboard > Workers & Pages > Worker > Settings > Variables and Secrets. Ne jamais mettre le secret dans GitHub, code client ou conversation.
- Firestore : collection photos à définir avec titre, description facultative, catégorie, URL/identifiant Cloudinary, statuts `draft`/`published`, timestamps; règles à proposer dans un fichier dédié et à faire coller/publier par le propriétaire. Visiteurs : lecture des seules photos publiées; seul admin : écriture.
- Galerie publique : ne charge que `status == 'published'`.
- Images légères : demander à Cloudinary des variantes de livraison optimisées (redimensionnement, format automatique et qualité automatique, par exemple `f_auto,q_auto,w_...`); conserver l'original côté Cloudinary et utiliser la version optimisée dans la galerie.
- Statut : architecture prévue seulement; aucun Worker, formulaire, collection ou règle photo n'est encore créé.


## Aides utilisateur de l'espace client — 20 décembre 2026

Les aides sont intégrées directement dans `site/espace-client.html` : styles `.client-help` et trois blocs HTML avant `#guide-form`, `#announcement-form` et `#photo-form`. La présentation utilise un fond noir, texte blanc, bordure dorée, titres dorés et texte suffisamment grand pour téléphone. Aucun nouveau fichier, dépendance ou appel JavaScript ajouté; les formulaires et scripts existants restent inchangés.


## Navigation multi-écrans de l'espace client — 20 décembre 2026

Implémentation HTML/CSS/JavaScript de présentation dans `site/espace-client.html` uniquement. Écrans `screen-home`, `screen-guides`, `screen-announcements`, `screen-photos`, puis `screen-guide-form`, `screen-announcement-form` et `screen-photo-form`. Barre fixe `bottom-admin-nav`; attribut `hidden` utilisé pour n'afficher qu'un écran. Les compteurs observent les listes DOM existantes (`guide-list`, `announcement-list`, `photo-list`) et comptent les cartes rendues après chargement Firestore. Les aides utilisent des boutons `.help-toggle` et panneaux `.help-content`. Les gestionnaires de présentation ramènent à la liste après message de réussite. Les fonctions de données, formulaires, authentification et upload restent dans `site/client.js`, inchangé.


## Espace client — ajustements visuels 20 décembre 2026

`site/espace-client.html` : `#client-intro` reste visible sur la connexion; la classe `is-authenticated` sur `body` est synchronisée par MutationObserver avec l'attribut `hidden` de `#dashboard`, et masque l'introduction lorsque l'admin est connecté. `.screen-back` est un élément block et `.screen-heading .client-eyebrow` s'affiche en block pour séparer le retour du titre. Les cartes et la barre basse contiennent des SVG inline utilisant `currentColor`, avec couleur dorée héritée du style des icônes. Aucun nouveau fichier ni dépendance.

## CSS des trois aides — 20 décembre 2026

Dans `site/espace-client.html`, `.help-accordion` porte la bordure dorée et le fond noir; `.help-toggle` utilise un fond noir, texte doré et chevron doré; `.help-content` garde le fond noir et le texte blanc cassé; `.help-content li` utilise une taille de 1.05rem et interligne 1.6 pour l'écran mobile. Les panneaux sont masqués par l'attribut `hidden`; le gestionnaire existant bascule `hidden` et `aria-expanded`. Aucun texte ou script n'a été modifié pour ce correctif.

## Aides Guides / Annonces / Photos — correctif CSS 20 décembre 2026

Fichier réellement concerné et publié par le workflow Pages : `site/espace-client.html` (le workflow publie le dossier `site/`). Les aides sont des sections `.help-accordion`, titres `.help-toggle`, panneaux `.help-content`, listes `ol` et étapes `li`. La feuille `site/client.css` contient une règle de fond blanc pour `.guide-admin-panel,.guide-list-panel`; cette règle ne cible pas directement les aides, mais le CSS local des aides doit être explicite sur chaque niveau pour éviter les fonds/couleurs inattendus. Le correctif commit `4806125900d5afeff965b39b6605afc7a884189d` force fond noir sur tous les éléments internes, titre/chevron dorés, étapes blanches et plus grandes, mots existants « Enregistrer comme brouillon » / « Publier » dorés gras. Aucun JavaScript n'a été modifié.

## Formulaires admin — présentation version 32 (20 décembre 2026)

Le fichier `site/espace-client.html` contient désormais les styles inline `.form-header-band`, `.form-header-icon`, `.form-extra-options`, `.announcement-date-grid` et `.photo-upload-zone`. Les trois formulaires gardent leurs IDs d'origine et leurs fonctions métier dans `site/client.js`. Le champ fichier `#photo-file` reste l'input réel utilisé par le gestionnaire `change` et la soumission; le label `.photo-upload-zone` ouvre le sélecteur, tandis que `#photo-preview-wrap` reste le conteneur de l'aperçu. `show(name)` conserve la navigation basse visible et associe `guide-form`→`guides`, `announcement-form`→`announcements`, `photo-form`→`photos`. Les deux boutons de soumission conservent `data-status` et leurs valeurs; seul l'ordre visuel/HTML et le style sont changés.


## CSS public version 33 — pied de page et guides

Le fichier partagé `site/styles.css` contient les règles `.footer-brand` (pied de page classique) et `.home-footer` (accueil et galerie) pour placer logo et MIMIG sur une même ligne, alignés verticalement. Le paragraphe institutionnel, les liens et les mentions restent sur les lignes suivantes. Le paragraphe `#public-guides-message` dans `.reading-width` reçoit un style d'état propre. Les pages publiques utilisent `styles.css?v=33`. Le script `site/guides.js` continue de fournir le compteur et le message d'absence; aucune logique JavaScript n'a été changée.


## Page Facebook officielle — lien confirmé (20 décembre 2026)

URL officielle fournie par le client : https://www.facebook.com/profile.php?id=61596511640736. Le lien est présent dans les pieds de page publics (Accueil, Présentation, Activités, Guides, Photos, Horaires, Contacts, Dons) et dans le panneau Facebook de la page Contacts. Tous les liens ouvrent un nouvel onglet avec `target="_blank"` et `rel="noopener noreferrer"`. Le script public ne bloque plus les clics Facebook avec l'ancien gestionnaire provisoire. L'espace client `site/espace-client.html` n'est pas concerné. Aucune fonction métier ni service externe n'a été modifié.


## Page Contacts — refonte visuelle version 35 (20 décembre 2026)

La page publique `site/contacts.html` regroupe les trois numéros dans des cartes blanches distinctes : +236 75 86 67 06 (Appeler + WhatsApp), +236 72 55 04 51 (Appeler uniquement, mention « Appels uniquement »), +236 74 39 02 09 (Appeler + WhatsApp). Les liens `tel:` et `wa.me` utilisent les numéros internationaux exacts. Deux cartes noires compactes suivent : E-mail (`mailto:mimigmission@gmail.com`) et Facebook (URL officielle `https://www.facebook.com/profile.php?id=61596511640736`, nouvel onglet). Les anciens blocs séparés Appeler, WhatsApp, e-mail et Facebook ont été remplacés. Le hero Contacts, le pied de page noir, le logo/MIMIG alignés et le bouton WhatsApp flottant sont conservés. CSS strictement local à la page; aucune autre page, espace client, logique métier, Firebase, Firestore, Cloudinary, Cloudflare ou Flutter n'a été modifié. Paramètres cache CSS/JS : version 35.


## En-tête et pied de page publics unifiés — version 36 (20 décembre 2026)

Les huit pages publiques (`index.html`, `presentation.html`, `activites.html`, `guides.html`, `photos.html`, `horaires.html`, `contacts.html`, `dons.html`) utilisent maintenant exactement la même structure de header et le même footer. Header : logo officiel, nom MIMIG, devise « Construire • Impacter • Transformer », bouton « ☰ Menu » identique et navigation conservant la page active. Footer : fond noir; logo rond et MIMIG doré sur une ligne à gauche; nom complet du ministère en blanc; localisation avec icône dorée; cinq liens verticaux dans l'ordre demandé (Nous contacter, Faire un don, Guides de méditation, Facebook, Espace administrateur), chacun avec icône et chevron; séparateur et copyright « © 2026 MIMIG. Tous droits réservés. ». Facebook utilise l'URL officielle et s'ouvre dans un nouvel onglet. Le footer est conçu mobile-first avec grandes zones tactiles, retours à la ligne et marge basse pour ne pas masquer les liens avec WhatsApp flottant. Le header conserve le menu mobile existant; `site/script.js` n'a pas été modifié. Les huit pages référencent `styles.css?v=36` et `script.js?v=36`. Aucune fonction métier, page espace-client, Firebase, Firestore, Cloudinary, Cloudflare ou Flutter n'a été modifié.


## Menu public unifié — version 37 (20 décembre 2026)

Les huit pages publiques (`index.html`, `presentation.html`, `activites.html`, `guides.html`, `photos.html`, `horaires.html`, `contacts.html`, `dons.html`) utilisent la même navigation HTML/CSS. Menu mobile-first noir, compact et sans grands espacements; 8 liens principaux dans l'ordre Accueil, Présentation, Activités, Guides, Photos, Horaires, Contacts, Dons, avec icônes SVG dorées, flèche dorée et séparateurs. La page active reçoit le fond brun-doré arrondi et le texte doré clair. Après les huit liens, une séparation plus marquée précède Facebook (icône bleue, URL officielle et nouvel onglet) et Espace administrateur (`espace-client.html`) en style plus discret. Aucun slogan ou texte supplémentaire dans le menu. Le bouton commun affiche `☰ Menu` fermé et `✕ Fermer` ouvert; le script `site/script.js` rétablit aussi le libellé fermé après sélection d'un lien, clic extérieur ou Échap. Le menu s'ouvre dans le flux sous l'en-tête, avec défilement interne de sécurité sur les petits écrans; sur ordinateur, les huit liens sont présentés en grille compacte. Le pied de page version 36 est conservé sans changement; bouton WhatsApp flottant et fonctions métier inchangés. CSS/JS chargés en version 37. Aucune page autre que les huit pages publiques, aucun espace client, Firebase, Firestore, Cloudinary, Cloudflare ou Flutter modifié.


## Adresse Boy-Rabe et double administration — version 38
Adresse exacte confirmée : « 200 m derrière la Maison des Jeunes de Boy-Rabe, Bangui, République Centrafricaine ». Ajoutée à Contacts et Horaires; Présentation ne contient pas de rubrique de lieu. Le pied de page conserve « Bangui • République Centrafricaine ».
Deux comptes autorisés côté `site/client.js` : `oyonomathias@gmail.com` (conservé) et `mimigmission@gmail.com` (ajouté). Les règles complètes proposées sont dans `docs/REGLES_FIRESTORE_ACTUELLES.txt`; elles autorisent les deux comptes vérifiés à écrire dans guides, announcements et photos, tandis que les visiteurs ne lisent que les documents publiés. Le propriétaire doit publier ces règles lui-même dans Firebase Console; elles ne sont pas publiées.
Attention : le Worker Cloudflare `worker/mimig-photo-signature.js` est toujours limité à `oyonomathias@gmail.com`. Il n'a pas été modifié, conformément à la demande de ne pas toucher Cloudflare. En conséquence, le second administrateur peut se connecter et utiliser les permissions Firestore après publication des règles, mais ses opérations upload/suppression Photos via Cloudinary seront refusées tant que la restriction Worker ne sera pas adaptée avec autorisation ultérieure. Aucun mot de passe ou secret ajouté.


## 20 décembre 2026 — Connexion espace client version 39

Fichiers concernés : `site/espace-client.html`, `site/client.css`, `site/client.js`. Le HTML contient le nouveau bloc de connexion et un petit script de présentation pour le bouton œil (type password/text, attributs aria synchronisés). Le CSS noir/doré de connexion est ajouté en fin de `client.css`; les styles existants des formulaires et du tableau de bord sont préservés. Cache-busters `styles.css?v=39`, `client.css?v=39`, `client.js?v=39`. Dans `client.js`, seul le message de déconnexion est vidé au lieu d'afficher « Tu es déconnecté »; aucune fonction Firebase ni contrôle d'autorisation n'est changé. Les administrateurs restent les deux adresses déjà autorisées.


## Version 40 — Détails techniques

`site/horaires.html` utilise `body.schedule-page` et `section.schedule-content`; les deux horaires et leurs textes sont conservés, la carte adresse contient une seule occurrence de l'adresse, et le bouton conserve `https://wa.me/23675866706`. Les icônes horloge, position et WhatsApp sont des SVG inline. `site/styles.css` ajoute des règles limitées à `.schedule-page` et `.schedule-content`, avec ajustements sous 360 px; les règles du footer partagé ne sont pas touchées. Cache-busters Horaires `styles.css?v=40` et `script.js?v=40`. Dans `site/client.js`, seul l'appel qui affichait le message technique au chargement est supprimé. `site/espace-client.html` charge `client.js?v=40`; aucune fonction d'authentification n'est modifiée.


## Version 41 — détails techniques listes et confirmations

- site/espace-client.html : cache CSS client client.css?v=41, script métier client.js?v=41; styles locaux ciblés aux écrans screen-guides, screen-announcements, screen-photos; panneau de liste transparent; cartes .guide-admin-item sombres, bordure or, texte explicite; .photo-admin-item conserve une image large; boutons Actualiser gardés à droite.
- Fenêtre #mimig-confirm avec role=dialog, aria-modal, overlay sombre, carte noire bordure dorée, SVG poubelle, titre et message via textContent; annulation par bouton, clic extérieur ou Échap; validation par bouton rouge. Les publications rapides réutilisent le composant avec un état doré distinct.
- site/client.js : les cinq appels confirm() (trois suppressions, deux publications rapides) remplacés par await window.mimigConfirm(...). Vérification statique : aucun confirm( ni alert( restant. Après accord, les mêmes opérations Firestore/Cloudinary et rechargements de listes s'exécutent.
- Aucun changement aux règles Firestore, Firebase config, Cloudinary, Worker Cloudflare, pages publiques, menu, footer public, Flutter ou autorisations admin.


## Version 42 — détails techniques connexion

- `site/espace-client.html` : cache-busters `client.css?v=42` et `client.js?v=42`; ajout du composant `#mimig-login-loading` et styles locaux responsive Android-first. Overlay fixed couvrant le viewport, z-index supérieur à l'interface, logo `assets/logo-mimig-officiel.webp`, anneau CSS `mimig-spin`, barre `mimig-progress` et footer court.
- `site/client.js` : fonctions de présentation `showLoginLoader` / `hideLoginLoader`; démarrage du loader à la soumission, retrait à la réussite ou à l'échec. Le message « Connexion en cours… » n'est plus affecté à `#login-message`. Les erreurs Auth courantes sont traduites en français; l'e-mail n'est pas vidé en cas d'erreur. La logique `signInWithEmailAndPassword`, vérification de l'e-mail administrateur et chargement du tableau de bord restent conservés.
- CSS : carte d'erreur sombre bordée rouge; styles `:-webkit-autofill` et `-webkit-text-fill-color` pour les champs de connexion.
- Aucun changement aux données Firebase/Firestore, aux règles, Cloudinary, Worker Cloudflare, pages publiques, menu, pied de page partagé ou Flutter.

## Version 43 — détails techniques

- site/espace-client.html : références client.css?v=43 et client.js?v=43; l'élément #mimig-loading-status reçoit le libellé d'action. CSS responsive Android-first ajouté après les styles existants pour overlay, verrouillage visuel, cartes de formulaire et contrôles sombres. Dates et contrôles utilisent color-scheme: dark; styles :-webkit-autofill neutralisent le fond clair.
- site/client.js : showActionLoader(label) et hideActionLoader() réutilisent #mimig-login-loading; actionBusy empêche le double déclenchement. Branché sur les enregistrements Guide/Annonce/Photo, publications rapides Annonce/Photo, suppressions après confirmation, déconnexion et boutons Actualiser. Les anciens textes de progression inline ont été supprimés. say() classe les messages en success/error/info pour le style des cartes. Les erreurs des formulaires sont traduites en français et les formulaires ne sont réinitialisés qu'après succès.
- Les appels métier signInWithEmailAndPassword, updateDoc, addDoc, deleteDoc, uploads et suppressions Cloudinary ne sont pas remplacés. Les deux emails admin restent inchangés.
- Aucun changement aux pages publiques, menu, footer, règles Firestore, Cloudinary, Worker Cloudflare ou code Flutter.



## Version 44 — couvertures des guides

- `site/espace-client.html` : cache-busters `client.css?v=44` et `client.js?v=44`; section facultative `#guide-cover-file`, aperçu `#guide-cover-preview`, actions `#guide-cover-change` et `#guide-cover-remove`. Présentation mobile-first, image `object-fit: contain`.
- `site/client.js` : état local `selectedGuideCover`, `guideCoverExisting`, `guideCoverRemoved`; édition et réinitialisation préservent l'image existante. Upload par `uploadPhotoToCloudinary()` et suppression éventuelle via `destroyCloudinaryPhoto()`, fonctions du module Photos existant. Firestore guide : `coverImageUrl`, `coverPublicId`; pas de modification des règles.
- `site/client.css` : vignette `.guide-admin-cover` dans Mes guides.
- `site/guides.js` : affiche l'image avant le titre et une deuxième fois au-dessus du contenu dans le panneau ouvert, uniquement si `coverImageUrl` existe.
- `site/guides.html` : styles responsive `.guide-cover-image`, `object-fit: contain`, largeur entière, hauteur automatique; caches version 44.
- Aucun guide n'a été supprimé ou migré. Accueil : aucune liste/carte de guide actuellement présente; seulement le lien du menu.


## Version 45 — modèle de prix et commandes WhatsApp des guides

- Collection Firestore existante `guides`; aucun nouveau collection ou changement de règles.
- Nouveau champ facultatif `price`: nombre entier en FCFA; le formulaire écrit `null` lorsque le champ est vide. Les anciens documents sans ce champ restent compatibles.
- Formulaire : `#guide-price`, input numérique `inputmode="numeric"`, placé après le résumé et avant le texte complet. `editGuide()` préremplit la valeur; `form.reset()` vide le champ après succès/réinitialisation.
- Mes guides : prix affiché dans `.guide-admin-price` seulement si nombre positif, sous le résumé.
- Page publique : `site/guides.js` formate `price` via `Intl.NumberFormat("fr-FR")`; pas de ligne prix si absent/invalide. Le lien de commande encode un message dynamique avec le titre et pointe vers `https://wa.me/23675866706?text=...`.
- Couverture : `coverImageUrl` affichée avec `object-fit: contain` dans la carte et la présentation. Le lien « Voir la présentation » révèle le texte complet et le bouton Commander placé après ce texte.
- Fichiers v45 : `site/guides.html`, `site/guides.js`, `site/espace-client.html`, `site/client.js`, `site/client.css`. Cache-busters `styles.css?v=45`, `guides.js?v=45`, `client.css?v=45`, `client.js?v=45`.


## Version 48 — détails techniques page publique Guides

- `site/guides.html` : cache-busters `styles.css?v=48` et `guides.js?v=48`; styles locaux `.guides-page .reading-width>#public-guides-message` annulent fond blanc, bordure, ombre et padding du style historique partagé; `.guide-text` et ses paragraphes imposent alignement gauche, gris clair et interligne 1.8.
- `site/guides.js` : après récupération réussie de guides publiés, `message.remove()` retire entièrement le conteneur d'état/ancien compteur. Le message reste affiché s'il n'y a aucun guide ou si le chargement échoue. Le bloc ouvert contient uniquement le texte puis le bouton de commande; aucun second élément `img` de couverture. L'événement `toggle` met à jour le summary selon `details.open`.
- La carte principale (couverture, période, titre, résumé, prix, commande) et les données Firestore restent inchangées. Aucun changement de schéma, de règles ou de données.

## Galerie Photos publique — version 50

- `site/photos.html` : classe de page `photo-gallery-page`; CSS strictement local pour le fond, le hero, la grille, les cartes, les images et la boîte de dialogue. Références versionnées `styles.css?v=50`, `photos.js?v=50`, `script.js?v=50`.
- `site/photos.js` : chaque carte reçoit un rôle bouton, un libellé accessible et une activation clic/Entrée/Espace. `#photo-lightbox` affiche `optimizedUrl || imageUrl` avec `object-fit: contain`, le titre et le bouton de fermeture. Le compteur continue de compter les images publiées valides après filtrage.
- Les images de carte utilisent `width:100%` et `height:auto`; aucun ratio forcé ni `object-fit: cover`. Le CSS est préfixé `.photo-gallery-page` pour ne pas affecter les autres pages.

## Version 51 — navigation et engagement public

- `site/engagement.js` : module ES partagé, initialise Firebase avec le nom d'app `mimig-public-engagement`; collection `publicEngagement`, ID de document `${type}_${firestoreDocumentId}`; champs numériques `likes`, `comments`, `shares`. `runTransaction` modifie un compteur d'une unité; `onSnapshot` actualise les nombres en direct.
- Clé locale Like : `mimig-liked-${type}-${id}`. Valeur `1` quand l'appareil a liké. Le bouton est réversible; la règle Firestore autorise un delta +1 ou -1 pour likes. Commenter et Partager sont incrémentés à chaque toucher.
- URLs : Guides `guides.html?id=ID`, Photos `photos.html?id=ID`, Annonces `index.html?announcement=ID#home-announcements`. Les pages récupèrent `doc.id`, placent `id="content-ID"` sur les cartes et défilent vers la cible.
- `site/guides.js`, `site/photos.js`, `site/announcements.js` importent `addEngagementBar`, `directUrl` et/ou `focusDirectItem` depuis `engagement.js`.
- Les pages publiques ajoutent `.mimig-bottom-nav`; styles dans `site/styles.css`. `.site-header` est sticky avec `top:0`; la barre basse est fixed avec prise en compte de `safe-area-inset-bottom`; le bouton WhatsApp est remonté. Les règles d'espacement sont conditionnées à `body:has(.mimig-bottom-nav)` pour ne pas impacter `espace-client.html`.
- Règles Firestore complètes dans `docs/REGLES_FIRESTORE_ACTUELLES.txt`. Collection de compteurs accessible en lecture publique; création avec un seul compteur initial à 1; mises à jour limitées à un seul champ et un delta valide. Les deux administrateurs gardent leurs permissions existantes dans les trois collections de contenu et la collection compteurs.
- Déploiement des règles manuel requis; aucun changement de Firebase Console n'est exécuté depuis GitHub.


## Version 52 — détails techniques des boutons sociaux

- site/engagement.js : seule la construction visuelle de chaque bouton change. Le pictogramme emoji/texte est remplacé par un SVG inline avec viewBox 0 0 24 24; cœur, bulle de discussion et flèche sont tracés avec fill=none, stroke=currentColor, épaisseur 1.7. Le libellé contient le compteur puis le texte (J'aime, Commenter, Partager). L'état like actif applique fill=currentColor au chemin du cœur et la classe .is-liked.
- Les écouteurs click, changeCount, runTransaction, onSnapshot, les noms de champs, l'identifiant de document, la clé mimig-liked-${type}-${id}, l'URL WhatsApp et le mécanisme navigator.share/copie sont inchangés.
- site/styles.css : .mimig-engagement n'a qu'une bordure supérieure dorée; boutons sans bordure ni fond, trois flex-items égaux, icône au-dessus du compteur et du libellé; hauteur tactile minimale 64 px et focus visible. Règles limitées aux classes d'engagement.
- site/guides.html, site/photos.html, site/index.html chargent styles.css?v=52. Aucun changement du header sticky, de la barre basse, de espace-client.html, ni des autres pages.
- Aucun accès aux données Firestore n'a été utilisé pour cette modification; aucun compteur existant n'a été touché. Tests statiques à compléter et test Android réel à faire par le propriétaire.


## Version 53 — structure et styles des boutons d'engagement

- site/engagement.js : chaque bouton contient maintenant .mimig-engagement-top (SVG et compteur en ligne) puis .mimig-engagement-word sous le groupe. Les SVG ont un path explicitement défini avec fill=none, stroke=currentColor, épaisseur 1.7 et terminaisons arrondies. Icônes 26 × 26 px. Le cœur passe à fill=currentColor uniquement si liked est vrai.
- site/styles.css : boutons en trois colonnes flex égales, centrés, fond et bordure absents, ligne supérieure dorée conservée, groupe icône/compteur compact et libellé directement dessous. Hauteur minimale 68 px. Les règles mobile obsolètes qui surchargeaient l'espacement sont supprimées.
- Les écouteurs click, changeCount, runTransaction, onSnapshot, la clé localStorage, le texte/lien WhatsApp et le partage natif/copie sont inchangés.
- site/guides.html, site/photos.html et site/index.html chargent styles.css?v=53. Aucun changement du header sticky, de la navigation basse, de site/espace-client.html ou des autres pages.


## Version 54 — présentation des cartes de la galerie Photos

- Fichier modifié : `site/photos.html` uniquement pour l'interface de galerie.
- Cache-busters : `styles.css?v=54`, `photos.js?v=54`.
- Les cartes `.public-photo-card` sont en colonne, fond noir, bordure dorée de 2 px et rayon 30 px. L'image conserve `width:100%`, `height:auto` et `object-fit:contain` défini par la galerie; aucun recadrage ajouté.
- Le bloc `.public-photo-body` centre la catégorie et le titre. La barre `.mimig-engagement` reste dans la carte, sous une ligne dorée, avec largeur intérieure et boutons/icônes agrandis; ajustements sous 360 px.
- `site/photos.js`, `site/engagement.js`, `site/styles.css`, les transactions Firestore, `onSnapshot`, localStorage, WhatsApp et le partage natif ne sont pas modifiés.
- Aucun compteur ni document Firestore n'a été consulté, migré ou modifié par ce changement visuel.

## Version 55 — détails techniques des boutons d'engagement

- site/engagement.js : chaque bouton ne contient plus que le groupe .mimig-engagement-top avec SVG et compteur; l'élément .mimig-engagement-word n'est plus créé. Le chemin SVG share est remplacé par une flèche courbée vers la droite, sans cadre. Le chemin cœur reste rempli uniquement lorsque liked est vrai.
- site/styles.css : les trois boutons sont répartis sur une rangée; flex-direction row; SVG et compteur alignés au centre; libellés masqués; hauteur tactile 60 px (58 px sous 360 px). La bordure supérieure dorée reste inchangée.
- site/photos.html : les anciennes règles locales de hauteur/colonne et libellé sont adaptées pour ne pas écraser le nouveau rendu.
- site/guides.html, site/index.html, site/photos.html chargent styles.css?v=55; les modules guides.js, photos.js, announcements.js importent engagement.js?v=55.
- Les fonctions changeCount, runTransaction, onSnapshot, champs likes/comments/shares, identifiants de documents, localStorage, WhatsApp et navigator.share/copie sont inchangés. Aucun compteur Firestore n'a été lu ou modifié.

## Version 56 — PWA, cache et synchronisation hors ligne

### Fichiers PWA
- site/manifest.webmanifest : nom/nom court MIMIG, thème et fond #090909, démarrage index.html, mode standalone, icônes basées sur assets/logo-mimig-officiel.webp.
- site/sw.js : précache pages publiques, styles.css, script.js, pwa.js, manifest et logo; navigations réseau-prioritaire avec cache fallback normalisé sans query string; ressources statiques cache-first avec rafraîchissement réseau; SDK Firebase gstatic mis en cache; images (Cloudinary et autres images consultées) mises en cache avec revalidation en arrière-plan. L'espace client est exclu; les API Firestore/Auth sont exclues du cache.
- site/pwa.js : enregistrement sous le chemin du site GitHub Pages, mise à jour SW automatique, prompt d'installation natif, fermeture mémorisée 7 jours, badge hors ligne/retour en ligne.
- site/styles.css : bandeau d'installation noir/doré, badge hors ligne et spinner de chargement.

### Firestore public et file d'événements
- site/guides.js, site/photos.js, site/announcements.js initialisent chacun leur application Firebase nommée avec initializeFirestore(...persistentLocalCache({tabManager:persistentMultipleTabManager()})). Ils affichent getDocsFromCache d'abord, puis remplacent par getDocs réseau lorsqu'il arrive.
- site/engagement.js initialise aussi le cache Firestore persistant pour les compteurs. Les clics sont enregistrés individuellement sous des clés mimig-pending-engagement-event-{id} dans localStorage. readQueue() lit toutes les entrées; la synchronisation se lance à l'initialisation, au retour réseau, au focus et à la visibilité. Chaque transaction lit publicEngagementEvents/{id}; si le reçu existe, elle ne recompte pas. Sinon elle modifie un seul compteur publicEngagement/{type}_{documentId} et crée le reçu dans la même transaction. L'entrée locale n'est retirée qu'après succès. Le Like met à jour immédiatement son état local mimig-liked-{type}-{id}.
- docs/REGLES_FIRESTORE_ACTUELLES.txt : règles complètes version 56, deux admins inchangés, lecture publique des compteurs, mise à jour +1/-1 d'un seul champ, création des reçus d'événements sans modification/suppression par visiteurs. Publication manuelle requise dans Firebase Console.
- .github/workflows/publish-site.yml : vérification syntaxique des modules guides/photos/annonces/engagement/PWA/service worker et validation JSON du manifest, en plus des contrôles existants.
- Les pages publiques chargent styles.css?v=56, script.js?v=56, pwa.js?v=56; pages dynamiques utilisent leurs modules versionnés v56. site/espace-client.html et ses styles/scripts ne sont pas modifiés.

Complément icônes : le job deploy du workflow Pages installe ImageMagick, crée site/icons, génère icon-192.png, icon-512.png et icon-512-maskable.png depuis assets/logo-mimig-officiel.webp (zone de sécurité réduite à 80 % pour l'icône maskable), puis publie l'artefact site. Le manifest référence ces PNG et sw.js les précache. Le smoke test vérifie les URLs des icônes déclarées.


## Connexion admin — version 57

- `site/client.js` : ADMIN_EMAILS est exactement `["oyonomathias@gmail.com","mimigmission@gmail.com"]`; `isAdminEmail` normalise trim + minuscules. Le formulaire applique maintenant trim + minuscules à l'e-mail avant signInWithEmailAndPassword; il transmet `password.value` inchangé. Le test admin est effectué après la réussite Firebase Auth. Codes Auth traduits : wrong-password, user-not-found, invalid-email, invalid-credential, invalid-login-credentials, user-disabled, too-many-requests, network-request-failed, timeout, unauthorized-domain et operation-not-allowed. Les deux codes invalid-credential restent combinés car ils sont ambigus.
- `site/engagement.js` initialise une application Firebase nommée `mimig-public-engagement` et importe Firestore seulement; aucun Firebase Auth ni signInAnonymously. Il ne peut donc pas déconnecter la session admin.
- `worker/mimig-photo-signature.js` et le Worker déployé `mimig-photo-signature` contiennent tous deux les deux adresses dans ADMIN_EMAILS.
- `docs/REGLES_FIRESTORE_ACTUELLES.txt` conserve les deux adresses dans isAdmin; aucune règle n'a été modifiée pour v57.
- `site/espace-client.html` charge client.css et client.js avec cache-buster v57.


## 21 décembre 2026 — Icônes PWA et favicon MIMIG, version 58

- Image source identifiée dans le dépôt : `site/assets/logo-mimig-officiel.webp`. C'est le logo officiel complet noir et doré utilisé comme source; le logo affiché dans le header n'a pas été modifié.
- Le workflow `.github/workflows/publish-site.yml` génère les fichiers PNG dans `site/icons/` au moment de la publication : `icon-192.png` (192×192), `icon-512.png` (512×512) et `icon-512-maskable.png` (512×512).
- Les images sont redimensionnées en conservant leurs proportions, puis centrées sur un carré noir (#090909). Les icônes standard gardent une marge de 8 % autour du dessin; l'icône maskable limite le dessin aux 80 % centraux afin de respecter la zone de sécurité Android. Aucun recadrage ni étirement n'est appliqué.
- `site/manifest.webmanifest` pointe vers les trois PNG versionnés avec `?v=58`. Les huit pages publiques utilisent désormais `icons/icon-192.png?v=58` comme favicon. L'espace client est volontairement exclu.
- Aucun changement aux pages, aux contenus, aux compteurs, aux règles Firestore, au logo du header ou au code de fonctionnement hors ligne. Les PNG sont produits dans l'artefact Pages par GitHub Actions; ils ne sont pas ajoutés comme binaires au dépôt source.


## Version 61 — garde-fous d'envoi des photos dans l'espace client

- site/client.js : utilitaires withPhotoTimeout() et photoFetchJson() limitent les opérations asynchrones photo. Préparation image 25 000 ms; récupération du Firebase ID token 20 000 ms; Worker de signature 20 000 ms; upload Cloudinary 90 000 ms; écriture Firestore 30 000 ms.
- Création photo : queuePublication("photos",...) sauvegarde le Blob et les champs dans IndexedDB. Le formulaire est réinitialisé après cette sauvegarde locale; le loader se ferme sans await loadPhotos(). La synchronisation continue en tâche de fond.
- File en attente : renderPending() présente un bouton « Réessayer » si error existe; l'action remet l'entrée à l'état pending sans supprimer son Blob ni son payload, puis relance syncPendingPublications() si Internet est disponible.
- Upload d'une photo existante : uploadPhotoToCloudinary(selectedPhotoFile,id) réutilise l'ID Firestore comme clé stable pour la signature/public_id. Les erreurs gardent le formulaire et le fichier sélectionné.
- Écriture Firestore incertaine : le nouveau média n'est pas détruit dans le catch, car la requête peut avoir été acceptée malgré un délai dépassé. La suppression de l'ancien Cloudinary public_id après succès est lancée sans bloquer le loader.
- site/client.css : style tactile doré du bouton Réessayer. site/espace-client.html : client.css?v=61, client.js?v=61.
- Aucune modification des règles Firestore, du Worker, de l'espace public, des contenus existants, des compteurs, du service worker ou des ressources PWA. Tests Android réels encore requis.


## Version 62 — persistance des listes de l'espace client

- Base IndexedDB existante `mimig-admin-publications-v1`, version de schéma portée à 2; magasins `publications` (file existante, inchangée) et `snapshots` (clé `type`).
- `saveAdminSnapshot(type, docs)` enregistre les documents des collections `guides`, `announcements`, `photos` après un `getDocs` réussi. `cacheEncode/cacheDecode` convertissent les objets Timestamp en marqueurs millisecondes et les restaurent via `store.Timestamp.fromMillis`.
- `readAdminSnapshot(type)` sert de fallback en cas d'échec réseau. Les renderers `renderGuidesList`, `renderAnnouncementsList`, `renderPhotosList` reconstruisent les cartes et gardent leurs actions d'édition/publication/suppression existantes (ces actions nécessitent toujours le réseau).
- `renderPending(type)` retire les anciennes cartes `.pending-admin-item` et recrée les éléments IndexedDB. Le message vide est déterminé après cette fusion, afin qu'une file non vide ne soit jamais masquée et qu'un contenu en attente ne soit pas dupliqué.
- `setOfflineListNote` ajoute le message hors ligne. `online` et `focus` relancent les trois chargements et la synchronisation pending.
- Les copies sont créées progressivement à la première lecture en ligne sous v62. Pas de migration de données Firebase, pas d'écriture Firestore supplémentaire, aucun compteur touché.
