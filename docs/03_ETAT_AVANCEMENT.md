## 21 décembre 2026 — Code de publication hors ligne version 60

Code ajouté dans l'espace client : cache local de espace-client.html, client.css et client.js via site/sw.js; file IndexedDB persistante pour nouvelles créations Guides, Annonces et Photos, incluant les blobs des images/couvertures; synchronisation automatique au retour réseau, à la reprise de visibilité et au focus; upload Cloudinary via Worker signé; identifiant Cloudinary stable et overwrite pour les reprises; écriture Firestore par setDoc avec UUID comme ID de document, puis suppression locale seulement après succès; badges d'attente/envoi, message d'erreur conservé et bouton d'annulation avant le début de l'envoi. Les modifications et suppressions de documents déjà publiés restent en ligne uniquement.

Les deux adresses administrateur restent présentes. Aucune règle Firestore ni collection publique n'a été modifiée. Le code doit encore passer les contrôles GitHub Actions; le déploiement Worker Cloudflare et le test réel en mode avion sur Android doivent être confirmés séparément. Aucun test sur téléphone n'est encore revendiqué.

# ÉTAT CONFIRMÉ — 20 décembre 2026 : TESTS RÉELS RÉUSSIS

Le propriétaire confirme que les trois modules sont maintenant testés sur son téléphone Android :

- **Guides** : brouillon privé, publication publique et suppression testés avec succès.
- **Annonces** : brouillon privé, publication sur l'accueil respectant les dates de diffusion, suppression testés avec succès.
- **Photos** : envoi depuis le téléphone via Worker Cloudflare `mimig-photo-signature` et Cloudinary, brouillon privé, publication visible dans `photos.html`, suppression testée avec succès côté Firestore et disparition du site.
- **Règles Firestore** : publiées. Les visiteurs lisent seulement les contenus publiés des collections `guides`, `announcements` et `photos`. Seul `oyonomathias@gmail.com` peut créer, modifier et supprimer. C'est un compte de test, à remplacer plus tard par l'adresse confirmée du client final.

**Limite connue :** supprimer une photo retire le document Firestore et la photo n'est plus visible sur le site, mais le fichier reste dans Cloudinary. Le nettoyage des fichiers Cloudinary orphelins est à faire ultérieurement.

## Historique d'implémentation du module Photos

## Cloudflare vérifié

Le Worker `mimig-photo-signature` contient les quatre bindings Production : `FIREBASE_PROJECT_ID` (plain_text), `CLOUDINARY_CLOUD_NAME` (plain_text), `CLOUDINARY_API_KEY` (plain_text), `CLOUDINARY_API_SECRET` (secret_text). Seule la présence/type du secret a été vérifiée; sa valeur n'a pas été consultée. Le Worker signe les uploads dans `mimig/photos` et peut signer la suppression d'un public_id appartenant à ce dossier, après vérification du Firebase ID token et de l'e-mail administrateur.

## Code Photos ajouté

- `site/espace-client.html` : formulaire Ajouter une photo et liste Mes photos; aperçu avant envoi; titre; description facultative; catégorie; boutons brouillon/publication; modifier, publier les brouillons et supprimer; retour au tableau de bord.
- `site/client.js` : signature Worker avec le jeton Firebase; compression WebP/redimensionnement local si pris en charge; envoi direct Cloudinary; métadonnées Firestore; suppression Cloudinary signée.
- `site/photos.html` et `site/photos.js` : galerie publique, requête filtrée `status == 'published'`, insertion sécurisée par textContent, images optimisées et lazy loading.
- `site/client.css` et `site/styles.css` : styles mobiles et galerie.
- `site/index.html` et `site/sitemap.xml` : lien public Photos.
- `worker/mimig-photo-signature.js` : signature d'upload et de suppression limitée à `mimig/photos`.
- `docs/REGLES_FIRESTORE_ACTUELLES.txt` : règles complètes des trois collections.

Les fichiers Guides et Annonces n'ont pas été modifiés. Le Flutter n'a pas été modifié. Aucun secret dans GitHub.

## Vérifications

Syntaxe JavaScript de `site/client.js`, `site/photos.js`, du Worker (après adaptation de syntaxe module) et du test Playwright : vérifiée par analyse syntaxique. Le workflow GitHub Actions a été exécuté le 20 décembre 2026 : run 50607584294 (#80), statut `completed / success`. Les jobs `deploy` et `test-publication` sont tous deux verts; syntaxe, publication Pages et contrôle Playwright mobile/ordinateur réussis. Le test photos utilise des données Firebase simulées : il ne valide pas encore un upload Cloudinary réel, les règles Firebase installées ni un téléphone Android physique. Tests réels Android et publication des règles Firestore : terminés et réussis selon la confirmation du propriétaire. Limite restante : nettoyage différé des fichiers Cloudinary après suppression.

---


## Cloudflare Workers Builds — préparation GitHub terminée, connexion à faire

Le propriétaire confirme que le Worker Cloudflare `mimig-photo-signature` est créé et donne son URL : `https://mimig-photo-signature.oyonomathias.workers.dev`. Le code source reste dans `worker/mimig-photo-signature.js`. Le fichier `wrangler.toml` vient d'être ajouté à la racine du dépôt; il fixe le nom du Worker et son point d'entrée.

Préparation GitHub : terminée. Connexion Cloudflare au dépôt : en attente. Déploiement automatique du code depuis GitHub : pas encore vérifié. Variables et secret runtime : pas encore configurés. Aucun secret n'a été ajouté au dépôt.

Réglages à saisir dans Workers Builds : branche `main`; Build command : laisser vide; Deploy command : `npx wrangler deploy`; Root directory : laisser vide (Cloudflare utilise `/`, la racine du dépôt). Le Worker dans Cloudflare doit conserver exactement le nom `mimig-photo-signature`.


## Worker Cloudflare — code préparé, déploiement en attente

Compte Cloudflare créé par le propriétaire avec `oyonomathias@gmail.com`, sans carte bancaire. Code enregistré dans `worker/mimig-photo-signature.js`, commit `ca804a5582a5b5811fcdcc6372203ca9cc7e0061`. Le Worker vérifie le Firebase ID token (signature cryptographique et claims), autorise uniquement `oyonomathias@gmail.com`, limite CORS à l'origine du site MIMIG et génère une signature Cloudinary pour le dossier fixe `mimig/photos`.

État : fichier GitHub disponible; Worker Cloudflare pas encore créé/collé/publié; variables non configurées; aucun secret Cloudinary stocké. Le propriétaire doit d'abord créer le Worker nommé `mimig-photo-signature` et coller le contenu complet du fichier. Ensuite seulement, ajouter les variables et le secret directement dans Cloudflare puis déployer/tester.


## Étape Guides — intégration initiale (19 décembre 2026)

Après confirmation du propriétaire que les règles Firestore ont été publiées, le code de gestion des guides est ajouté : formulaire avec titre, mois/période, résumé et texte complet; sauvegarde en `draft` ou publication en `published`; liste admin avec modification et suppression; page publique filtrée par `status == 'published'`. Les brouillons restent privés. Le déploiement GitHub Pages et le contrôle automatique Playwright mobile/ordinateur sont terminés avec succès (run 50520811304, 19 décembre 2026). Le test fonctionnel réel sur Android reste requis. Annonces et photos non activées; Flutter non modifié.
# 03 — ÉTAT D'AVANCEMENT

**Dernière mise à jour : 19 décembre 2026.**
Dépôt unique : Oyono-Mathias/MIMIG-APP — branche main — public par décision du client.

## Validation du site

Le client confirme avoir ouvert le site GitHub Pages sur son téléphone Android et que le site s'ouvre et s'affiche correctement. URL : https://oyono-mathias.github.io/MIMIG-APP/

## Site MIMIG

- Sept pages conservées : Accueil, Présentation, Activités, Guides, Horaires, Contacts et Dons.
- Accueil refait selon la maquette fournie, avec priorité Android-first et mobile-first.
- Défilement vertical, contenu sans débordement horizontal, menu tactile et boutons faciles à toucher.
- Logo officiel MIMIG reçu et utilisé dans l'en-tête, le pied de page et l'icône du navigateur. L'image reste entière et n'est pas déformée.
- Quatre activités : Enseignement de la Parole, Louange et Adoration, Jeûne et Prière, Communion Fraternelle.
- Section Guides sur fond noir, avec trois couvertures de livres illustratives et un bouton vers les guides.
- Horaires : jeudi 16h00–18h00 et vendredi 12h00–13h00; localisation affichée : Bangui, République centrafricaine.
- Bouton WhatsApp flottant pendant le défilement.
- Les liens Appeler utilisent le téléphone Android (tel:); les liens WhatsApp ouvrent le numéro du ministère.
- Dons : Orange Money +236 72 55 04 51 et +236 74 39 02 09; Pata Biani +236 75 86 67 06, avec boutons Copier.
- Métadonnées Open Graph configurées avec le titre MIMIG, une description et le logo officiel. L'aperçu réel dans WhatsApp reste à tester.
- Les images Unsplash sont des photos d'exemple, non des photos du ministère. Elles doivent être remplacées par les vraies photos du client; sources et licence dans site/PHOTOS-DEMO.md.
- Les guides et couvertures sont des démonstrations; les textes officiels restent attendus.
- Le lien Facebook exact n'a pas encore été communiqué.
- L'adresse précise du lieu de rencontre à Bangui reste attendue.

## Publication

Le workflow GitHub Actions `.github/workflows/publish-site.yml` publie automatiquement le dossier `site/` à chaque push sur `main`. Le dernier workflow `Publish MIMIG website`, run **50492154297**, s'est terminé avec `completed / success` le 19 décembre 2026. GitHub Actions confirme la publication du dossier `site/`. L'outil web de l'assistant ne peut pas charger l'URL GitHub Pages, mais le client avait déjà confirmé l'ouverture sur Android. Il doit maintenant actualiser le site pour contrôler la toute dernière version.

## Application Android

L'application Flutter reste en pause. Aucun fichier Flutter n'a été modifié pendant la refonte du site. Aucun mot de passe, jeton ou clé secrète n'a été ajouté au dépôt public.

## Éléments manquants

1. Photos réelles du ministère pour remplacer les photos Unsplash d'exemple.
2. URL exacte de la page Facebook professionnelle.
3. Textes officiels des guides de méditation.
4. Adresse précise du lieu de rencontre à Bangui.

## Prochaine étape unique

Le client transmet au développeur les quatre éléments officiels manquants (photos, lien Facebook, textes des guides et adresse précise), idéalement regroupés dans un seul envoi. Aucun autre chantier ne démarre avant cette réception.


## Corrections après le dernier test Android — 19 décembre 2026

Trois défauts signalés par le client ont été corrigés dans le CSS, sans modification des textes, couleurs, numéros, pages ni du code Flutter :

1. Icônes dorées des cartes d'activités déplacées dans le coin de la photo; elles ne cachent plus la première lettre des titres.
2. Logo officiel affiché dans un masque circulaire avec une fine bordure dorée et fond blanc circulaire, sans déformation ni recadrage du visuel du logo.
3. Espace inférieur supplémentaire ajouté aux pieds de page pour éviter que le bouton WhatsApp fixe recouvre le nom complet et les liens.

Éléments encore manquants : photos réelles du ministère, URL Facebook exacte, textes officiels des guides, adresse précise à Bangui.

La seule prochaine étape après la publication réussie est d'envoyer le lien du site au client.


### Publication des trois corrections CSS — 19 décembre 2026

Le workflow `Publish MIMIG website`, run **50495807237**, est terminé avec `completed / success`. GitHub Actions confirme le succès des étapes de configuration GitHub Pages, préparation de l'artifact et publication du site. Le déploiement correspond au commit `eae5df42450a8d997f11df4045c9b67f67671bfb`.


## Décision validée par le propriétaire — espace client de gestion des contenus (19 décembre 2026)

Le propriétaire souhaite un espace privé, utilisable sur Android, où le client du ministère se connecte avec son e-mail et son mot de passe et peut publier lui-même : guides de méditation, annonces/publicités et photos. Après appui sur Publier, les contenus doivent apparaître automatiquement sur le site public.

Les informations fixes restent codées dans le site existant : logo, nom, devise, présentation, quatre activités, horaires, contacts et numéros de dons. Elles ne seront pas gérées par le tableau de bord.

Technologies décidées en principe : Firebase Authentication, Firestore (autorisation et textes), Cloudinary (photos). Le dépôt GitHub étant public, aucun secret ne sera ajouté au dépôt. Les règles de sécurité Firebase et une signature Cloudinary côté serveur sont obligatoires avant ouverture des publications.

**État : plan seulement. Aucun code ni service Firebase/Cloudinary n'a été créé ou connecté. Le développement attend la validation explicite du plan par le propriétaire.** Flutter reste en pause.


## Validation du plan et comptes existants — 19 décembre 2026

Le propriétaire valide le plan de l'espace client et confirme que Firebase et Cloudinary sont déjà créés. Configuration publique reçue : Firebase Project ID `studio-735004933-61c31`, Auth domain `studio-735004933-61c31.firebaseapp.com`, Web App ID `1:401053589774:web:72c079db32e61f2f76f75f`; Cloudinary cloud name `dk3gqt62e`. Aucun secret ni mot de passe communiqué. La clé secrète Cloudinary ne doit jamais être demandée ni placée dans GitHub.

Condition : pas de carte bancaire. Une solution de signature Cloudinary sécurisée et gratuite sans carte doit être validée avant d'écrire le moindre code. Piste envisagée : Cloudflare Workers gratuit; à vérifier au moment de l'implémentation. Les uploads Cloudinary non signés ne sont pas considérés comme une sécurité suffisante pour un espace admin.

**Étape en cours : Étape 1 — configuration Firebase par le propriétaire depuis son téléphone.** Instructions envoyées pour activer le fournisseur E-mail/Mot de passe dans Authentication. Ensuite, création Firestore en mode production; attendre une capture des régions proposées avant de choisir la région. Aucun code d'espace client, aucune règle Firestore et aucune connexion Cloudinary n'ont encore été implémentés. Flutter reste en pause.


## Connexion Firebase — intégration du 19 décembre 2026

La configuration Web complète fournie par le propriétaire est intégrée dans `site/client.js`. Le compte `oyonomathias@gmail.com` a été créé par le propriétaire dans Firebase Authentication. La connexion par e-mail/mot de passe, l'écoute de session, le refus et la déconnexion des autres e-mails, et la déconnexion volontaire sont implémentés. Les trois boutons du tableau de bord sont visibles; les formulaires ne sont pas encore actifs. Le déploiement GitHub Pages doit être vérifié après le commit. Si Firebase retourne `auth/unauthorized-domain`, ajouter `oyono-mathias.github.io` dans Authentication > Settings > Authorized domains. Règles Firestore strictes à mettre en place avant tout accès aux contenus.


## Correctif Firebase non bloquant — 19 décembre 2026

Le code des deux pages a été inspecté. L'accueil est statique et ne dépend pas de Firebase. Dans l'espace client, les imports Firebase statiques pouvaient arrêter tout le module si le CDN ne répondait pas. Ils sont remplacés par des imports dynamiques protégés par try/catch : le formulaire HTML reste visible et un message français indique l'indisponibilité. Les ressources de l'accueil sont versionnées pour éviter un cache Android ancien. Configuration vérifiée : projectId exact `studio-7350049333-61c31`, authDomain `studio-7350049333-61c31.firebaseapp.com`, storageBucket `studio-7350049333-61c31.firebasestorage.app`, sender ID `401053589774`, app ID `1:401053589774:web:72c079db32e61f2f76f75f`. Le test visuel Android reste indispensable.


## Test automatique du site publié — 19 décembre 2026

Le workflow GitHub Pages a été renforcé : après le déploiement, un second job ouvre réellement les URL publiques avec Chromium/Playwright en format mobile (393 px) et ordinateur. Il vérifie le code HTTP, le contenu visible, le titre H1, l'absence d'erreur JavaScript non interceptée, l'absence de débordement horizontal, la section Activités et les champs du formulaire de l'espace client. En cas d'échec, le workflow devient rouge et conserve captures d'écran ainsi qu'un fichier JSON dans l'artifact mimig-site-smoke-test (14 jours). Il s'agit d'une simulation de navigateur mobile, pas d'un vrai téléphone Android ni d'un test sur le réseau MTN.

Fichier du test : tests/site-smoke-test.cjs. L'espace client utilise aussi des URL versionnées pour ses CSS et JavaScript afin de réduire les problèmes de cache. Le run précédent 50513999308 avait uniquement confirmé le déploiement, pas le rendu dans un navigateur.


## Validation Android et incident réseau — 19 décembre 2026

Le propriétaire confirme que, sur son Android avec Cloudflare WARP activé, l'espace client fonctionne : connexion `oyonomathias@gmail.com`, tableau de bord et trois boutons visibles, déconnexion puis retour à la connexion. Sans WARP, MTN ne rejoint pas correctement GitHub Pages. Ce résultat indique fortement un problème de routage/accès réseau vers GitHub Pages; il ne prouve pas un défaut du code. L'hébergement reste inchangé à la demande du propriétaire, le client final étant à Bangui. Une décision d'hébergement sera prise plus tard.

### Étape 3 — sécurité Firestore puis Guides

- Code actuel : Firebase Authentication fonctionne; les trois boutons du tableau de bord sont encore des placeholders; aucun formulaire de guide ni lecture Firestore n'est activé.
- Première action : le propriétaire colle et publie les règles Firestore strictes fournies dans la conversation. Elles autorisent la lecture publique uniquement des documents `guides` publiés; seul `oyonomathias@gmail.com` peut lire les brouillons et écrire; toutes les autres collections/opérations restent refusées.
- Attendre la confirmation que les règles sont publiées avant d'écrire/activer le formulaire Guides.
- Après cette confirmation seulement : formulaire guide (titre, mois/période, résumé, texte complet), sauvegarde en brouillon ou publication; liste admin pour modifier/supprimer; page publique ne lit que les guides publiés.
- Annonces et photos non commencées. Aucun fichier Flutter modifié.


## Guides validés sur Android et annonces — 19 décembre 2026

Le propriétaire confirme le test complet réussi des guides sur Android : brouillon créé et resté privé, guide publié et visible sur la page publique, puis supprimé et disparu des deux côtés. Le module Guides est validé et ne doit pas être modifié.

Le deuxième formulaire Annonces est ajouté séparément, sans photo : titre, texte, texte et lien de bouton facultatifs (à renseigner ensemble ou à laisser vides), date de début et date de fin. La date de fin doit être au moins égale à la date de début. Mes annonces affiche le statut Brouillon/Publié et permet Modifier/Supprimer. Les annonces publiées sont affichées sur l'accueil uniquement pendant leur période; les brouillons ne sont jamais affichés. Les photos restent reportées au troisième formulaire.

Les règles Firestore complètes Guides + Annonces sont enregistrées dans docs/REGLES_FIRESTORE_ACTUELLES.txt. Le propriétaire doit les coller intégralement et publier dans Firebase avant le test de création d'un brouillon d'annonce.


## Correctif de lecture publique des annonces — 19 décembre 2026

Le propriétaire a confirmé que la création d'un brouillon fonctionne et que les règles Firestore Guides + Annonces sont publiées. Il a signalé que l'accueil public affichait un message d'erreur. Cause corrigée : la requête publique combinait status == published et startAt <= now, ce qui ajoutait un filtre de date inutile et pouvait nécessiter un index composé. La requête publique utilise maintenant uniquement where('status','==','published'), conformément aux règles; les dates startAt/endAt sont filtrées en JavaScript dans la page. Si aucune annonce publiée n'est dans sa période de diffusion, la section entière est masquée. En cas d'échec réel de lecture, la section est aussi masquée et l'erreur est seulement journalisée dans la console, sans message alarmant aux visiteurs. Les règles Firestore et le module Guides n'ont pas été modifiés.


## Diagnostic et correction approfondie du module Annonces — 19 décembre 2026

Le propriétaire a signalé qu'une annonce commencée aujourd'hui restait absente de l'accueil après une tentative de publication depuis Modifier. Inspection : les champs de modification étaient préremplis, mais les dates vides ou invalides n'étaient pas contrôlées explicitement avant la création des Timestamp. Après publication, le formulaire était réinitialisé sans ramener l'administrateur à Mes annonces; le message de succès restait dans la zone du formulaire. La liste ne proposait pas de bouton Publier direct et les longues pages n'avaient pas de raccourcis de navigation.

Corrections : validation française du titre, texte, deux dates, ordre chronologique et paire bouton/lien; création des dates à partir des composants locaux année/mois/jour pour éviter les décalages UTC; confirmation et mise à jour du statut published, publishedAt et updatedAt depuis le formulaire ou directement depuis la liste; messages de succès/échec visibles dans Mes annonces; rechargement de la liste et défilement automatique après publication; raccourcis vers les formulaires et listes et liens Retour au tableau de bord. La section publique conserve une requête Firestore limitée à status == published, filtre les dates en JavaScript et n'apparaît qu'après rendu des annonces actives. Elle reste entre la bannière et Nos Activités.

Aucune règle Firestore, aucun fichier du module Guides et aucun fichier Flutter n'a été modifié. Le test automatisé contrôle le placement de la section publique, le rendu d'une annonce active simulée et la structure des pages; il ne modifie pas la base Firebase réelle. La publication réelle d'une annonce reste à confirmer par le propriétaire sur Android après déploiement.


## Validation complète des annonces — 19 décembre 2026

Le propriétaire confirme le test fonctionnel complet sur son téléphone Android : brouillon privé; annonce publiée visible sur l'accueil lorsque la date de début est arrivée; annonces de test supprimées; section Annonces disparue de l'accueil en l'absence d'annonce active. Le module Annonces est validé en conditions réelles. Ne pas modifier guides ni annonces pendant l'étape Photos.

## Photos — étape de préparation

Aucun formulaire photo, Worker ou upload n'est encore créé. Contraintes confirmées : compte administrateur unique `oyonomathias@gmail.com`; Cloudinary cloud name `dk3gqt62e`; aucune carte bancaire; secret Cloudinary exclusivement dans les Secrets du Worker Cloudflare; vérification Firebase Auth côté serveur avant signature; galerie publique limitée aux photos publiées; brouillons privés; images dérivées compressées/redimensionnées pour affichage mobile. Prochaine action : le propriétaire crée uniquement son compte Cloudflare, en sélectionnant le plan Free et en s'arrêtant si une carte bancaire est demandée.


## Guides d'aide de l'espace client — 20 décembre 2026

Ajoutés et enregistrés dans `site/espace-client.html` : trois encadrés explicatifs placés avant les formulaires Guides, Annonces et Photos. Le texte indique les étapes de saisie, le comportement des brouillons et publications, les dates des annonces et la consigne de ne pas fermer la page pendant l'upload photo. Style compact mobile-first noir/blanc/doré. Modification limitée à cette page pour le code du site. Aucun test Android réel de ces nouveaux encadrés n'est encore confirmé; faire un contrôle visuel après publication.


## Espace client restructuré — 20 décembre 2026

La page `site/espace-client.html` comporte maintenant quatre écrans de navigation (Accueil, Guides, Annonces, Photos), une barre fixe inférieure et trois écrans de formulaire distincts. Les cartes d'accueil affichent les nombres d'éléments trouvés dans les listes Firestore chargées. Les aides sont repliables et fermées par défaut. Les actions Modifier ouvrent le formulaire correspondant; les boutons de retour ramènent à la liste; après succès de sauvegarde, l'écran de liste correspondant est réaffiché. Le code métier `client.js` et tous les services externes restent inchangés. Cette restructuration vient d'être enregistrée; les contrôles automatiques et le test Android réel restent à effectuer après publication.


## Correctifs espace client — 20 décembre 2026

Commit de code : `a96b3937413c773f1204dda828c552840fc3932c`. Seul `site/espace-client.html` a été modifié. Contrôles structurels : introduction identifiée et masquée via classe d'état authentifié synchronisée avec l'attribut `hidden` du tableau de bord; titres de section forcés sur des lignes distinctes; sept éléments SVG inline présents (trois cartes et quatre destinations de navigation); anciens glyphes remplacés. Les formulaires, IDs, gestionnaires métier et `site/client.js` restent inchangés. La validation visuelle et fonctionnelle sur téléphone Android reste à faire après publication.

## Correctif couleurs des aides — 20 décembre 2026

Commit : `5d521e05f39b19eea2e75ad566851c6f8d9774c9`. Seul `site/espace-client.html` a été modifié. Vérifications structurelles : trois accordéons présents; les trois titres sont conservés; fond noir appliqué à l'encadré et au panneau ouvert; texte des étapes blanc cassé en 1.05rem avec interligne 1.6; titre et flèche dorés; textes des étapes d'origine conservés. Les gestionnaires d'ouverture/fermeture n'ont pas été touchés. Test Android après publication requis.

## 20 décembre 2026 — Correctif CSS aides espace client

Commit `4806125900d5afeff965b39b6605afc7a884189d` dans `site/espace-client.html`. Les trois aides ont maintenant des règles explicites de fond noir pour le conteneur, le titre, le panneau ouvert, la liste et chaque étape; titre et chevron dorés; étapes blanches avec taille 1.08rem; mentions « Enregistrer comme brouillon » et « Publier » en doré gras. Les libellés et phrases restent inchangés. Le script intégré est identique avant/après. Le code est commité; publication GitHub Pages et validation sur Android restent à vérifier.

## Présentation des trois formulaires — code commité, publication à contrôler (20 décembre 2026)

Code dans `site/espace-client.html`, commit `ca19d57c66e3d44d36f6cb3dc171295b4c0f6bff`. Changements de présentation : bandeaux noirs et icônes SVG dorées; bouton Retour dans le bandeau; champs crème et focus doré; zones de texte réduites; zone photo personnalisée conservant le même input file et le même aperçu; détails facultatifs d'annonce dans `details`; dates groupées en grille; boutons Publier puis Brouillon; barre de navigation basse visible et onglet lié au formulaire actif. Aucun fichier métier ni service externe modifié. L'exécution GitHub Actions doit encore confirmer la publication et les contrôles.


## Correction présentation publique — version 33 (20 décembre 2026)

- `site/guides.html` : suppression de l'encadré technique; `guides.js` conserve le compteur des guides publiés et le message simple quand aucun guide n'est publié.
- `site/styles.css` : alignement logo + MIMIG dans les pieds de page classiques et dans le pied de page de l'accueil/galerie; style du message d'état Guides.
- `styles.css?v=33` référencé sur les huit pages publiques pour éviter l'ancien CSS en cache.
- Annonces : section masquée quand elle ne contient pas d'annonce active; aucune note technique publique trouvée. Photos : messages visiteurs déjà adaptés.
- Aucun script métier, espace client, Firebase, Firestore, Cloudinary, Cloudflare ou Flutter modifié.
- Publication et vérification visuelle Android à confirmer après Actions et test sur téléphone.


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


## 20 décembre 2026 — Refonte visuelle de la connexion administrateur (version 39)

La page `site/espace-client.html` adopte une présentation noir et doré, Android-first/mobile-first : en-tête avec logo MIMIG et lien Site public, introduction ESPACE PRIVÉ, carte de connexion sombre, champs vides, bouton doré, lien Mot de passe oublié et pied de page « MIMIG • Construire • Impacter • Transformer ». Un bouton œil permet d'afficher/masquer le mot de passe. Aucun e-mail n'est prérempli. Le message rouge « Tu es déconnecté » est supprimé; les erreurs de connexion restent affichées en français avec « vous ». La logique Firebase et les deux adresses administrateur autorisées (`oyonomathias@gmail.com` et `mimigmission@gmail.com`) sont conservées. Aucun changement aux écrans Guides, Annonces, Photos, formulaires, site public, Firestore, Cloudinary, Cloudflare ou Flutter.
 

## 20 décembre 2026 — Version 40 : page Horaires et connexion

La page `site/horaires.html` est désormais noire et dorée de haut en bas, avec cartes compactes et responsives Android-first. Les horaires et descriptions restent inchangés : Jeudi, « Rencontre du jeudi », 16h00–18h00; Vendredi, « Rencontre du vendredi », 12h00–13h00. La carte « Notre lieu de rencontre » affiche une seule fois : « 200 m derrière la Maison des Jeunes de Boy-Rabe, Bangui, République Centrafricaine. » L'icône de position reprend le pictogramme SVG du pied de page. Le bouton WhatsApp garde son lien `https://wa.me/23675866706`. Le pied de page normal reste inchangé. Sur la page de connexion, le message technique initial « Page prête. Connexion sécurisée disponible. » est supprimé; aucun texte n'apparaît à vide. La logique de connexion, les administrateurs, les fonctions, le menu, les autres pages, Firebase, Firestore, Cloudinary, Cloudflare et Flutter ne sont pas modifiés.


## Version 41 — état du correctif listes et suppression

Modifications enregistrées dans site/espace-client.html et site/client.js. Le style des trois listes est noir et doré, titres blancs corrigés, résumés gris clair, dates en haut à droite, statuts en haut à gauche, actions tactiles côte à côte et aperçus photo conservés. Actualiser est gardé sous forme de petit bouton sombre doré à droite.

La fenêtre de suppression est personnalisée et affiche le bon type (guide/annonce/photo) et le titre réel. Annulation par bouton ou clic extérieur; validation exécute la suppression et recharge la liste. Les confirmations de publication ont aussi été converties pour éliminer les boîtes natives partout. Vérification du code : zéro appel confirm() ou alert() dans site/client.js. Test réel Android après publication encore requis.


## Version 42 — chargement et erreurs de connexion

L'écran de connexion plein écran a été ajouté dans `site/espace-client.html` et son affichage piloté dans `site/client.js`. Le formulaire est masqué pendant l'authentification; le loader noir/doré présente logo, cercle rotatif, textes et barre animée. Réussite : fermeture du loader et ouverture du tableau de bord. Erreur : fermeture du loader, retour au formulaire, e-mail conservé et message dans une carte sombre bordée de rouge. Les champs e-mail/mot de passe gardent fond sombre et texte blanc avec les règles CSS anti-autofill. Cache client v42. Les deux comptes autorisés sont conservés. Test réel Android et vérification du déploiement GitHub Pages restent à effectuer.

## Version 43 — chargement global et formulaires sombres

L'écran de chargement de connexion est réutilisé pour publier, enregistrer un brouillon, enregistrer une modification, supprimer un guide/une annonce/une photo, envoyer/publier une photo, se déconnecter et actualiser les listes. Le texte du loader est changé selon l'action. Les messages de progression en ligne ont été retirés des opérations; succès et erreurs sont affichés dans des cartes sombres avec bordures or/vert ou rouge. Les formulaires restent remplis en cas d'erreur. Les trois formulaires sont en noir/doré, y compris dates, champs, zones de texte, sélecteurs et aperçu photo. Cache-busters espace client v43. Vérification de syntaxe JavaScript et contrôles statiques réussis; test Android réel et publication Pages à confirmer.



## Version 44 — couvertures facultatives des guides (21 décembre 2026)

Code ajouté : formulaire admin avec sélection/aperçu immédiat, remplacement et retrait de la couverture; upload via les fonctions Cloudinary déjà utilisées par Photos; métadonnées `coverImageUrl` et `coverPublicId` dans les documents `guides`; vignette dans Mes guides; image entière avant le titre sur la page publique et au-dessus du texte développé. L'image est facultative. Les erreurs d'upload/enregistrement sont affichées en français et les champs texte ne sont pas réinitialisés en cas d'échec. Le brouillon « Vaincre la distraction » n'a fait l'objet d'aucune opération de suppression ni de migration. Aucun changement aux règles Firestore ou au Worker. Accueil : pas de cartes de guides, uniquement le lien de menu; aucun contenu de couverture fictif ajouté. Tests Android et publication Pages restent à confirmer.


## Version 45 — présentation commerciale des guides et prix facultatif (21 décembre 2026)

Code enregistré sur `main` : `site/guides.html` et `site/guides.js` pour la refonte publique noir/doré et les commandes WhatsApp; `site/espace-client.html`, `site/client.js` et `site/client.css` pour le champ prix facultatif et son affichage dans Mes guides. Les guides publiés utilisent le champ Firestore `price` (nombre FCFA; `null` si vide). WhatsApp utilise `wa.me/23675866706` et un texte prérempli avec le titre réel. La page publique n'affiche aucun prix si la valeur est absente ou invalide, mais conserve le bouton Commander. Les couvertures sont toujours rendues en entier. Le code du brouillon et des données du guide « Vaincre la distraction » n'a pas été modifié. Vérifications statiques et publication GitHub Pages restent à effectuer; test Android réel requis. Aucun changement aux règles Firestore, services Cloudinary/Cloudflare, annonces, photos, menu, footer, autres pages ou Flutter.


## Version 48 — correctifs ciblés Guides (21 décembre 2026)

Deux fichiers du site ont été modifiés : `site/guides.html` et `site/guides.js`. Le conteneur d'état/compteur vide est supprimé après chargement réussi; le style CSS partagé qui lui donnait un fond blanc est neutralisé uniquement dans `.guides-page`. Dans le panneau de présentation, suppression de la seconde image de couverture; texte gris clair aligné à gauche et mieux espacé; bouton de commande conservé après le texte; le libellé du résumé interactif devient « Fermer la présentation » à l'ouverture et revient à « Voir la présentation » à la fermeture. Les caches de la page Guides sont passés à v48. Les autres pages publiques et l'espace client ne sont pas modifiés. Vérification visuelle Android à effectuer après publication.

## Galerie Photos publique — version 50 préparée (21 décembre 2026)

Le code de la refonte noir et or est enregistré dans `site/photos.html` et `site/photos.js`. Le compteur dynamique existant reste calculé après lecture des photos publiées. La visionneuse plein écran utilise l'image existante sans recadrage. Le propriétaire doit encore confirmer le rendu réel sur Android après publication; ne pas confondre commit GitHub et validation visuelle sur téléphone.

## Version 51 — navigation et interactions publiques codées, règles à publier

Travaux enregistrés dans GitHub : header persistant, navigation basse sur huit pages publiques (pas dans l'espace client), position du bouton WhatsApp, compteurs Like/Commenter/Partager sur les guides, photos et annonces, mémorisation locale du like, ouverture WhatsApp, partage natif/copie et liens directs par identifiant. Le module `site/engagement.js` écrit les compteurs dans une collection Firestore séparée `publicEngagement`.

**Action externe encore nécessaire :** le propriétaire doit remplacer les règles Firestore dans Firebase Console par le contenu complet de `docs/REGLES_FIRESTORE_ACTUELLES.txt`, puis cliquer sur Publier. Cette publication n'a pas été faite par GitHub et n'est pas vérifiée. Après cela, tester les trois compteurs sur Android avec deux navigateurs/appareils, les liens directs et les interactions depuis chaque type de carte.


## Version 52 — style des interactions publiques

Le style des trois actions sur Guides, Photos et Annonces est allégé : suppression des bordures et fonds individuels, séparation supérieure dorée unique, boutons alignés en trois colonnes égales, pictogrammes SVG homogènes en trait fin, nombre et libellé sous chaque icône. L'état J'aime actif est doré avec cœur rempli. Les boutons conservent une hauteur tactile de 64 px minimum et des styles focus accessibles.

Seuls site/styles.css, le rendu DOM des boutons dans site/engagement.js, les références CSS des trois pages concernées et la documentation sont modifiés. Les opérations Firestore, clés localStorage, compteurs existants et actions WhatsApp/partage restent identiques. Aucun test Android physique n'est encore confirmé.


## Version 53 — correction de disposition des boutons publics

Les boutons affichent désormais les trois éléments selon la maquette : icône SVG 26 px et compteur groupés sur une ligne, libellé centré directement dessous. Le SVG de commentaire reçoit explicitement fill=none et les attributs de trait; seul le cœur actif est rempli en doré. Les trois zones restent au minimum 68 px de haut. Le CSS mobile ancien qui écrasait l'espacement est retiré.

Changements limités à site/engagement.js, site/styles.css, aux références CSS de Guides/Photos/Accueil-Annonces et aux documents mémoire. Les handlers Firestore, localStorage, WhatsApp et partage ne changent pas. Aucun compteur Firestore n'a été lu, réinitialisé ou modifié. Test Android réel encore requis.


## Version 54 — galerie Photos (21 décembre 2026)

Le style des cartes de la galerie Photos a été ajusté pour reprendre la présentation de la maquette Facebook fournie : carte noire bordée d'or, coins arrondis, image entière, catégorie et titre centrés, puis barre d'interactions intégrée sous une ligne dorée. Les boutons J'aime, Commenter et Partager sont plus grands et gardent leurs compteurs. Le JavaScript d'interaction n'a pas été modifié. Modification limitée à `site/photos.html`; caches `styles.css?v=54` et `photos.js?v=54`. Publication GitHub Pages et test réel Android restent à vérifier après le commit.

## Version 55 — boutons sociaux compacts (21 décembre 2026)

Les trois actions sur Guides, Photos et Annonces tiennent désormais sur une seule ligne : SVG + compteur côte à côte, sans libellé sous l'icône. L'état Like actif est doré et rempli; les icônes Commenter et Partager sont en trait fin. La flèche Partager est courbée vers la droite, sans cadre. La bordure supérieure dorée reste présente et les boutons conservent une hauteur tactile d'environ 58–64 px selon la largeur du téléphone.

Fichiers : site/engagement.js, site/styles.css, site/guides.html, site/index.html, site/photos.html, site/guides.js, site/photos.js, site/announcements.js. Les imports du module sont cache-bustés en v55. Les gestionnaires, compteurs Firestore, transactions, écoute temps réel, localStorage, WhatsApp et partage restent inchangés. Aucun compteur ou document Firestore n'a été modifié. Test Android réel et état final GitHub Actions restent à vérifier.

## Version 56 — PWA et hors ligne (21 décembre 2026)

Code ajouté/modifié : site/manifest.webmanifest, site/sw.js, site/pwa.js, les huit pages publiques, site/styles.css, site/guides.js, site/photos.js, site/announcements.js, site/engagement.js, .github/workflows/publish-site.yml et la documentation.

Fonctions codées : installation autonome Android; bannière d'installation discrète refermable (masquée 7 jours); service worker précache des pages et ressources; réseau prioritaire avec repli hors ligne; cache des images déjà vues dont Cloudinary; cache Firestore persistant et affichage des guides/photos/annonces depuis le cache avant actualisation réseau; file locale idempotente des interactions; message hors ligne; spinner noir/or. Les nouvelles règles ajoutent les reçus d'événements tout en conservant les deux administrateurs.

IMPORTANT — ACTION PROPRIÉTAIRE REQUISE : le fichier docs/REGLES_FIRESTORE_ACTUELLES.txt a été mis à jour avec le jeu complet de règles v56. Il faut le coller intégralement dans Firebase Console > Firestore Database > Règles, puis cliquer Publier. Sans cela, les actions conservées localement ne pourront pas se synchroniser dans la collection publicEngagementEvents. Les anciennes règles actuellement publiées ne sont pas modifiées automatiquement par GitHub.

Non encore confirmé : réussite du workflow, publication Pages, installation Chrome Android, fonctionnement avion/hors ligne et reprise des compteurs après reconnexion. Ne pas annoncer ces tests comme réussis avant vérification.

Complément icônes : le workflow Pages installe ImageMagick et génère les trois PNG Android (192, 512 et maskable 512) depuis le logo officiel avant de publier le dossier site. Le test navigateur vérifie aussi que les icônes déclarées dans le manifest répondent correctement.


## Version 57 — état vérifié de la connexion administrateur

- `site/client.js` : normalisation de l'e-mail (trim + minuscules); mot de passe laissé strictement inchangé; messages distincts pour mot de passe incorrect, compte introuvable lorsque Firebase fournit un code distinct, adresse invalide, compte désactivé, accès admin refusé, réseau et configuration. Le code Firebase `auth/invalid-credential` ne permet pas de distinguer sûrement compte absent et mot de passe faux; le message le précise sans prétendre connaître la cause.
- `site/espace-client.html` : cache-busters `client.css?v=57` et `client.js?v=57`.
- Vérifiés : liste ADMIN_EMAILS dans le client; règle isAdmin dans docs/REGLES_FIRESTORE_ACTUELLES.txt; source Worker dans GitHub; source compilée du Worker actuellement déployé sur Cloudflare. Les deux e-mails sont exacts dans les quatre emplacements.
- Aucun appel à signInAnonymously dans `client.js` ni dans `engagement.js`; les compteurs utilisent une application Firebase nommée séparée, sans module Auth.
- Aucun changement des règles Firestore, du Worker, des contenus, compteurs, pages publiques, PWA, navigation ou formulaires. Tests de connexion réels avec le compte client encore nécessaires.


## 21 décembre 2026 — Icônes PWA et favicon MIMIG, version 58

- Image source identifiée dans le dépôt : `site/assets/logo-mimig-officiel.webp`. C'est le logo officiel complet noir et doré utilisé comme source; le logo affiché dans le header n'a pas été modifié.
- Le workflow `.github/workflows/publish-site.yml` génère les fichiers PNG dans `site/icons/` au moment de la publication : `icon-192.png` (192×192), `icon-512.png` (512×512) et `icon-512-maskable.png` (512×512).
- Les images sont redimensionnées en conservant leurs proportions, puis centrées sur un carré noir (#090909). Les icônes standard gardent une marge de 8 % autour du dessin; l'icône maskable limite le dessin aux 80 % centraux afin de respecter la zone de sécurité Android. Aucun recadrage ni étirement n'est appliqué.
- `site/manifest.webmanifest` pointe vers les trois PNG versionnés avec `?v=58`. Les huit pages publiques utilisent désormais `icons/icon-192.png?v=58` comme favicon. L'espace client est volontairement exclu.
- Aucun changement aux pages, aux contenus, aux compteurs, aux règles Firestore, au logo du header ou au code de fonctionnement hors ligne. Les PNG sont produits dans l'artefact Pages par GitHub Actions; ils ne sont pas ajoutés comme binaires au dépôt source.


## Version 61 — diagnostic et correction du blocage Photos admin

- Cause dans le code : le formulaire de nouvelle photo attendait loadPhotos() après avoir déjà placé la photo dans IndexedDB. loadPhotos() attend une lecture Firestore réseau sans délai. Une lecture bloquée pouvait donc laisser l'écran « Envoi de la photo en cours… » affiché, même si le fichier était déjà conservé localement.
- Autre risque confirmé : les requêtes de signature Worker, upload Cloudinary et écritures Firestore ne disposaient pas de délai maximal.
- Correction appliquée dans site/client.js : fin immédiate du loader après sauvegarde locale; synchronisation en arrière-plan; délais 25 s (préparation image), 20 s (jeton/Worker), 90 s (Cloudinary), 30 s (Firestore); bouton Réessayer sur les publications en attente; formulaire/fichier préservés en cas d'échec d'une modification existante; pas de suppression d'un upload lorsque le résultat Firestore est incertain.
- site/client.css ajoute le style tactile du bouton Réessayer. site/espace-client.html charge client.css?v=61 et client.js?v=61.
- Aucun changement des photos publiées, données, compteurs, règles Firestore, Worker, secrets, pages publiques ou PWA.
- À vérifier : GitHub Actions/Pages, puis test Android avec réseau stable, test hors ligne (badge d'attente), puis reprise après reconnexion. Le comportement en production n'est pas déclaré validé avant ces tests.


## Version 62 — correction des listes hors ligne de l'espace client

Diagnostic confirmé dans `site/client.js` : les trois fonctions de chargement faisaient `store.getDocs(...)` sur Firestore sans copie locale dédiée; leurs `catch` exécutaient `list.replaceChildren()`, ce qui effaçait la liste à la moindre erreur réseau. `renderPending()` ajoutait seulement les éléments de la file IndexedDB et ne pouvait pas restaurer les contenus déjà synchronisés. L'instance Firestore admin utilisait `getFirestore(app)` sans cache persistant configuré.

Correction : IndexedDB `mimig-admin-publications-v1` passe en version 2 et reçoit le magasin `snapshots`; les documents et timestamps sont sauvegardés après chaque lecture en ligne réussie. Guides, Annonces et Photos relisent cette copie si le réseau échoue. La file des publications en attente est ensuite fusionnée à la liste, les cartes en attente précédentes sont retirées avant réaffichage, et le message vide n'est montré qu'après fusion. Une indication « Hors ligne : vous voyez les contenus gardés dans ce téléphone » apparaît quand `navigator.onLine` est faux. Si aucune copie n'a encore été créée, un message demande une première ouverture en ligne au lieu d'affirmer à tort que la liste est vide. L'événement `online` et le focus relancent les trois lectures ainsi que la synchronisation.

Ressources privées versionnées v62; service worker mis à jour pour les mettre en cache. Aucun document ni compteur Firestore n'a été modifié par ce correctif. Aucune règle, aucun secret, aucun Worker, aucune page publique ni logique PWA visiteur n'a été touché. La validation finale sur un vrai téléphone reste à effectuer.
