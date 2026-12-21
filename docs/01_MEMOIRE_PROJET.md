## Publication hors ligne de l'espace client — version 60 (21 décembre 2026)

Les créations de nouveaux guides, annonces et photos peuvent être préparées hors connexion après une première connexion admin réussie sur le téléphone. L'authentification Firebase locale existante est conservée; la première connexion exige Internet. La page, le CSS et le JavaScript de l'espace client sont ajoutés au cache du service worker pour réouverture hors ligne.

Les nouvelles créations (brouillon ou publication) sont d'abord enregistrées dans IndexedDB sous une clé UUID, avec les champs et le Blob de l'image. À la reconnexion, la file se synchronise automatiquement : photo/couverture vers Cloudinary par le Worker signé, puis document Firestore avec le même UUID comme ID. L'upload Cloudinary des fichiers en attente utilise un public_id stable et overwrite pour permettre une reprise sans créer plusieurs fichiers; le document Firestore utilise setDoc sur un ID déterministe, ce qui rend la répétition idempotente. L'entrée locale n'est effacée qu'après succès Firestore.

Les listes privées affichent « En attente de connexion », puis « Publication en cours… ». En cas d'échec, un message en français est conservé avec l'entrée locale pour réessai. Une publication qui n'a pas commencé son envoi peut être annulée. Les modifications et suppressions de contenus déjà en ligne restent en ligne uniquement. Les deux administrateurs sont conservés dans client.js, Worker et règles Firestore. Aucun changement des règles Firestore n'est requis.

Fichiers : site/client.js, site/client.css, site/espace-client.html, site/sw.js, worker/mimig-photo-signature.js. Déploiement du Worker à confirmer dans Cloudflare Workers Builds; tests réels Android à effectuer par le propriétaire. Les contenus déjà publiés, pages publiques et compteurs sociaux ne sont pas modifiés.

## ÉTAT CONFIRMÉ — 20 décembre 2026 : trois modules validés sur Android

Le propriétaire confirme que les tests fonctionnels réels sont terminés et réussis :
- **Guides** : création d'un brouillon resté privé, publication visible publiquement, suppression testée.
- **Annonces** : brouillon privé, publication visible sur la page d'accueil selon les dates de début et de fin, suppression testée.
- **Photos** : sélection/envoi depuis le téléphone via Cloudinary après signature du Worker Cloudflare `mimig-photo-signature`; brouillon privé; publication visible dans la galerie publique `photos.html`; suppression testée dans Firestore et disparition de la photo du site.
- **Règles Firestore publiées** : les visiteurs ne lisent que les guides, annonces et photos publiés. Seul `oyonomathias@gmail.com` peut créer, modifier et supprimer dans ces collections. Cette adresse est un **compte administrateur de test**, à remplacer plus tard par l'adresse e-mail confirmée du client final.

**Limite connue de suppression Photos :** la suppression retire la photo de Firestore et la rend invisible sur le site, mais le fichier image correspondant reste dans Cloudinary. Le nettoyage des fichiers orphelins Cloudinary est reporté à une étape ultérieure. Ne pas annoncer que le fichier Cloudinary est supprimé.

Les tests ci-dessus sont des tests réels confirmés par le propriétaire sur son téléphone, distincts des tests automatisés Playwright. Aucun code du site ne doit être modifié lors d'une simple mise à jour de mémoire.

---

# ÉTAT ACTUEL — 20 décembre 2026 (mise à jour Photos)

Le Worker Cloudflare `mimig-photo-signature` est déployé et configuré. Vérification directe de ses bindings Production le 20 décembre 2026 : `FIREBASE_PROJECT_ID` (plain_text), `CLOUDINARY_CLOUD_NAME` (plain_text), `CLOUDINARY_API_KEY` (plain_text) et `CLOUDINARY_API_SECRET` (secret_text) sont tous présents. La valeur du secret n'a pas été lue ni exposée. Le code Worker a été étendu pour signer les uploads et les suppressions d'images dans le dossier fixe `mimig/photos`, après vérification cryptographique du Firebase ID token et de l'adresse exacte `oyonomathias@gmail.com`.

Le troisième module Photos est maintenant codé dans le site : formulaire admin avec aperçu local, titre, description facultative, catégorie, brouillon/publication; transfert direct navigateur vers Cloudinary après signature du Worker; métadonnées dans Firestore; liste Mes photos (aperçu, statut, Modifier, Publier pour brouillon, Supprimer); galerie publique séparée `site/photos.html` qui lit uniquement les documents `published`. Les livraisons de la galerie utilisent les transformations Cloudinary `f_auto,q_auto,w_1000,c_limit` et le chargement paresseux. Les images sont redimensionnées/compressées en WebP côté navigateur quand le navigateur le permet, avec conservation d'un fallback au fichier d'origine.

Les règles complètes Guides + Annonces + Photos sont dans `docs/REGLES_FIRESTORE_ACTUELLES.txt`. Le propriétaire a confirmé que ces règles ont été publiées dans Firebase et que les opérations Photos ont été testées avec succès sur Android. Le code Guides et Annonces n'a pas été modifié; les pages Flutter restent intactes. Le déploiement GitHub Pages et les tests navigateur Actions ont été vérifiés; les tests fonctionnels Android Photos sont confirmés réussis par le propriétaire. Le propriétaire confirme les tests réels Android réussis : upload Cloudinary via Worker, brouillon privé, publication dans la galerie et suppression Firestore. Limite : le fichier image supprimé reste dans Cloudinary et devra être nettoyé plus tard. Aucun secret n'a été ajouté à GitHub.

---


## Connexion Cloudflare Workers Builds depuis GitHub — 19 décembre 2026

Le propriétaire confirme que le Worker Cloudflare existant est créé sous le nom exact `mimig-photo-signature` et que son adresse est `https://mimig-photo-signature.oyonomathias.workers.dev`. L'éditeur Cloudflare sur téléphone ne permet pas de remplacer facilement tout le code; la méthode retenue est désormais Cloudflare Workers Builds connecté au dépôt GitHub.

Le dépôt contient maintenant `wrangler.toml` à sa racine. Il déclare le nom exact du Worker et le point d'entrée `worker/mimig-photo-signature.js`. Aucun secret ni variable runtime n'est déclaré dans Wrangler ou GitHub. Le propriétaire ajoutera ultérieurement les variables et le secret directement dans les paramètres Cloudflare du Worker.

Réglages Workers Builds : branche `main`; Build command vide; Deploy command `npx wrangler deploy`; Root directory vide (valeur par défaut `/`, racine du dépôt). La connexion GitHub et le premier déploiement automatique restent à effectuer et vérifier.


## Compte Cloudflare et Worker de signature — 19 décembre 2026

Le propriétaire confirme avoir créé un compte Cloudflare avec `oyonomathias@gmail.com`, être arrivé au tableau de bord et n'avoir fourni aucune carte bancaire. Le code initial du Worker de signature Cloudinary est enregistré dans `worker/mimig-photo-signature.js` (commit `ca804a5582a5b5811fcdcc6372203ca9cc7e0061`). Il vérifie le jeton Firebase ID (signature Google, issuer, audience, expiration) et n'accepte que `oyonomathias@gmail.com`; CORS limite les navigateurs à l'origine GitHub Pages MIMIG; il signe uniquement `folder=mimig/photos`.

Le Worker n'est pas encore créé dans Cloudflare, publié ou configuré. Aucun secret n'a été ajouté. Configuration attendue dans Cloudflare : `FIREBASE_PROJECT_ID` (texte, `studio-7350049333-61c31`), `CLOUDINARY_CLOUD_NAME` (texte, `dk3gqt62e`), `CLOUDINARY_API_KEY` (texte, à copier depuis Cloudinary), `CLOUDINARY_API_SECRET` (Secret, saisi directement par le propriétaire dans Cloudflare, jamais dans GitHub/conversation). La clé API publique n'est pas le secret; seule l'API Secret doit être de type Secret.
# 01 — MÉMOIRE DU PROJET MIMIG

## Identité officielle

- Nom complet : Mission Internationale des Modèles d'Impact des Générations.
- Devise : Construire, Impacter, Transformer les Générations.
- Pays et ville : République centrafricaine, Bangui.
- Couleurs : noir, blanc et doré.
- Dépôt : https://github.com/Oyono-Mathias/MIMIG-APP
- Branche principale : main.
- Visibilité : dépôt public, décision prise et appliquée par le client le 19 décembre 2026 pour tester gratuitement GitHub Pages.
- Le client sait que le site gratuit sera coupé si le dépôt redevient privé.
- Avant livraison au client, décider entre garder le dépôt public, déplacer le site vers un autre hébergement, ou utiliser un nom de site propre au client.
- Sécurité : ne jamais ajouter de mot de passe, clé privée, jeton ou autre secret dans ce dépôt public.

## Situation et ordre de priorité

Le client confirme que la page Facebook professionnelle du ministère est déjà créée. Il a demandé un site internet et une page professionnelle. Il n'a pas confirmé les audios.

**Ordre confirmé :**
1. Réaliser et publier le site internet MIMIG.
2. Garder le projet Android Flutter existant en pause dans le même dépôt, sans l'effacer.
3. Reprendre et terminer l'application mobile après le site, en particulier si le client confirme le besoin de diffuser des audios.

Ne pas inventer de contenus audio officiels ni engager le chantier audio sans confirmation.

## Site internet — périmètre demandé

Le site doit être léger, rapide sur téléphone et utilisable avec une connexion faible. Il est réalisé en HTML, CSS et JavaScript simple, et non en Flutter Web. Aucun Firebase ni Cloudinary pour cette première version.

Pages demandées :
1. Accueil : identité, devise, Bangui, bouton WhatsApp et bouton Voir les activités.
2. Présentation : présentation du ministère.
3. Activités : Enseignement de la Parole de Dieu, Louange et Adoration, Jeûne et Prière, Communion.
4. Guides de méditation : liste et lecture des textes; deux guides EXEMPLE en attendant les vrais textes.
5. Horaires et lieu : jeudi 16h00–18h00, vendredi 12h00–13h00, Bangui, République centrafricaine.
6. Contacts : appels vers +236 75 86 67 06, +236 72 55 04 51, +236 74 39 02 09; WhatsApp vers +236 75 86 67 06 et +236 74 39 02 09; e-mail mimigmission@gmail.com.
7. Dons : Orange Money +236 72 55 04 51 et +236 74 39 02 09; Pata Biani +236 75 86 67 06; bouton Copier pour chaque numéro.
8. Bouton vers la page Facebook professionnelle; URL officielle à ajouter après réception du lien exact.

## Informations manquantes

- Vraies photos du ministère à la place des photos libres d'exemple.
- Lien exact de la page Facebook professionnelle.
- Photos officielles du ministère.
- Textes officiels des guides de méditation.
- Adresse précise du lieu à Bangui.
- Présentation institutionnelle détaillée, responsables et historique, à confirmer avant publication définitive.

## Application Android — en pause

L'application Flutter déjà commencée reste conservée dans lib/, pubspec.yaml et test/. Ne pas modifier ni supprimer son code pendant le chantier du site.

La vision initiale de l'application reste archivée : auditeurs sans compte, compte administrateur unique, Firebase Firestore/Auth pour les données et Cloudinary pour les médias, téléchargement hors ligne. Ces services ne sont pas branchés. La confirmation du besoin audio et la reprise du mobile seront décidées après le site.


## Mise à jour du site — 19 décembre 2026

Le client confirme que le site s'ouvre et s'affiche sur son téléphone Android. La page d'accueil a été redessinée selon sa maquette, en Android-first/mobile-first. Le vrai logo officiel transmis en image a été intégré dans le header, le footer et l'icône de site. Quatre cartes avec images sont présentes : Enseignement de la Parole, Louange et Adoration, Jeûne et Prière, Communion Fraternelle. Les photos Unsplash sont uniquement des exemples à remplacer par les photos du client. Les couvertures de livres de méditation sont des maquettes graphiques, et les textes restent des exemples.

Restent à recevoir : photos réelles du ministère, URL Facebook exacte, vrais textes des guides de méditation, adresse précise à Bangui. Le bouton WhatsApp flottant reste visible sur les pages. Le menu mobile peut être fermé en sélectionnant un lien, en touchant hors du menu ou avec Échap sur clavier.


## Corrections finales après retour Android — 19 décembre 2026

Le client a demandé trois corrections limitées : les icônes rondes des quatre activités ne doivent plus masquer la première lettre des titres; les logos de l'en-tête et du pied de page sont affichés dans un cercle à fine bordure dorée pour masquer les coins blancs du fichier source sans déformer le logo; le pied de page réserve une marge inférieure suffisante pour que le bouton WhatsApp flottant ne masque aucun texte ni lien.

Les éléments toujours manquants sont les vraies photos du ministère, l'URL exacte de Facebook, les vrais textes des guides et l'adresse précise à Bangui. La seule prochaine étape après publication est d'envoyer le lien du site au client.


## Espace client — administrateur de test (19 décembre 2026)

Administrateur de test autorisé : `oyonomathias@gmail.com`. Aucun autre e-mail n'est autorisé actuellement; `mimigmission@gmail.com` n'est pas autorisé. Quand le client confirmera son adresse, elle remplacera celle de test, qui sera retirée; le client deviendra l'unique administrateur. Première interface ajoutée : `site/espace-client.html`, `site/client.css`, `site/client.js`; connexion Firebase Auth, contrôle exact de l'e-mail, déconnexion des autres comptes, récupération du mot de passe et trois boutons Ajouter un guide/annonce/photo. Les formulaires ne sont pas encore actifs. Clé API Web Firebase manquante : ne pas l'inventer; le propriétaire la récupère dans Paramètres du projet > Général > application Web > Config. Les règles Firestore strictes doivent être installées avant tout branchement de données. Aucun mot de passe demandé ni enregistré.


## Connexion Firebase activée dans le code — 19 décembre 2026

Le propriétaire a fourni la configuration de son application Web Firebase et confirmé avoir créé l'utilisateur administrateur `oyonomathias@gmail.com` dans Authentication > Users. La configuration complète est intégrée dans `site/client.js` : Project ID `studio-7350049333-61c31`, Auth domain `studio-7350049333-61c31.firebaseapp.com`, Storage bucket `studio-7350049333-61c31.firebasestorage.app`, Messaging Sender ID `401053589774`, App ID `1:401053589774:web:72c079db32e61f2f76f75f`. L'adresse de test reste l'unique adresse autorisée côté interface. Le propriétaire a choisi et conserve son mot de passe. Ne jamais l'enregistrer dans GitHub ni le demander.


## Test Android de l'espace client et diagnostic MTN/WARP — 19 décembre 2026

Le propriétaire confirme un test réussi sur son téléphone Android : connexion avec `oyonomathias@gmail.com`, affichage du tableau de bord et de ses trois boutons, puis déconnexion avec retour à la page de connexion. Le test a été effectué avec Cloudflare WARP activé. Sans WARP, sa connexion MTN n'accède pas correctement à GitHub Pages et le site reste en chargement. Le dépôt, le code et l'hébergement ne sont pas modifiés pour ce motif; le propriétaire demande de conserver GitHub Pages pour le moment, car le client final est à Bangui. Revoir l'hébergement ultérieurement avec son accord.

Le chantier espace client reprend par les règles Firestore, puis uniquement après leur installation confirmée par le propriétaire, le formulaire Guides. Les annonces et photos restent reportées.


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


## Validation réelle du module Annonces — 19 décembre 2026

Le propriétaire confirme le test complet sur téléphone Android : brouillon privé; annonce publiée visible sur l'accueil lorsque sa date de début est arrivée; annonces de test supprimées; section Annonces automatiquement absente lorsqu'il ne reste aucune annonce active. Le module Annonces est validé. Ne pas le modifier pendant le chantier Photos, sauf demande explicite ou bug confirmé.

## Historique — préparation du troisième formulaire Photos (supersédée le 20 décembre 2026)

Le propriétaire demande un formulaire Photos : sélectionner une image du téléphone, titre, description facultative, catégorie, enregistrer en brouillon ou publier; gestion Mes photos (Brouillon/Publié, Modifier, Supprimer); galerie publique affichant uniquement les photos publiées; images allégées automatiquement pour connexion faible. Cloudinary cloud name `dk3gqt62e`. Seul `oyonomathias@gmail.com` est autorisé à envoyer. Aucun visiteur ne doit pouvoir téléverser vers Cloudinary.

Contraintes absolues : aucune carte bancaire; la clé secrète Cloudinary ne doit jamais être demandée, envoyée dans la conversation ou stockée dans GitHub. Étudier un Cloudflare Worker gratuit qui vérifie le jeton Firebase Authentication et l'e-mail exact avant de signer l'upload Cloudinary. Ne pas commencer le code avant création et vérification du compte Cloudflare et configuration du secret directement dans le tableau de bord Cloudflare par le propriétaire. Avancer une seule étape à la fois.


## Aide intégrée à l'espace client — 20 décembre 2026

La page `site/espace-client.html` présente maintenant, juste au-dessus de chacun des formulaires Guides, Annonces et Photos, un petit encadré d'aide en français simple. Chaque encadré explique les étapes de saisie, la différence entre brouillon privé et publication publique; celui des photos rappelle d'attendre la fin de l'envoi sans fermer la page. Présentation mobile-first, fond noir, texte blanc et accents dorés. Aucun formulaire, bouton, code Firebase/Cloudinary/Cloudflare, règle Firestore ou fichier Flutter n'a été modifié.


## Restructuration de l'espace client — 20 décembre 2026

La page `site/espace-client.html` est réorganisée en une interface de type application mobile : écran Accueil, écran Mes guides, écran Mes annonces, écran Mes photos, et écrans de formulaire séparés pour ajouter ou modifier chaque type de contenu. Une barre de navigation fixe en bas donne accès à Accueil, Guides, Annonces et Photos après connexion seulement. L'accueil affiche les compteurs calculés à partir des éléments réellement rendus dans les listes chargées depuis Firestore, ainsi que l'e-mail connecté et l'action Déconnexion. Les aides de publication sont repliables et fermées par défaut. Les formulaires conservent leurs champs, identifiants et boutons d'origine. La logique de `client.js`, Firebase, Firestore, Cloudinary, le Worker et Flutter n'a pas été modifiée.


## Correctifs visuels de l'espace client — 20 décembre 2026

Dans `site/espace-client.html` uniquement : le bloc d'introduction « ESPACE PRIVÉ » est masqué dès que le tableau de bord est connecté et reste visible sur la connexion; les liens « ← Accueil » et les titres dorés des écrans Guides, Annonces et Photos sont affichés sur deux lignes distinctes; les icônes des trois cartes et de la navigation basse sont remplacées par des SVG intégrés dorés (maison, livre ouvert, haut-parleur, paysage). Les fonctions métier et `site/client.js` ne sont pas modifiés. Version de test demandée : `espace-client.html?v=29`. Test Android réel à effectuer.

## Couleurs des trois aides de publication — 20 décembre 2026

Dans `site/espace-client.html` uniquement, les trois accordéons d'aide Guides, Annonces et Photos retrouvent un fond noir uniforme lorsqu'ils sont fermés comme ouverts. Le titre et la flèche restent dorés; les étapes sont blanc cassé, avec une taille de caractère augmentée pour la lecture sur Android; une fine bordure dorée entoure chaque encadré. Les textes des étapes et le comportement ouvrir/fermer sont inchangés. Version de test : `espace-client.html?v=30`.

## 20 décembre 2026 — Correction renforcée des couleurs des trois aides

Après le retour Android signalant un intérieur blanc et un titre noir, le fichier vérifié est `site/espace-client.html`, qui contient les trois aides Guides, Annonces et Photos servies par GitHub Pages. Le CSS des aides a été renforcé avec des sélecteurs explicites et `!important` sur le fond noir de l'encadré, du bouton titre, du panneau ouvert, de la liste et de chaque étape; les titres/chevrons sont dorés et les étapes blanches en caractères plus grands. Les expressions existantes « Enregistrer comme brouillon » et « Publier » sont enveloppées dans `<strong>` pour les afficher en doré gras. Aucun texte, script, fonction, fichier de service ou autre page n'a été modifié. Commit code : `4806125900d5afeff965b39b6605afc7a884189d`. Publication et contrôle Android à confirmer séparément.

## Refonte visuelle des trois formulaires — 20 décembre 2026

Le commit `ca19d57c66e3d44d36f6cb3dc171295b4c0f6bff` modifie uniquement la présentation dans `site/espace-client.html` : bandeau noir avec icône SVG dorée et bouton Retour pour Guide/Annonce/Photo; champs crème à bordure dorée et focus renforcé; zones de texte moins hautes; zone de sélection photo personnalisée avec aperçu conservé; Options supplémentaires repliables pour les deux champs facultatifs de l'annonce; dates en colonnes adaptatives; Publier placé avant Brouillon avec styles distincts; navigation basse conservée visible et onglet associé actif pendant chaque formulaire. Les IDs des champs, attributs `data-status`, gestionnaires Firebase/Cloudinary et `site/client.js` ne sont pas modifiés. Publication à vérifier via Actions avant de donner le lien de test.


## Présentation publique — correction version 33 (20 décembre 2026)

Le site public masque désormais le texte technique d'introduction de la page Guides. L'état vide affiche uniquement le message destiné aux visiteurs; lorsqu'il existe des guides publiés, le compteur et les cartes continuent d'être affichés. Les messages publics des annonces et de la galerie photos restent formulés pour les visiteurs. Les pieds de page des pages publiques alignent horizontalement le logo rond et le mot MIMIG, centrés verticalement avec un espacement régulier. Aucun code métier ni service distant n'a été modifié.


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


## Espace client — listes noir et doré et confirmation personnalisée (version 41, 20 décembre 2026)

Les listes Mes guides, Mes annonces et Mes photos sont désormais directement sur le fond noir de l'espace client. Chaque élément est une carte sombre légèrement contrastée, bordure dorée discrète et coins arrondis; statut en haut à gauche, période/date en haut à droite, titre blanc gras et résumé gris clair. Les boutons Modifier/Supprimer sont côte à côte, larges et contrastés; les photos conservent leur aperçu dans la carte. Les boutons Actualiser sont conservés, compacts, sombres, dorés et alignés à droite au-dessus des listes. Les aides noires et dorées et les boutons Ajouter dorés sont préservés.

La suppression des guides, annonces et photos utilise une fenêtre MIMIG centrée, noire et dorée, avec icône poubelle, titre selon le type et nom réel de l'élément. « Non, garder » ou un clic hors fenêtre ferme sans action; « Oui, supprimer » lance la suppression Firestore puis recharge immédiatement la liste. Les publications rapides d'annonces/photos utilisent également une confirmation personnalisée afin qu'aucune boîte native ne subsiste. Aucun appel confirm() ni alert() ne reste dans site/client.js.

Fichiers touchés : site/espace-client.html (structure de la fenêtre, CSS de présentation, cache client.css?v=41 et client.js?v=41) et site/client.js (remplacement limité des confirmations natives par window.mimigConfirm; opérations Firestore et Cloudinary, formulaires, statuts et authentification préservés). Les deux administrateurs autorisés restent oyonomathias@gmail.com et mimigmission@gmail.com. Aucun service Firebase/Firestore/Cloudinary/Cloudflare, règle de sécurité, code Flutter, page publique, menu ou footer public n'a été modifié.

À tester sur Android : affichage des trois listes, cartes photos, suppression avec « Non, garder », clic extérieur et « Oui, supprimer »; vérifier aussi les confirmations de publication. Version de test : espace-client.html?v=41.


## 20 décembre 2026 — Connexion plein écran version 42

À la soumission de la connexion dans `site/espace-client.html`, le formulaire est remplacé par un écran noir plein écran : logo rond au centre, grand anneau doré animé, MIMIG doré, textes de patience blancs/gris et barre dorée animée. Le pied de chargement reprend la devise courte. Le chargement est retiré dès que la connexion réussit ou échoue. En cas d'erreur, le formulaire revient, l'adresse e-mail reste saisie et le message français est présenté dans une carte sombre bordée de rouge discret. Le message « Connexion en cours… » sous le formulaire a été supprimé du traitement JavaScript. Les champs e-mail et mot de passe restent sombres avec texte blanc, y compris en remplissage automatique Android/WebKit. La connexion Firebase et les deux administrateurs autorisés restent inchangés : oyonomathias@gmail.com et mimigmission@gmail.com. Fichiers modifiés : site/espace-client.html et site/client.js; cache CSS/JS v42. Aucun changement aux écrans de gestion, site public, Firestore, Cloudinary, Cloudflare ou Flutter. Aucun mot de passe ni secret ajouté.

## 20 décembre 2026 — Version 43 : chargement commun aux actions et formulaires noir/doré

Dans l'espace client, le même écran plein écran noir/doré que celui de la connexion sert maintenant à signaler les actions longues. Le texte central est adapté : publication, enregistrement du brouillon, enregistrement, suppression, envoi de photo, déconnexion et actualisation des listes. Le formulaire et les autres contrôles sont recouverts pendant l'action, et un verrou empêche le double déclenchement. Le chargement disparaît à la fin; les messages de réussite apparaissent dans des cartes sombres bordées d'or/vert et les erreurs dans des cartes sombres bordées de rouge. Les valeurs saisies sont conservées lors d'un échec. Les trois formulaires Guides, Annonces et Photos ont désormais cartes, champs, dates, zones de texte, sélecteurs et aperçus en noir/doré; boutons Publier dorés, brouillons sombres bordés d'or, Annuler sombre bordé de gris. Les champs utilisent un style anti-autoremplissage et un schéma de couleurs sombre. Les deux administrateurs oyonomathias@gmail.com et mimigmission@gmail.com et la logique métier Firebase/Firestore/Cloudinary restent inchangés. Références CSS/JS v43. Aucune modification du site public, du menu, du pied de page, de Cloudflare ou de Flutter.



## Couvertures facultatives des guides — version 44 (21 décembre 2026)

Les guides peuvent désormais avoir une couverture facultative. Dans l'espace client, le formulaire Ajouter/Modifier affiche un sélecteur d'image, aperçu immédiat sans recadrage, boutons Changer/Enlever; formats JPG/PNG/WebP, 10 Mo maximum. L'envoi réutilise strictement le circuit Photos : Firebase ID token, Worker Cloudflare `mimig-photo-signature`, signature côté serveur et upload direct vers Cloudinary. Les métadonnées sont enregistrées dans le document Firestore `guides` via `coverImageUrl` et `coverPublicId`; aucun changement de règles Firestore n'est requis. Les couvertures restent facultatives et les anciens guides sans image restent compatibles. La page publique affiche la couverture entière avant le titre de la carte et en haut du texte ouvert, avec `object-fit: contain`. Le brouillon existant « Vaincre la distraction » n'est pas supprimé ni transformé. Accueil : aucune carte de guide n'y est actuellement présentée, seulement un lien de navigation vers Guides; aucun faux visuel n'a donc été ajouté. Version cache espace client 44. Test Android réel à effectuer après publication Pages.


## Version 45 — Guides vendus avec commande WhatsApp (21 décembre 2026)

La page publique Guides adopte un fond noir intégral et des cartes charbon à bordure dorée. Les couvertures restent entières (`object-fit: contain`). Chaque guide publié affiche période, titre, résumé, prix facultatif `price` formaté en FCFA si renseigné, bouton Commander sur WhatsApp vers `https://wa.me/23675866706` avec message personnalisé contenant le titre, puis « Voir la présentation ». La présentation ouverte montre aussi la couverture entière et un bouton de commande en bas du texte. Le compteur et le badge MIMIG ont été retirés. L'espace client ajoute le champ facultatif Prix (FCFA), enregistre `price` comme nombre ou `null`, et affiche le prix dans Mes guides. Le guide existant « Vaincre la distraction » n'a pas été édité ni migré; son prix reste à saisir par l'administrateur. L'accueil ne comporte toujours aucune carte de guide. Aucun autre écran public, menu, footer, annonce, photo, règle Firestore, secret ou service externe n'a été modifié. Cache page Guides et espace client v45.


## Version 48 — corrections de la page publique Guides

La page Guides ne conserve plus le conteneur du compteur/état lorsqu'il a chargé les guides : le paragraphe `#public-guides-message` est retiré du DOM après chargement réussi. Une règle CSS locale à `.guides-page` neutralise aussi l'ancienne carte blanche appliquée par le style partagé au message d'état, afin qu'aucune barre blanche vide ne subsiste. La présentation ouverte ne duplique plus la couverture : seule la grande couverture de la carte reste visible. Le texte développé est aligné à gauche, gris clair, avec interligne et espacement entre paragraphes; le bouton Commander WhatsApp reste à la fin. Le libellé bascule entre « Voir la présentation » et « Fermer la présentation ». Cache-busters de la page Guides en v48. Aucune autre page publique, espace client, menu, footer, données guides, Firestore, Cloudinary ou Cloudflare n'a été modifié.

## Galerie Photos publique — refonte visuelle version 50 (21 décembre 2026)

- `site/photos.html` : page isolée par `body.photo-gallery-page`; fond noir sur tout le contenu, en-tête « NOS SOUVENIRS » doré espacé, titre serif blanc cassé et compteur gris clair conservé dans `#public-photos-message`. Cache-busters CSS partagé, script galerie et script de navigation en `v=50`.
- Styles locaux à Photos uniquement : cartes charbon légèrement plus claires, bordure dorée fine, coins très arrondis; image pleine largeur avec hauteur automatique et `object-fit: contain` afin de ne pas couper les côtés; catégorie dorée espacée, titre serif et description facultative sans bloc vide. Grille Android en une colonne, deux colonnes sur tablette et trois sur grand écran.
- `site/photos.js` : compteur calculé à partir du nombre réel de documents publiés possédant une image; clic, Entrée ou Espace ouvre une boîte de dialogue plein écran; image entière, titre et bouton Fermer. Les métadonnées Firestore, titres, catégories, descriptions, URLs et fichiers Cloudinary ne sont pas modifiés.
- Le menu, le pied de page, l'espace client, les autres pages et les règles Firebase restent inchangés. Aucun secret ajouté.

## Navigation publique et interactions sociales — version 51 (21 décembre 2026)

- Les huit pages publiques (`index.html`, `presentation.html`, `activites.html`, `guides.html`, `photos.html`, `horaires.html`, `contacts.html`, `dons.html`) reçoivent une barre basse fixe à cinq destinations : Accueil, Annonces, Guides, Photos, Contact. La barre n'est pas ajoutée à `espace-client.html`.
- `site/styles.css` : header public persistant (`position: sticky; top: 0`), barre basse noire et bordure dorée, marge basse pour le contenu/footer, bouton WhatsApp remonté au-dessus de la barre. Espacements conditionnés à la présence de la barre pour ne pas modifier l'espace client.
- `site/engagement.js` : module commun utilisant `publicEngagement/{type}_{documentId}`. Les compteurs `likes`, `comments`, `shares` sont partagés via Firestore et affichés en temps réel. Le like est réversible et mémorisé dans `localStorage` par téléphone/navigateur; commenter ouvre WhatsApp vers +23675866706 avec le titre et le lien; partager utilise `navigator.share`, sinon copie le lien.
- `site/guides.js`, `site/photos.js`, `site/announcements.js` ajoutent les trois actions aux cartes publiques, sans modifier les documents de contenu. Les liens directs utilisent `?id=` pour les guides/photos et `?announcement=` pour les annonces; l'élément ciblé est mis en évidence et amené à l'écran. Les annonces publiées partagées restent consultables même après la fin de leur période.
- `docs/REGLES_FIRESTORE_ACTUELLES.txt` contient le jeu complet de règles v51, conservant les deux admins (`oyonomathias@gmail.com`, `mimigmission@gmail.com`) et autorisant uniquement les modifications des compteurs publics.
- IMPORTANT : les nouvelles règles doivent encore être collées et publiées manuellement dans Firebase Console. Tant que ce n'est pas fait, les lectures/écritures des compteurs peuvent être refusées. L'absence de compte ne permet pas de garantir une protection anti-fraude absolue : localStorage limite les likes répétés sur le même navigateur, mais peut être effacé ou contourné.


## 21 décembre 2026 — Version 52 : présentation légère des interactions

Les boutons J'aime, Commenter et Partager des cartes publiques Guides, Photos et Annonces adoptent une présentation sans cadre individuel : une seule séparation dorée, trois colonnes de même largeur, icônes SVG en trait fin et libellés compacts sous les icônes. Le bouton J'aime devient doré et son cœur se remplit lorsque l'appareil a liké. Les zones tactiles restent hautes et larges pour Android.

Cette version est strictement visuelle : les compteurs Firestore (likes, comments, shares), l'écoute en temps réel, le like réversible mémorisé dans localStorage, l'ouverture WhatsApp +23675866706 et le partage natif/copie ne sont pas modifiés. Aucun compteur ni document Firestore n'est réinitialisé ou migré. Header, navigation basse, espace client et autres pages sont conservés.


## 21 décembre 2026 — Version 53 : alignement icône, compteur et libellé

Correction de présentation des actions J'aime, Commenter et Partager sur les cartes publiques Guides, Photos et Annonces. Chaque bouton présente maintenant une ligne compacte icône + nombre, puis le libellé juste en dessous. Les SVG sont explicitement tracés sans remplissage (sauf le cœur lorsqu'un like est actif), avec une taille de 26 px. La bulle de commentaire est une vraie icône SVG en trait, sans emoji ni remplissage. La séparation dorée et les grandes zones tactiles Android sont conservées.

Aucune logique de comptage ou d'action n'est changée : compteurs Firestore existants, écoute temps réel, like réversible/localStorage, WhatsApp +23675866706 et partage natif/copie sont conservés. Aucun document ou nombre Firestore n'a été modifié. Header, navigation basse, espace client et autres pages préservés.


## Version 54 — galerie Photos, présentation des interactions façon Facebook (21 décembre 2026)

La galerie publique `site/photos.html` présente chaque photo dans une carte noire à bordure dorée arrondie. Le titre et la catégorie sont centrés sous l'image; la barre J'aime / Commenter / Partager est intégrée dans la même carte, sous une ligne dorée, avec icônes agrandies, compteurs et libellés. Le rendu reprend la maquette fournie par le propriétaire. Les images restent affichées sans recadrage et ouvrent la visionneuse au toucher. Les fonctions d'interaction et compteurs existants ne changent pas. Version de cache portée à 54. Aucun changement à Firestore, aux données, aux règles, aux annonces, aux guides, à l'espace client ou à Flutter.

## Version 55 — boutons d'interaction sur une seule ligne (21 décembre 2026)

Les boutons J'aime, Commenter et Partager des guides, photos et annonces affichent maintenant uniquement l'icône et son compteur côte à côte, répartis sur une seule ligne. Les mots sous les icônes sont supprimés. Le cœur actif reste rempli en doré; la bulle et la flèche de partage sont en trait fin. L'icône Partager est une flèche courbée vers la droite sans carré.

Les opérations et données ne changent pas : transactions Firestore, compteurs en direct, like réversible et clé localStorage, ouverture WhatsApp et partage natif/copie. Aucun document ni compteur Firestore n'a été lu, réinitialisé ou modifié. Les changements concernent les pages publiques Guides, Photos et Accueil/Annonces; espace client, header, navigation basse, pied de page et autres pages restent préservés. Cache CSS et import du module d'interaction en version 55. Test Android et publication Pages à confirmer.

## PWA MIMIG — version 56 (21 décembre 2026)

Le site public est équipé d'une base PWA installable Android : site/manifest.webmanifest, site/sw.js, site/pwa.js. Le manifest déclare MIMIG, affichage autonome, fond/thème noir et logo officiel WebP pour les icônes. Les huit pages publiques référencent le manifest et le script PWA. L'espace client n'enregistre pas le service worker et reste réseau uniquement.

Le service worker précache les pages publiques, CSS, scripts, manifest et logo; les navigations utilisent le réseau en priorité avec une copie de secours; les fichiers statiques se servent du cache tout en vérifiant le réseau; les images déjà consultées, y compris Cloudinary, sont mises en cache. Le SDK Firebase hébergé sur gstatic est aussi conservé pour permettre le chargement des modules en mode hors ligne. Les contenus Guides, Photos et Annonces essaient d'abord le cache Firestore local puis se mettent à jour depuis le serveur. Le cache Firestore persistant utilise persistentLocalCache et persistentMultipleTabManager.

Les compteurs d'engagement utilisent une file locale par événement dans localStorage (un identifiant unique par clic). Les compteurs sont optimistes à l'écran; à la reconnexion, chaque événement est envoyé dans une transaction Firestore avec un reçu immuable publicEngagementEvents/{eventId}. Le reçu rend les tentatives répétées idempotentes, évitant les doubles comptages. Le Like conserve son état dans la clé locale existante mimig-liked-{type}-{id}. Les compteurs et documents déjà existants ne sont ni migrés ni réinitialisés.

IMPORTANT : les règles Firestore complètes v56 sont dans docs/REGLES_FIRESTORE_ACTUELLES.txt. Elles conservent les deux administrateurs et les règles existantes, et ajoutent la collection publicEngagementEvents. Elles doivent être collées et publiées manuellement par le propriétaire dans Firebase Console avant que les actions en attente puissent se synchroniser. Tant que ces règles ne sont pas publiées, les actions restent dans le téléphone et ne seront pas confirmées par Firebase.

Test Android réel, installation PWA, navigation hors ligne, cache Cloudinary, synchronisation après reconnexion et publication GitHub Pages restent à confirmer par les contrôles Actions et le propriétaire.

Complément icônes Android v56 : les fichiers PNG 192×192, 512×512 et 512×512 maskable sont générés automatiquement depuis le logo officiel pendant le workflow GitHub Pages, puis inclus dans l'artefact publié. Ils ne sont pas des fichiers sources séparés dans le dépôt.


## 21 décembre 2026 — Diagnostic de connexion administrateur version 57

Le code de `site/client.js` contient exactement les deux administrateurs autorisés : `oyonomathias@gmail.com` et `mimigmission@gmail.com`. L'e-mail saisi est maintenant nettoyé des espaces extérieurs et converti en minuscules avant l'appel Firebase Auth; le mot de passe est transmis sans modification. Le contrôle d'autorisation reste après l'authentification. Les erreurs Firebase explicites sont traduites séparément; `auth/invalid-credential` reste volontairement un message combiné, car Firebase peut l'utiliser pour un mot de passe incorrect ou un compte introuvable. Le code de connexion n'appelle pas signInAnonymously et le module d'engagement utilise une autre application Firebase sans Auth. Le Worker source et le Worker déployé ont tous deux été lus : les deux e-mails sont présents exactement. Les règles Firestore version 56 contiennent aussi les deux adresses. Aucun mot de passe, secret, contenu publié, compteur ou règle n'a été modifié.


## 21 décembre 2026 — Icônes PWA et favicon MIMIG, version 58

- Image source identifiée dans le dépôt : `site/assets/logo-mimig-officiel.webp`. C'est le logo officiel complet noir et doré utilisé comme source; le logo affiché dans le header n'a pas été modifié.
- Le workflow `.github/workflows/publish-site.yml` génère les fichiers PNG dans `site/icons/` au moment de la publication : `icon-192.png` (192×192), `icon-512.png` (512×512) et `icon-512-maskable.png` (512×512).
- Les images sont redimensionnées en conservant leurs proportions, puis centrées sur un carré noir (#090909). Les icônes standard gardent une marge de 8 % autour du dessin; l'icône maskable limite le dessin aux 80 % centraux afin de respecter la zone de sécurité Android. Aucun recadrage ni étirement n'est appliqué.
- `site/manifest.webmanifest` pointe vers les trois PNG versionnés avec `?v=58`. Les huit pages publiques utilisent désormais `icons/icon-192.png?v=58` comme favicon. L'espace client est volontairement exclu.
- Aucun changement aux pages, aux contenus, aux compteurs, aux règles Firestore, au logo du header ou au code de fonctionnement hors ligne. Les PNG sont produits dans l'artefact Pages par GitHub Actions; ils ne sont pas ajoutés comme binaires au dépôt source.


## Version 61 — correction du blocage d’envoi des photos dans l’espace client (21 décembre 2026)

Le parcours de création d'une nouvelle photo enregistre d'abord le formulaire et le fichier dans IndexedDB, puis lançait une synchronisation en arrière-plan. Il attendait ensuite loadPhotos() (lecture réseau Firestore) avant de fermer l'écran plein écran. Cette attente pouvait rester suspendue si Firestore ne répondait pas. Les appels Worker de signature et Cloudinary n'avaient également aucun délai maximal.

Corrections dans site/client.js :
- Après l'enregistrement local d'une nouvelle photo, le formulaire se ferme et le loader se termine sans attendre le rechargement Firestore. L'envoi continue en arrière-plan; la carte locale porte le statut « En attente de connexion » ou « Publication en cours… ».
- Délais limités : préparation image 25 s, jeton Firebase 20 s, Worker 20 s, Cloudinary 90 s, écriture Firestore 30 s.
- Les erreurs conservent la publication locale (Blob + champs) et exposent un bouton « Réessayer » dans la liste des publications en attente.
- Pour la modification d'une photo existante, l'ID de document est utilisé comme identifiant stable de média lors d'un nouvel upload. Le formulaire et le fichier sélectionné restent disponibles après échec.
- Un upload potentiellement réussi n'est plus supprimé automatiquement si l'écriture Firestore renvoie un délai dépassé, afin d'éviter de casser un document qui aurait été enregistré tardivement.
- Le rechargement de la liste après une sauvegarde réussie est lancé sans bloquer le loader.

Fichiers modifiés : site/client.js, site/client.css, site/espace-client.html (cache-busters client.css/client.js v61). Aucune modification des pages publiques, contenus publiés, compteurs, règles Firestore, Worker Cloudflare, secrets, ni du code PWA/service worker. Le diagnostic est basé sur le chemin de code; un test réel Android et la vérification de GitHub Actions restent nécessaires.


## Version 62 — listes privées disponibles hors ligne (21 décembre 2026)

L'espace client conserve désormais dans IndexedDB une copie locale des dernières listes Guides, Annonces et Photos récupérées avec Internet. Les dates Firestore sont sérialisées puis restaurées en Timestamp pour préserver l'édition et l'affichage. En cas d'échec réseau, les listes utilisent cette copie au lieu d'être vidées. Les créations encore en attente dans la file IndexedDB sont fusionnées à l'affichage avec le badge « En attente de connexion » et le bouton « Réessayer » si une erreur existe. Le rendu retire les anciennes cartes en attente avant de les recréer, afin d'éviter les doublons. Au retour du réseau, les trois listes sont rechargées et les publications en attente sont synchronisées.

Important : la première copie locale est créée après une ouverture de chaque liste avec Internet sous la version 62. Une mise à jour ne peut pas reconstituer rétroactivement des documents qui n'ont jamais été copiés sur cet appareil. Si aucune copie n'existe encore, l'écran le dit clairement et ne prétend pas qu'il n'y a aucune publication. Le service worker passe à v62 et met en cache les nouvelles ressources privées. Aucun contenu Firestore, compteur, règle, Worker, page publique ou comportement PWA visiteur n'a été modifié. Test Android réel requis.
