## 21 décembre 2026 — Publication hors ligne de l'espace client, version 60

- Ajout d'une base IndexedDB mimig-admin-publications-v1 / store publications, avec UUID, données de formulaire, Blob d'image, état et message d'erreur.
- Les créations Guides, Annonces et Photos sont d'abord mises en file locale; les éditions existantes conservent le flux Firebase en ligne.
- Synchronisation automatique au retour réseau, au focus et au retour dans l'onglet. État sending réinitialisé en attente après redémarrage.
- Les images en attente utilisent le Worker de signature Cloudinary avec uploadPublicId stable, public_id signé et overwrite; le résultat est persisté localement avant l'écriture Firestore.
- Firestore reçoit setDoc(collection, uuid, data); une reprise réécrit le même document au lieu d'en créer un deuxième. La file locale n'est supprimée qu'après succès.
- L'espace client, son CSS et son JS sont ajoutés au shell du service worker; la navigation admin utilise un cache de secours hors ligne. La logique de cache des visiteurs reste inchangée.
- Badges dorés, messages d'échec, conservation des données et annulation des éléments qui ne sont pas en cours d'envoi.
- Règles Firestore et comptes admin inchangés. Tests GitHub Actions, déploiement Worker Cloudflare et tests Android en mode avion à confirmer.

## 21 décembre 2026 — Version 48 : correction des défauts de la page Guides

Suppression du paragraphe `#public-guides-message` du DOM après chargement réussi des guides, et neutralisation de son ancien style de carte blanche dans la seule page Guides. La présentation ouverte n'ajoute plus une seconde image de couverture; le texte est aligné à gauche, gris clair, interligne 1.8 et espacement entre paragraphes; bouton Commander conservé en bas. Le résumé interactif bascule entre « Voir la présentation » et « Fermer la présentation » suivant l'état `details.open`. Cache-busters `styles.css?v=48` et `guides.js?v=48` dans `site/guides.html`. Fichiers modifiés : `site/guides.html`, `site/guides.js`, puis documentation. Aucun autre fichier de page, espace client, menu, footer, contenu de guide, règle Firestore ou service Cloudinary/Cloudflare modifié. Publication et test réel Android à confirmer.

## 21 décembre 2026 — Version 45 : prix et commande des guides

Refonte commerciale de la page publique Guides : fond noir intégral, cartes charbon à bordure dorée discrète, affiches entières sans recadrage, période en doré, titre blanc, résumé gris clair, prix facultatif en FCFA, bouton doré « Commander sur WhatsApp » et lien « Voir la présentation ». La commande ouvre le numéro +236 75 86 67 06 avec un message dynamique « Bonjour, je veux commander le guide [titre]. ». La présentation développée est également noir/doré, montre la couverture en entier et ajoute le bouton Commander après le texte. Retrait du compteur de guides et du badge MIMIG. Dans le formulaire admin, ajout du champ facultatif Prix (FCFA) entre Résumé et Texte complet; `site/client.js` enregistre `price` comme nombre ou `null`, préremplit la modification et affiche le montant dans Mes guides sous le résumé. Le guide « Vaincre la distraction » n'a pas été édité; le prix sera saisi par le client. Fichiers modifiés : `site/guides.html`, `site/guides.js`, `site/espace-client.html`, `site/client.js`, `site/client.css`. Cache-busters v45. Aucune modification aux autres pages, menu, footer, annonces, photos, règles Firestore, Cloudinary, Cloudflare, secrets ou Flutter. Publication Pages et test Android à confirmer.

## 21 décembre 2026 — Version 45 : prix et commande des guides

Refonte commerciale de la page publique Guides : fond noir intégral, cartes charbon à bordure dorée discrète, affiches entières sans recadrage, période en doré, titre blanc, résumé gris clair, prix facultatif en FCFA, bouton doré « Commander sur WhatsApp » et lien « Voir la présentation ». La commande ouvre le numéro +236 75 86 67 06 avec un message dynamique « Bonjour, je veux commander le guide [titre]. ». La présentation développée est également noir/doré, montre la couverture en entier et ajoute le bouton Commander après le texte. Retrait du compteur de guides et du badge MIMIG. Dans le formulaire admin, ajout du champ facultatif Prix (FCFA) entre Résumé et Texte complet; `site/client.js` enregistre `price` comme nombre ou `null`, préremplit la modification et affiche le montant dans Mes guides. Le guide « Vaincre la distraction » n'a pas été édité; le prix sera saisi par le client. Fichiers modifiés : `site/guides.html`, `site/guides.js`, `site/espace-client.html`, `site/client.js`, `site/client.css`. Cache-busters v45. Aucune modification aux autres pages, menu, footer, annonces, photos, Firestore rules, Cloudinary, Cloudflare, secrets ou Flutter. Publication Pages et test Android à confirmer.

## 20 décembre 2026 — Confirmation des tests réels réussis : Guides, Annonces, Photos

Le propriétaire confirme que les essais fonctionnels sur son téléphone Android sont terminés et réussis :
- Guides : brouillon privé, publication publique et suppression testés.
- Annonces : brouillon privé, publication sur la page d'accueil en respectant les dates de début/fin, et suppression testés.
- Photos : sélection et envoi depuis le téléphone vers Cloudinary après signature du Worker Cloudflare mimig-photo-signature; brouillon privé; publication visible dans la galerie publique photos.html; suppression testée côté Firestore et photo disparue du site.
- Règles Firestore publiées : visiteurs en lecture seulement sur les documents publiés des collections guides, announcements et photos; seul oyonomathias@gmail.com peut créer, modifier et supprimer.

L'adresse oyonomathias@gmail.com est un compte administrateur de test et devra être remplacée par l'adresse confirmée du client final lorsqu'elle sera connue.

**Limite connue :** lors de la suppression d'une photo, le document Firestore est supprimé et la photo n'est plus visible sur le site, mais le fichier reste dans Cloudinary. Le nettoyage de ces fichiers Cloudinary est reporté à plus tard.

Aucun code du site n'a été modifié dans cette mise à jour de mémoire. Les modules Guides et Annonces restent validés et ne doivent pas être altérés sans demande explicite.

---

## 20 décembre 2026 — Création du troisième formulaire Photos

- Vérification Cloudflare : quatre bindings Production présents; secret confirmé uniquement par présence et type.
- Worker étendu pour signer les uploads et les suppressions Cloudinary sous `mimig/photos`, toujours après validation du Firebase ID token et du compte admin exact.
- Ajout du formulaire Photos dans l'espace client, aperçu image, titre, description facultative, catégorie, brouillon et publication.
- Ajout de Mes photos avec aperçu, statut, Modifier, Publier pour brouillons et Supprimer.
- Upload direct navigateur vers Cloudinary; Firestore conserve les métadonnées; aucun secret côté navigateur/GitHub.
- Ajout de la galerie publique `photos.html` avec filtre Firestore publié uniquement, transformations Cloudinary et lazy loading.
- Ajout des règles Firestore combinées Guides/Annonces/Photos.
- Ajout des tests Playwright et contrôles syntaxiques dans GitHub Actions.
- Guides et annonces laissés intacts; aucun code Flutter modifié.
- Déploiement et test navigateur Actions à confirmer; règles Firestore à publier par le propriétaire; tests réels Android à effectuer.

---
# 19 décembre 2026 — Préparation du déploiement automatique Cloudflare Workers Builds

- Le propriétaire confirme que le Worker Cloudflare `mimig-photo-signature` est créé et communique son URL : `https://mimig-photo-signature.oyonomathias.workers.dev`.
- L'édition manuelle du code dans Cloudflare étant difficile depuis son téléphone Android, décision de connecter le Worker existant au dépôt GitHub avec Workers Builds.
- Création à la racine de `wrangler.toml` : Worker `mimig-photo-signature`, entrée `worker/mimig-photo-signature.js`, compatibilité datée du 19 décembre 2026.
- Aucun secret, API Secret Cloudinary ou variable runtime ajouté à GitHub.
- Réglages recommandés Workers Builds : branche `main`; Build command vide; Deploy command `npx wrangler deploy`; Root directory vide (racine `/`).
- La connexion Cloudflare-GitHub et le déploiement issu du dépôt restent à faire et à vérifier.
- Prochaine étape unique : le propriétaire connecte le dépôt `Oyono-Mathias/MIMIG-APP` depuis le Worker > Settings > Builds.

# 19 décembre 2026 — Compte Cloudflare créé et code Worker préparé

- Le propriétaire confirme avoir créé son compte Cloudflare avec `oyonomathias@gmail.com`, être dans le tableau de bord, sans demande de carte bancaire.
- Création dans GitHub de `worker/mimig-photo-signature.js` (commit `ca804a5582a5b5811fcdcc6372203ca9cc7e0061`).
- Le code vérifie le Firebase ID token via la clé publique Firebase, valide le projet et les claims, et n'autorise que `oyonomathias@gmail.com`; l'origine navigateur est limitée au domaine GitHub Pages MIMIG; seule la signature du dossier fixe `mimig/photos` est permise.
- Aucun secret ni variable Cloudinary n'a été ajouté à GitHub. Le Worker n'est pas encore créé ni publié dans Cloudflare.
- Prochaine étape unique : créer le Worker `mimig-photo-signature` dans le tableau de bord Cloudflare, coller le fichier complet depuis GitHub et publier. Configurer les variables et secrets après que le Worker existe.

# 19 décembre 2026 — Validation complète des annonces et préparation Photos

- Le propriétaire confirme le test complet sur son téléphone Android : brouillon privé; annonce publiée visible sur l'accueil dès que sa date de début est arrivée; suppression des annonces de test; section Annonces disparue lorsque plus aucune annonce active n'existe.
- Le module Annonces est validé en conditions réelles. Les guides restent validés. Ne pas modifier ces deux modules pendant le chantier Photos.
- Début de préparation du troisième formulaire Photos, sans code ajouté : sélection d'une photo du téléphone, titre, description facultative, catégorie, brouillon/publication, liste Mes photos, galerie publique limitée aux publications, réduction automatique des images.
- Sécurité imposée : seul `oyonomathias@gmail.com` peut téléverser; Cloudinary cloud name `dk3gqt62e`; secret Cloudinary jamais demandé, jamais placé dans GitHub ni dans la conversation. Piste retenue à vérifier : Cloudflare Worker gratuit validant le jeton Firebase Auth et l'e-mail avant de signer l'upload.
- Aucun changement aux guides, annonces, règles Firestore, ni code Flutter.
- Étape unique : le propriétaire crée un compte Cloudflare sur https://dash.cloudflare.com/sign-up, plan Free seulement; arrêt immédiat si une carte bancaire est demandée. Aucun Worker ni secret à créer pour le moment.

# 19 décembre 2026 — Première intégration de la gestion des guides

- Le propriétaire confirme explicitement que les règles Firestore sont publiées.
- Lecture des documents canoniques et inspection des fichiers du site avant modification.
- Tableau de bord remplacé par un gestionnaire Guides : titre, période, résumé, texte complet; enregistrer en brouillon ou publier; liste, modification et suppression.
- La page publique effectue une requête filtrée `where('status', '==', 'published')`; les brouillons ne sont pas visibles publiquement.
- Rendu des textes via les API DOM/textContent pour éviter l'interprétation HTML du contenu Firestore.
- Annonces et photos non activées; aucun changement Flutter.
- Run GitHub Actions `50520811304` terminé avec succès : job de déploiement et test Playwright sur pages publiées (mobile et ordinateur) tous deux verts. Le test navigateur confirme les pages publiées et les contrôles visuels/JavaScript du workflow; il ne remplace pas un test Firestore authentifié sur le téléphone.
- Étape suivante unique : le client teste l'enregistrement d'un brouillon depuis Android avec WARP activé.

# 19 décembre 2026 — Correctif affichage et Firebase non bloquant

- Inspection de `site/index.html`, `site/espace-client.html`, CSS et JavaScript associés.
- L'accueil ne dépend pas de Firebase. Dans l'espace client, les imports Firebase statiques arrêtaient le module si le CDN ne répondait pas; remplacés par des imports dynamiques protégés.
- La page affiche désormais un message français en cas d'indisponibilité Firebase sans bloquer le formulaire HTML.
- Project ID confirmé caractère par caractère depuis la configuration fournie : `studio-7350049333-61c31`.
- Publication GitHub Pages à contrôler; le rendu Android reste à tester.

# 19 décembre 2026 — Décision espace client, en attente de validation du plan

- Le propriétaire décide que le client du ministère publiera lui-même guides de méditation, annonces/publicités et photos depuis un espace protégé par e-mail et mot de passe.
- Le bouton Publier devra rendre le contenu visible automatiquement sur le site public.
- Les informations stables (logo, nom, devise, présentation, quatre activités, horaires, contacts, numéros de dons) restent codées en dur.
- Architecture retenue en principe : Firebase Authentication + Firestore pour authentification/autorisation et textes; Cloudinary pour les photos.
- Le dépôt GitHub est public : aucun mot de passe ni secret ne doit y être ajouté. Les règles Firestore et une fonction serveur de signature Cloudinary sont des conditions de sécurité.
- Aucun code n'a été écrit et aucun compte/service n'a été créé ou connecté.
- Prochaine étape unique : obtenir la validation du plan détaillé présenté au propriétaire.

# 19 décembre 2026 — Publication des trois corrections visuelles

- Workflow `Publish MIMIG website`, run 50495807237 : `completed / success`.
- Les étapes « Configurer GitHub Pages », « Préparer le site » et « Publier le site » ont réussi.
- Déploiement correspondant au commit `eae5df42450a8d997f11df4045c9b67f67671bfb`.
- Prochaine étape unique : envoyer le lien du site au client.

# 19 décembre 2026 — Trois corrections visuelles finales demandées sur Android

- Lecture de la mémoire officielle `docs/00` à `docs/07` avant intervention.
- Défaut 1 corrigé : icônes rondes déplacées dans le coin de la photo des cartes d'activités pour laisser les titres entièrement lisibles.
- Défaut 2 corrigé : logos en-tête et pied de page affichés dans un cercle à fine bordure dorée; fond blanc carré masqué par le masque circulaire, logo conservé sans déformation.
- Défaut 3 corrigé : espace inférieur ajouté aux pieds de page pour que le bouton WhatsApp flottant ne cache plus le nom du ministère ni les liens.
- Changements limités au CSS; aucun texte, numéro, page, couleur ou fichier Flutter modifié.
- Éléments manquants : vraies photos, lien Facebook exact, vrais guides, adresse précise à Bangui.
- Prochaine étape unique après publication : envoyer le lien du site au client.

# 19 décembre 2026 — Publication finale de la refonte et confirmation Android

- Le client confirme que le site MIMIG s'ouvre et s'affiche sur son téléphone Android.
- Derniers ajustements : logo officiel non recadré, cartes d'activités plus lisibles, menu et cibles tactiles renforcés, images de démonstration redimensionnées pour les connexions mobiles.
- Le workflow GitHub Pages `Publish MIMIG website`, run **50492154297**, est terminé avec le statut `completed / success`.
- Les étapes de configuration Pages, préparation de l'artifact et publication ont réussi. Le dossier publié est `site/`.
- L'outil de navigation web de l'assistant ne parvient pas à charger le domaine GitHub Pages; cela ne contredit pas la confirmation d'affichage fournie par le client.
- Le client doit actualiser le site sur son Android pour contrôler la toute dernière version.
- Photos Unsplash toujours provisoires; URL Facebook exacte, textes des guides et adresse précise à Bangui encore attendus.
- Flutter n'a pas été modifié.

# 19 décembre 2026 — Confirmation Android et ajustements finaux

- Le client confirme explicitement que le site GitHub Pages s'ouvre et s'affiche bien sur son téléphone Android.
- La maquette et le logo officiel ont été transmis dans la conversation.
- Ajustements finaux : logo affiché en entier (pas de masque circulaire), cartes d'activités plus lisibles sur téléphone, zones tactiles renforcées et images Unsplash redimensionnées/compressées par le CDN.
- La page d'accueil reste Android-first/mobile-first; les quatre activités, dont Communion Fraternelle, sont présentes.
- Les photos utilisées sont des exemples libres sous licence Unsplash, à remplacer par les vraies photos du ministère.
- Le titre, la description et le logo officiel sont configurés dans les métadonnées de partage. Le partage réel dans WhatsApp reste à tester.
- Prochaine étape unique : recevoir les vraies photos, l'URL Facebook exacte, les vrais textes des guides et l'adresse précise à Bangui.

# 19 décembre 2026 — Publication de la refonte de l'accueil

- Le workflow `Publish MIMIG website`, run 50491107608, s'est terminé avec le statut `completed / success`.
- Configuration GitHub Pages, préparation de l'artifact et publication ont toutes réussi.
- Le site publié est le dossier `site/` du dépôt unique.
- L'outil de navigation externe n'a pas pu charger le domaine; le client doit donc actualiser le site sur son téléphone Android pour confirmer l'affichage de cette nouvelle version.
- Le workflow de publication a été ajusté pour s'exécuter sur chaque push vers main.
- Prochaine étape unique : retester la nouvelle page sur Android.

# 19 décembre 2026 — Refonte de l'accueil en Android-first/mobile-first

- Le client a testé GitHub Pages sur son téléphone Android et confirme que le site s'ouvre et s'affiche correctement.
- Réception de la maquette du site et du vrai logo officiel MIMIG.
- Refonte de la page d'accueil dans le style de la maquette : bandeau sombre avec photo de louange, identité complète, devise, boutons WhatsApp et activités, quatre cartes d'activités, guides représentés comme des livres, horaires et pied de page noir.
- Le vrai logo officiel remplace le logo temporaire dans l'en-tête, le pied de page et l'icône de site.
- Les quatre activités comprennent Communion Fraternelle.
- Photos Unsplash libres d'utilisation ajoutées comme images d'exemple; leurs auteurs et liens sont consignés dans site/PHOTOS-DEMO.md. Elles doivent être remplacées par les photos réelles du client.
- Ajout du bouton WhatsApp flottant sur toutes les pages. Menu mobile refermable par sélection, clic extérieur ou Échap.
- Métadonnées de partage MIMIG mises à jour avec le logo officiel, le titre et la description. Test de l'aperçu dans WhatsApp encore à faire.
- Pages existantes conservées : présentation, activités, guides, horaires, contacts et dons. Les numéros et boutons Copier restent en place.
- Aucun code Flutter modifié; aucun secret ajouté au dépôt public.
- Restent manquants : photos officielles, URL Facebook exacte, vrais guides, adresse précise à Bangui.
- Prochaine étape unique : recevoir les éléments officiels manquants pour remplacer les contenus provisoires.

# 05 — JOURNAL DU PROJET

Journal chronologique. Ajouter les nouvelles entrées en haut. Ne jamais effacer les anciennes entrées.

## 19 décembre 2026 — Déploiement GitHub Pages réussi, vérification externe en attente

- Le client confirme avoir sélectionné Settings > Pages > Build and deployment > Source > GitHub Actions; GitHub a affiché « GitHub Pages source saved ».
- Relance de la tentative 2 du workflow run 50488350053.
- Statut final GitHub Actions : completed / success. Les étapes de configuration, préparation de l'artifact et publication ont réussi.
- Le journal d'action indique « Created deployment » puis « Reported success! »; URL de destination déclarée : https://oyono-mathias.github.io/MIMIG-APP/.
- L'artifact github-pages.zip a été créé et envoyé; seul le dossier site/ est publié.
- Essai d'ouverture avec l'outil web : « URL is not accessible via this tool ». Le conteneur de test ne résout pas le domaine non plus. Cette limitation ne démontre pas que le site est hors ligne; elle empêche de certifier une réponse HTTP et l'affichage réel.
- Le lien n'est donc pas présenté comme vérifié à ce stade.
- Aucun code Flutter modifié. Le dépôt public reste l'unique dépôt; aucun secret ne doit y être ajouté.
- Éléments encore attendus : vrai logo, photos, lien Facebook exact, vrais guides, adresse précise à Bangui.
- Prochaine étape unique : le client teste l'adresse sur son téléphone et confirme l'affichage, ou transmet l'erreur exacte.

## 19 décembre 2026 — Première tentative de publication bloquée (historique)

- Le client a lui-même rendu public le dépôt unique Oyono-Mathias/MIMIG-APP pour tester gratuitement GitHub Pages; aucun nouveau dépôt ne doit être créé.
- Le client sait que si le dépôt redevient privé, le site gratuit sera coupé.
- Avant livraison, décider si le dépôt reste public, si le site est déplacé vers un autre hébergement, ou si un nom de site propre au client est configuré.
- Rappel sécurité : ne jamais ajouter de mot de passe, clé privée, jeton ou secret au dépôt public.
- Workflow .github/workflows/publish-site.yml : publication automatique sur push vers main si site/** ou le workflow change; déclenchement manuel conservé. Seul site/ est publié.
- Commit de configuration initiale : 769f1ca2828393ddb58bcd9f18bc0bd94746c53d. Run 50488241967 : échec car Pages n'était pas activé.
- Commit de tentative d'activation automatique : d892dea78c5cb02b75dbcdb71b603265f49766e4. Run 50488350053 : échec « Resource not accessible by integration » pendant la création du site Pages, même avec enablement: true.
- Limite identifiée : le jeton de l'intégration GitHub Actions ne peut pas activer le service Pages. Le propriétaire doit sélectionner Settings > Pages > Build and deployment > Source > GitHub Actions.
- URL https://oyono-mathias.github.io/MIMIG-APP/ non publiée et non vérifiée.
- Aucun code Flutter modifié. Les workflows Android ont été déclenchés par les commits de documentation, sans modification des sources Flutter.
- Prochaine étape unique : le propriétaire sélectionne GitHub Actions comme source dans les paramètres Pages; après cela, relancer le déploiement et vérifier le lien.

## 19 décembre 2026 — Nouvelle priorité : site internet MIMIG

- Le client confirme que la page Facebook professionnelle du ministère est déjà créée.
- Il a demandé un site internet et une page professionnelle, mais n'a pas confirmé les audios.
- Nouvelle décision : réaliser le site internet en premier.
- L'application Flutter déjà commencée reste dans le dépôt, en pause, sans suppression ni modification de son code.
- Le site est réalisé dans site/ en HTML, CSS et JavaScript simple; pas de Flutter Web, Firebase ou Cloudinary.
- Création des sept pages : accueil, présentation, activités, guides, horaires et lieu, contacts, dons.
- Ajout de deux guides de méditation de démonstration clairement marqués EXEMPLE.
- Ajout des actions Appeler, WhatsApp, e-mail et copier les numéros de dons.
- Ajout d'un bouton Facebook en attente du lien exact de la page.
- Le logo officiel n'est pas dans le dépôt; une marque SVG provisoire est utilisée et clairement signalée comme temporaire.
- Ajout des métadonnées de partage, d'un sitemap, de robots.txt et du fichier .nojekyll.
- Ajout du workflow .github/workflows/publish-site.yml, déclenché manuellement uniquement.
- Vérification du dépôt : le dépôt est privé. GitHub Pages gratuit exige un dépôt public; les dépôts privés nécessitent un plan compatible. Aucune modification de visibilité n'a été faite.
- Le site n'est pas encore publié; aucun lien public n'est donc annoncé comme fonctionnel.
- Aucun fichier Flutter n'a été modifié.
- Prochaine étape unique : obtenir la confirmation du client concernant le plan GitHub ou son autorisation explicite de rendre le dépôt public.

## 19 décembre 2026 — Corrections visuelles de l'application après test sur téléphone

- Le client confirme que l'APK précédente est installée sur son téléphone Android et qu'elle s'ouvre sur l'écran Accueil.
- Le chemin docs/MEMOIRE-PROJET.md n'existait pas à ce moment-là; lecture du guide obligatoire docs/00_LIRE_EN_PREMIER.md et des documents canoniques 01 à 07.
- Vérification des exécutions GitHub Actions : le run n°27 était encore en cours lors du contrôle; le run n°26 avait terminé avec succès.
- Aucun fichier du logo officiel MIMIG n'était présent dans le dépôt.
- Commit code : 514767898393721fa686c4a9450e23a40ff128b3.
- Fichiers modifiés : lib/data/demo_data.dart, lib/screens/home_screen.dart, lib/screens/audio_list_screen.dart.
- Ajout d'images de couverture distantes, de durées indicatives et de boutons Lecture dorés.
- Réduction de la taille et de la visibilité du cadenas Admin.
- Remplacement de l'icône étoilée par une marque typographique MIMIG temporaire.
- Les durées des audios de démonstration sont indicatives, non mesurées.
- Run n°28 vérifié terminé avec succès le 19 décembre 2026. Artifact Android publié sous mimig-android-apk.
- Aucune connexion Firebase ou Cloudinary ajoutée.
- Le client a ensuite redéfini la priorité en faveur du site.

## 19 décembre 2026 — Réorganisation de la mémoire

- Création de huit documents canoniques docs/00 à docs/07.
- Migration des informations utiles des anciens documents techniques.
- README racine modifié pour imposer la lecture de docs/00_LIRE_EN_PREMIER.md.
- Un résumé redondant docs/MEMOIRE-PROJET.md a été supprimé le 19 décembre 2026 afin de conserver une seule mémoire officielle.

## 19 décembre 2026 — Correction du contrôle d'analyse Flutter

- Le run n°24 a échoué sur des diagnostics informatifs de dépréciation.
- Workflow modifié pour utiliser flutter analyze --no-fatal-infos; warnings et erreurs restent bloquants.
- Commit : 4470c2ee0a3aef4214c46653ead71a743de4e060.
- Les runs n°25 et n°26 ont réussi.

## 19 décembre 2026 — Démarrage du projet

- Définition de l'identité MIMIG et création du dépôt.
- Démarrage du prototype Flutter sans Firebase.
- Création des écrans, données de démonstration, lecteur et workflow Android.


## 19 décembre 2026 — Plan validé et démarrage de l'étape Firebase

- Le propriétaire valide le plan de l'espace client et demande une progression étape par étape depuis son téléphone.
- Firebase déjà créé : Project ID `studio-735004933-61c31`, Auth domain `studio-735004933-61c31.firebaseapp.com`, Web App ID `1:401053589774:web:72c079db32e61f2f76f75f`.
- Cloudinary déjà créé : cloud name `dk3gqt62e`.
- Le propriétaire ne communiquera jamais la clé secrète Cloudinary; ne jamais la demander ni l'ajouter au dépôt public.
- Condition : solution de signature d'upload gratuite sans carte bancaire. Piste à vérifier : Cloudflare Workers gratuit; un preset Cloudinary non signé ne protège pas réellement l'accès admin.
- Étape actuelle : le propriétaire active Email/Password dans Firebase Authentication. Ensuite, création Firestore en mode production, avec validation de la région à partir d'une capture d'écran.
- Aucun code d'espace client écrit. Aucun changement Flutter.


## 19 décembre 2026 — Branchement Firebase Auth

Le propriétaire a envoyé la configuration complète Firebase Web et confirmé la création du compte `oyonomathias@gmail.com` dans Authentication > Users. Configuration intégrée dans `site/client.js` avec le project ID `studio-7350049333-61c31`. L'authentification e-mail/mot de passe, l'autorisation de l'adresse de test, la déconnexion automatique des autres e-mails, la récupération du mot de passe et la déconnexion manuelle sont actives dans le code. Publication Pages déclenchée par le commit; résultat à contrôler dans Actions. Les trois formulaires restent inactifs; Firestore rules restent à sécuriser avant les données.


# 19 décembre 2026 — Ajout du test navigateur automatique après publication

- Constat : le workflow Pages précédent se terminait en succès après le déploiement, sans ouvrir le site dans un navigateur. Cela ne prouvait pas que l'utilisateur voyait une page correcte.
- Ajout d'un job test-publication dépendant du job de déploiement dans .github/workflows/publish-site.yml.
- Ajout de tests/site-smoke-test.cjs basé sur Playwright/Chromium : accueil et espace client, en tailles mobile (393 px) et ordinateur.
- Contrôles : HTTP réussi, corps visible et non vide, H1 présent, pas d'erreur JavaScript non interceptée, pas de débordement horizontal, section Activités visible, formulaire et champs de connexion visibles.
- Les captures PNG et resultats.json sont conservés comme artifact mimig-site-smoke-test pendant 14 jours, même en cas d'échec.
- Ajout de paramètres de version sur CSS/JS de l'espace client pour contourner le cache navigateur.
- Ce test simule une fenêtre mobile Chromium; il ne certifie pas un vrai appareil Android, le navigateur exact du client ou le réseau MTN.
- Le nouveau run doit être examiné avant de conclure. Le workflow précédent 50513999308 était vert uniquement pour la publication, sans contrôle du rendu.


# 19 décembre 2026 — Test espace client Android et début de l'étape 3

- Le propriétaire confirme un test Android réussi avec `oyonomathias@gmail.com` : connexion, tableau de bord et trois boutons visibles, puis déconnexion et retour à la page de connexion.
- Le test a été réalisé avec Cloudflare WARP activé. Sans WARP, la connexion MTN n'accède pas correctement à GitHub Pages. Le problème est noté comme un problème probable de routage réseau opérateur vers GitHub Pages, sans preuve d'un défaut du code.
- À la demande du propriétaire, aucun changement d'hébergement maintenant; le client final est à Bangui et la question sera réévaluée plus tard.
- Étape 3, ordre confirmé : sécurité Firestore d'abord; attendre la confirmation de publication des règles; ensuite activer uniquement le formulaire Guides et sa liste de gestion. Annonces et photos ne sont pas commencées.
- À ce stade, aucun formulaire ni aucune opération Firestore n'est encore activé dans `site/client.js`.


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


## 20 décembre 2026 — Vérification et publication du module Photos

- Vérification de la branche `main` et des fichiers Photos : formulaire `#photo-form`, aperçu local, sélection JPG/PNG/WebP (10 Mo max), titre, description facultative, catégorie, brouillon/publication, liste Mes photos, modification, publication des brouillons, suppression et retour au tableau de bord.
- Vérification du transfert : jeton Firebase ID transmis au Worker Cloudflare; signature limitée au dossier `mimig/photos`; envoi direct du navigateur vers Cloudinary; métadonnées dans Firestore. Aucun secret n'est présent dans le dépôt.
- Vérification de la galerie `site/photos.html` : lecture filtrée `status == published`, transformations `f_auto,q_auto,w_1000,c_limit`, `loading=lazy`, `decoding=async`.
- Règles complètes des collections `guides`, `announcements` et `photos` disponibles dans `docs/REGLES_FIRESTORE_ACTUELLES.txt`. Le propriétaire doit encore les coller et les publier dans Firebase avant le test fonctionnel Photos.
- GitHub Actions `Publish MIMIG website` run 50607584294 (#80) : `completed / success`; publication Pages et tests Playwright mobile/ordinateur réussis. Le test Photos utilise des données simulées; il ne teste pas l'authentification réelle, Cloudinary ni Firestore réel.
- Guides et Annonces conservés sans modification. Prochaine étape unique : publier les règles Firestore complètes, puis tester Photos sur Android bouton par bouton.


### 20 décembre 2026 — Aides de publication dans l'espace client

Ajout dans `site/espace-client.html` de trois encadrés d'aide, au-dessus des formulaires Guides, Annonces et Photos. Ils expliquent en langage simple comment remplir, enregistrer en brouillon ou publier, les dates de diffusion des annonces et l'attente pendant l'envoi des photos. Styles intégrés à la page, adaptés au mobile et aux couleurs noir, blanc et doré. Aucun autre code applicatif ni service externe touché.


### 20 décembre 2026 — Restructuration de l'espace client

Réorganisation de `site/espace-client.html` en Accueil, Guides, Annonces et Photos, avec barre de navigation fixe en bas après connexion. Les cartes d'accueil présentent les compteurs des listes de contenus, l'adresse connectée et la déconnexion. Les listes ont un bouton d'ajout, une aide repliable par défaut et les contenus existants. Les formulaires sont séparés dans des écrans dédiés avec retour. Les identifiants et champs des formulaires ont été conservés. `site/client.js`, Firebase, règles Firestore, Cloudinary, Worker Cloudflare, Flutter et les autres pages n'ont pas été modifiés.


## 20 décembre 2026 — Retouches visuelles ciblées espace client

À la demande du propriétaire, modification de `site/espace-client.html` seulement. Le bloc d'introduction est désormais caché lorsque le dashboard est affiché; le lien Retour et l'étiquette de section sont empilés; les icônes des cartes et de la navigation sont des SVG inline dorés. Aucune modification de `site/client.js`, Firebase, Firestore, Cloudinary, Cloudflare, Flutter ou des autres pages. Commit : `a96b3937413c773f1204dda828c552840fc3932c`. Version de test : `?v=29`.

## 20 décembre 2026 — Retour aux couleurs initiales des aides

Correction ciblée dans `site/espace-client.html` : les trois encadrés d'aide ont maintenant un fond noir dans tous les états; titre et flèche dorés; étapes blanc cassé en caractères plus grands; bordure dorée fine. Aucun texte d'étape ni comportement n'a été modifié. Aucun autre fichier de code ni service externe touché. Commit : `5d521e05f39b19eea2e75ad566851c6f8d9774c9`. Test prévu avec `?v=30`.

## 20 décembre 2026 — Correction renforcée des trois encadrés d'aide

Retour Android : le titre de l'aide Annonces était noir et les étapes restaient sur fond blanc malgré la version précédente. Vérification de `site/espace-client.html` et des feuilles `site/client.css` / `site/styles.css`. Une règle générale de fond blanc existe pour `.guide-admin-panel` et `.guide-list-panel` dans `client.css`, sans cibler directement les aides. Pour rendre le résultat robuste face à la cascade, le CSS local de `espace-client.html` impose désormais fond noir et couleurs sur tous les éléments internes des trois aides. Les expressions déjà présentes « Enregistrer comme brouillon » et « Publier » sont enveloppées dans strong pour le doré gras; aucun mot n'est changé. Le script intégré reste identique. Commit : `4806125900d5afeff965b39b6605afc7a884189d`. Publication et test Android à confirmer.

## 20 décembre 2026 — Relance propre de la publication Pages

Après l'échec d'une relance partielle du run précédent (deux artefacts `github-pages` dans le même run), une nouvelle exécution complète du workflow `Publish MIMIG website` est déclenchée par ce commit sur `main`. Aucun fichier de code, workflow, réglage Firebase/Cloudinary/Cloudflare ou contenu public n'est modifié pour cette relance. Attendre le succès du déploiement et du test-publication avant de confirmer la version `espace-client.html?v=31`.


### Refonte visuelle des trois formulaires — 20 décembre 2026

- Commit code : `ca19d57c66e3d44d36f6cb3dc171295b4c0f6bff` — `site/espace-client.html` uniquement.
- Bandeau noir, bouton Retour tactile, icône SVG dorée circulaire et titre doré pour chacun des trois formulaires.
- Champs crème, bordures dorées et focus marqué; résumé guide 2 lignes, texte complet 5 lignes (agrandissable/défilable); champs d'annonce facultatifs repliés sous Options supplémentaires; dates en grille adaptative.
- Sélecteur photo natif masqué visuellement mais toujours conservé avec le même ID et le même gestionnaire `change`; grande zone cliquable personnalisée, aperçu existant conservé et rappel des formats/limite.
- Boutons ordonnés Publier puis Enregistrer comme brouillon; les deux `data-status` restent inchangés. Barre basse visible sur les formulaires, onglet correspondant actif.
- `site/client.js`, `site/client.css`, règles Firestore, Firebase, Cloudinary, Cloudflare, Flutter et autres pages non modifiés. Vérification Actions et test Android encore requis.


## 20 décembre 2026 — présentation publique version 33

Demande : retirer la note technique des Guides, vérifier les messages publics Annonces/Photos, et aligner logo + MIMIG dans tous les pieds de page. Modifications limitées au HTML Guides, au CSS partagé et au paramètre de cache CSS des huit pages publiques. Les états dynamiques et fonctions existantes sont conservés. Publication à vérifier via GitHub Actions.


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


## 20 décembre 2026 — Version 41, listes et fenêtre personnalisée

Correction demandée par le propriétaire : cartes de listes noir et or dans Guides/Annonces/Photos, titres blancs visibles, descriptions gris clair, statut et date en ligne supérieure, actions tactiles et aperçu photo. Le bouton Actualiser est conservé en haut à droite, petit et sombre bordure dorée.

Fenêtre de confirmation MIMIG ajoutée dans site/espace-client.html; le comportement de confirmation dans site/client.js est relié à cette fenêtre pour les suppressions et les publications rapides. Aucun appel natif confirm() ou alert() ne reste dans ce fichier. Le code de suppression Firestore, le nettoyage Cloudinary existant, le rechargement des listes et les autres opérations métier sont préservés. Cache de l'espace client : client.css?v=41, client.js?v=41; lien de test espace-client.html?v=41. Test Android à effectuer après déploiement.


## 20 décembre 2026 — Version 42, écran de connexion plein écran

Ajout d'un véritable loader plein écran noir et doré sur la connexion admin : logo rond, anneau doré tournant en continu, titre MIMIG, textes d'attente et barre horizontale animée. Pendant la connexion, le formulaire est masqué et le bouton ne peut pas être sollicité à nouveau. La réussite ouvre le tableau de bord; l'échec ferme le loader et restaure le formulaire sans effacer l'e-mail. Les erreurs sont affichées en français dans une carte sombre à bordure rouge discrète. Le texte rose de chargement n'est plus envoyé par le JavaScript. CSS anti-autofill pour garder les champs e-mail/mot de passe sombres et le texte blanc. Fichiers : site/espace-client.html et site/client.js; références CSS/JS v42. Firebase Auth et autorisations des deux administrateurs conservées.

## 20 décembre 2026 — Version 43 : loader pour les actions et formulaires noir/doré

Réutilisation du loader plein écran de connexion pour les actions longues Guides, Annonces, Photos, déconnexion et actualisation. Libellés contextuels : Publication en cours..., Enregistrement du brouillon..., Enregistrement en cours..., Suppression en cours..., Envoi de la photo en cours..., Déconnexion en cours... et Chargement en cours... pour Actualiser. Verrou global anti-double déclenchement. Messages de résultat dans des cartes de statut sombres; erreurs françaises avec vous et valeurs de formulaires conservées. Refonte CSS des trois formulaires en noir/doré, champs/date/textarea/select/photo preview sombres et boutons conformes à la demande. Fichiers modifiés : site/espace-client.html et site/client.js. CSS/JS v43. Les deux emails admin et les appels métier Firebase restent inchangés.



## 21 décembre 2026 — Version 44 : couvertures facultatives des guides

Ajout dans l'espace client d'une section « Image de couverture du guide » avec bouton sombre bordure dorée, sélection JPG/PNG/WebP (10 Mo maximum), aperçu local immédiat, boutons Changer et Enlever. L'upload réutilise `uploadPhotoToCloudinary`, le Worker existant et le dossier autorisé des photos; les métadonnées sont enregistrées dans le document guide (`coverImageUrl`, `coverPublicId`). La liste admin affiche une vignette si elle existe. La page publique Guides montre l'affiche entière avant le titre et dans le lecteur avant le texte, avec `object-fit: contain`. Les couvertures restent facultatives. Aucun changement des règles Firestore, du Worker, des autres modules, du menu ou du footer. L'accueil ne présente actuellement aucune carte de guide, donc aucun changement nécessaire. Nouveau lien de test : `espace-client.html?v=44`. Tests réels Android à effectuer.

## 21 décembre 2026 — Galerie Photos publique version 50

Refonte ciblée de `site/photos.html` et `site/photos.js` : thème noir/doré, titre serif, compteur dynamique, cartes sombres à bordure dorée, images en largeur entière sans recadrage, catégorie et titre stylisés, description facultative et visionneuse plein écran avec fermeture. Cache-busters `styles.css?v=50`, `photos.js?v=50` et `script.js?v=50`. Aucun document Firestore ni fichier Cloudinary modifié; espace client, menu, footer et autres pages préservés. Vérifier les workflows GitHub Actions et attendre le test Android du propriétaire.

## 21 décembre 2026 — Version 51 : navigation basse, interactions et liens directs

Ajout de `site/engagement.js` pour centraliser les compteurs Firestore et les actions sociales. Mise à jour des scripts Guides, Photos et Annonces pour associer les cartes à leur identifiant Firestore, afficher Like/Commenter/Partager et gérer les liens directs. Le partage utilise l'API native du téléphone avec copie du lien en secours; Commenter ouvre WhatsApp +23675866706 avec le titre et l'URL. Le like utilise `localStorage` sur l'appareil.

Ajout de la barre de navigation basse sur les huit pages publiques; l'espace client n'est pas modifié. Header rendu persistant par CSS sticky; WhatsApp flottant remonté et marge réservée pour le footer. Cache-busters publics mis à `v=51`.

Les règles complètes de Firestore sont enregistrées dans `docs/REGLES_FIRESTORE_ACTUELLES.txt` : les deux administrateurs restent autorisés et la collection séparée `publicEngagement` permet uniquement les incréments/décréments contrôlés. Le propriétaire doit publier ces règles manuellement dans Firebase Console. Aucun contenu existant de guide, photo ou annonce n'a été modifié; aucun secret ajouté.


## 21 décembre 2026 — Version 52 : boutons d'interaction allégés

Refonte visuelle uniquement des actions J'aime, Commenter et Partager dans les cartes publiques Guides, Photos et Annonces. Les boutons n'ont plus de cadre ni de fond; une ligne dorée unique sépare la carte des actions. Les trois colonnes sont de largeur égale, les icônes sont des SVG cohérents en trait fin, avec le nombre et le libellé en petit sous chaque icône. Le like actif colore le cœur, le nombre et « J'aime » en doré et remplit le cœur. Les zones de toucher gardent au moins 64 px de hauteur.

Le code de comptage et les actions n'ont pas changé : Firestore conserve les compteurs existants et leur écoute temps réel; le like reste réversible et mémorisé dans localStorage; Commenter ouvre WhatsApp +23675866706 avec le texte préparé; Partager utilise le partage natif ou la copie en secours. Aucun contenu, nombre, règle Firestore ou document n'a été modifié. Header, barre basse, espace client et autres pages préservés. Cache CSS v52 sur Guides, Photos et Accueil/Annonces.


## 21 décembre 2026 — Version 53 : disposition fidèle à la maquette des interactions

Correction après retour Android sur la version 52 : les libellés avaient été placés dans le même groupe que les compteurs et les règles CSS mobile pouvaient écraser les espacements. Chaque bouton possède maintenant un groupe supérieur compact contenant l'icône en trait fin (26 px) et le nombre côte à côte, puis le mot « J'aime », « Commenter » ou « Partager » sur la ligne inférieure. Le chemin SVG de commentaire est explicitement non rempli, et le cœur n'est rempli qu'en état aimé. Ligne de séparation dorée et zones tactiles de 68 px minimum conservées.

Modification uniquement de l'affichage DOM des boutons et de leurs règles CSS; aucune action, transaction Firestore, compteur existant, clé localStorage, URL WhatsApp ou partage n'est changé. Pages ciblées : Guides, Photos, Accueil/Annonces. Header, navigation basse, espace client et autres pages inchangés. Cache CSS v53. Aucun secret ajouté.


## 21 décembre 2026 — version 54, cartes Photos façon Facebook

À la demande du propriétaire, la galerie Photos reprend le style de la maquette envoyée : fond noir, bordure dorée épaisse et arrondie, image entière, catégorie/titre centrés et trois boutons sociaux sous une ligne dorée, à l'intérieur de la carte. Icônes et compteurs sont agrandis pour le téléphone. Fichier modifié : `site/photos.html`; caches CSS/JS en version 54. Les boutons réutilisent `addEngagementBar` et la collection `publicEngagement` existants; aucune transaction, donnée ni règle Firestore n'a été changée. Le toucher de l'image continue d'ouvrir la photo en grand. À tester sur Android après publication Pages.

## 21 décembre 2026 — version 55, boutons sociaux sur une ligne

Le propriétaire demande la disposition compacte de Facebook, avec les icônes et couleurs MIMIG. Dans les cartes Guides, Photos et Annonces, les boutons affichent maintenant uniquement icône et compteur sur la même ligne, sans texte dessous. Le cœur est rempli en doré après Like; la bulle et la flèche de partage restent en trait fin. La flèche Partager est une flèche courbée vers la droite sans carré.

Fichiers modifiés : site/engagement.js, site/styles.css, site/guides.html, site/index.html, site/photos.html, site/guides.js, site/photos.js, site/announcements.js. Les CSS et imports sont cache-bustés en v55. Les handlers et schémas Firestore, nombres existants, localStorage, WhatsApp et partage natif/copie ne sont pas modifiés. Aucun compteur n'a été réinitialisé ou changé. Header fixe, barre basse, espace client et autres pages préservés. Publication et test Android restent à confirmer.

## 21 décembre 2026 — PWA et mode hors ligne version 56

Ajout du manifest MIMIG et des icônes réutilisant le logo officiel; affichage autonome Android. Ajout de sw.js pour précacher les pages publiques, CSS, scripts, manifest, logo, SDK Firebase et images consultées (dont Cloudinary). Le cache des pages et ressources est actualisé avec Internet; en panne réseau, les dernières copies sont servies. L'espace client est explicitement exclu et continue à nécessiter Internet.

pwa.js enregistre le service worker, affiche le bouton d'installation sur événement navigateur, mémorise la fermeture pendant sept jours et montre un indicateur hors ligne. Les pages publiques Guides, Photos et Annonces lisent d'abord le cache Firestore persistant puis actualisent en réseau.

Les actions Like, Commenter et Partager sont maintenant placées dans une file locale par événement. Une transaction Firestore utilise un reçu immuable par identifiant dans publicEngagementEvents pour garantir l'idempotence après une reprise ou un rechargement. Les compteurs existants ne sont pas modifiés par le déploiement. Le fichier complet de règles Firestore est mis à jour pour autoriser ces reçus sans changer les deux administrateurs; publication manuelle Firebase requise.

Workflow enrichi avec contrôles de syntaxe JS des modules PWA et validation JSON du manifest. Les tests Android hors ligne et le statut final du workflow restent à effectuer.

Le workflow Pages génère maintenant les icônes PNG 192×192, 512×512 et maskable 512×512 à partir du logo WebP officiel, avant le déploiement. Le test de publication contrôle la présence du manifest et l'accès aux fichiers icônes.


## 21 décembre 2026 — version 57, diagnostic connexion espace privé

Lecture du code, des règles Firestore, des documents mémoire et du Worker Cloudflare. Confirmation que les deux adresses administrateur sont correctement orthographiées dans `site/client.js`, `docs/REGLES_FIRESTORE_ACTUELLES.txt`, `worker/mimig-photo-signature.js` et dans le code du Worker déployé. Le contrôle admin intervient après Firebase Auth. Aucun signInAnonymously n'est appelé dans le parcours administrateur ni dans le module d'engagement. Modification limitée à `site/client.js` (normalisation de l'e-mail et messages d'erreur enrichis) et au cache-buster de `site/espace-client.html` (v57). Le mot de passe n'est ni nettoyé ni stocké. Aucune règle, donnée ou autre module n'a été modifié.


## 21 décembre 2026 — Icônes PWA et favicon MIMIG, version 58

- Image source identifiée dans le dépôt : `site/assets/logo-mimig-officiel.webp`. C'est le logo officiel complet noir et doré utilisé comme source; le logo affiché dans le header n'a pas été modifié.
- Le workflow `.github/workflows/publish-site.yml` génère les fichiers PNG dans `site/icons/` au moment de la publication : `icon-192.png` (192×192), `icon-512.png` (512×512) et `icon-512-maskable.png` (512×512).
- Les images sont redimensionnées en conservant leurs proportions, puis centrées sur un carré noir (#090909). Les icônes standard gardent une marge de 8 % autour du dessin; l'icône maskable limite le dessin aux 80 % centraux afin de respecter la zone de sécurité Android. Aucun recadrage ni étirement n'est appliqué.
- `site/manifest.webmanifest` pointe vers les trois PNG versionnés avec `?v=58`. Les huit pages publiques utilisent désormais `icons/icon-192.png?v=58` comme favicon. L'espace client est volontairement exclu.
- Aucun changement aux pages, aux contenus, aux compteurs, aux règles Firestore, au logo du header ou au code de fonctionnement hors ligne. Les PNG sont produits dans l'artefact Pages par GitHub Actions; ils ne sont pas ajoutés comme binaires au dépôt source.


## 21 décembre 2026 — version 61, correction du chargement bloqué lors de la publication Photos

Diagnostic du parcours admin : une nouvelle photo était d'abord stockée dans la file IndexedDB, mais le gestionnaire attendait ensuite loadPhotos() (lecture Firestore sans timeout) avant d'exécuter hideActionLoader(). Cette attente réseau pouvait garder l'overlay plein écran ouvert. Les appels Worker/Cloudinary et certaines écritures Firestore n'avaient pas non plus de limite de durée.

Correction de site/client.js : le stockage local clôt maintenant le loader sans attendre la liste Firestore; l'envoi continue en arrière-plan. Ajout de délais pour préparation image, jeton, Worker, Cloudinary et Firestore; réessai manuel dans les cartes en attente; conservation du formulaire/fichier lors d'échec de modification; suppression différée et non bloquante de l'ancien média après succès. Les uploads dont le résultat Firestore est incertain ne sont plus supprimés par nettoyage automatique.

site/client.css reçoit le style du bouton Réessayer; site/espace-client.html utilise les cache-busters v61. Aucune donnée publiée, compteur, règle Firestore, Worker, secret, page publique ou ressource PWA n'a été modifié. Déploiement et test réel Android à confirmer.


## 21 décembre 2026 — Version 62 : cache local des listes privées

- Diagnostic : les fonctions `loadGuides`, `loadAnnouncements` et `loadPhotos` lisaient seulement Firestore en réseau; chaque erreur effaçait la liste avec `replaceChildren()`. Le rendu de la file locale ne montrait que les nouvelles publications en attente, pas les contenus déjà en ligne.
- `site/client.js` : IndexedDB version 2 avec magasin `snapshots`; sauvegarde des trois listes après lecture réussie; sérialisation/restauration des Timestamp Firestore; fallback sur la copie locale; fusion avec la file pending; suppression des cartes pending précédentes pour éviter les doublons; rafraîchissement des trois listes au retour réseau et au focus.
- Si aucune copie n'existe, l'interface indique qu'une première connexion Internet est nécessaire pour la créer; elle ne montre pas le faux message « Aucune publication ».
- `site/espace-client.html` : client.css et client.js v62. `site/client.css` : message hors ligne. `site/sw.js` : cache shell v62 et ressources client v62.
- Aucun changement aux collections/données Firestore, compteurs, règles, Worker, secrets, pages publiques ou PWA visiteurs. Tests réels Android requis.
