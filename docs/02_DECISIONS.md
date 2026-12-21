## 21 décembre 2026 — Publication hors ligne dans l'espace client (version 60)

Décision appliquée : permettre la création hors ligne de nouveaux guides, annonces et photos après une première connexion Firebase réussie sur l'appareil. IndexedDB conserve durablement les champs et les fichiers image. Le service worker met en cache l'espace client et ses ressources afin de rouvrir l'écran après fermeture du navigateur/application. La première connexion sur un appareil reste en ligne.

Chaque élément en attente reçoit un UUID utilisé comme ID du document Firestore. La synchronisation utilise setDoc sur ce document, et les photos/couvertures en attente utilisent un public_id Cloudinary stable avec overwrite signé par le Worker. Les résultats de l'upload sont enregistrés dans IndexedDB avant l'écriture Firestore. Cela rend les reprises après interruption idempotentes et évite la duplication des publications et des médias.

Les règles Firestore ne changent pas : les deux comptes admin restent autorisés. Modifier/supprimer un contenu déjà en ligne reste une opération nécessitant Internet. Les pages publiques, données existantes et compteurs sociaux restent hors périmètre. Le service worker partagé reçoit uniquement le cache de l'espace client; le comportement hors ligne des visiteurs est conservé.

## 20 décembre 2026 — Validation réelle des trois modules et des règles Firestore

Le propriétaire confirme que Guides, Annonces et Photos ont tous été testés avec succès sur Android : brouillons privés, publications publiques (avec dates pour les annonces), suppressions testées. Pour Photos, l'envoi téléphone → Worker Cloudflare `mimig-photo-signature` → Cloudinary, puis publication dans `photos.html`, est validé. Les règles Firestore sont publiées : lecture publique des seuls documents publiés; création, modification et suppression réservées à `oyonomathias@gmail.com`.

L'adresse est explicitement un compte administrateur de test; elle devra être remplacée par l'adresse confirmée du client final. Limite acceptée temporairement : la suppression d'une photo enlève ses métadonnées Firestore et la rend invisible sur le site, mais ne supprime pas encore le fichier dans Cloudinary. Le nettoyage Cloudinary sera traité ultérieurement. Cette décision ne demande aucune modification du code du site maintenant.

---

## 20 décembre 2026 — Troisième formulaire Photos

Le propriétaire confirme que les quatre bindings Production du Worker sont présents, y compris le secret Cloudinary saisi directement dans Cloudflare. Décision : utiliser le Worker `mimig-photo-signature` pour vérifier le Firebase ID token et signer côté serveur l'upload et la suppression des fichiers; le navigateur envoie les octets directement à Cloudinary dans `mimig/photos`. Le secret ne doit jamais être lu, copié ou ajouté à GitHub.

Les métadonnées photo sont stockées dans Firestore, collection `photos`; les visiteurs ne lisent que les documents publiés, l'admin `oyonomathias@gmail.com` peut gérer tous les documents. Les images publiques sont servies via les transformations Cloudinary automatiques de format/qualité et largeur, avec chargement différé. Les guides et annonces sont préservés.

---


## 19 décembre 2026 — Déploiement Worker via Cloudflare Workers Builds

Le propriétaire confirme que le Worker `mimig-photo-signature` existe déjà et possède l'adresse `https://mimig-photo-signature.oyonomathias.workers.dev`. Comme l'édition manuelle du code est difficile depuis Android, la méthode précédente de copier-coller dans Cloudflare est remplacée par la connexion du dépôt GitHub via Workers Builds.

Décision technique : ajouter `wrangler.toml` à la racine, avec `name = "mimig-photo-signature"` et `main = "worker/mimig-photo-signature.js"`. Les paramètres Workers Builds seront : Build command vide, Deploy command `npx wrangler deploy`, Root directory vide (racine `/`). Aucun secret ou variable runtime dans GitHub. Les secrets seront ajoutés directement dans Cloudflare après connexion.


## 19 décembre 2026 — Compte Cloudflare et premier code Worker

Le propriétaire a créé son compte Cloudflare avec `oyonomathias@gmail.com`; aucun moyen de paiement demandé. Le fichier `worker/mimig-photo-signature.js` est ajouté au dépôt. Il vérifie cryptographiquement le Firebase ID token avec les clés publiques Firebase, valide projet/issuer/expiration et exige l'e-mail administrateur exact. Il refuse les origines autres que `https://oyono-mathias.github.io`, n'autorise que POST/OPTIONS, et signe uniquement le dossier fixe `mimig/photos`. Le code est prêt à copier, mais le Worker n'est pas encore déployé. Ne pas ajouter de secret au dépôt.
# 02 — DÉCISIONS ET RAISONS

Ce fichier conserve les décisions et leurs changements. Ne pas effacer les anciennes décisions : ajouter une entrée datée et expliquer le changement.

## Décisions actuelles

| Décision | Raison | Statut |
|---|---|---|
| Site internet MIMIG en priorité | Le client a demandé le site et la page professionnelle existe déjà; les audios ne sont pas confirmés. | Confirmée le 19 décembre 2026 |
| Site en HTML, CSS et JavaScript simple | Chargement rapide avec connexion faible, lecture confortable des textes, partage social simple. | Confirmée |
| Site mobile d'abord | Le public doit pouvoir consulter facilement depuis un téléphone. | Confirmée |
| Application Flutter conservée en pause | Ne pas perdre le travail déjà commencé; la terminer après le site si les audios sont confirmés. | Confirmée |
| GitHub Pages comme hébergement | Publication statique gratuite souhaitée par le client; activation effectuée par le propriétaire et déploiement réussi le 19 décembre 2026. | Déployé et affiché avec succès sur le téléphone Android du client (confirmation du 19 décembre 2026) |
| Aucun Firebase ni Cloudinary sur le site | Le site de départ est statique et n'a pas besoin de ces services. | Confirmée |
| Palette noir, blanc et doré | Respecter l'identité MIMIG. | Confirmée |
| Une seule mémoire officielle : docs/00 à docs/07 | Éviter des résumés contradictoires et les doublons. | Confirmée |

## Décision remplacée : ordre de priorité

### Ancienne décision — 19 décembre 2026
Le site internet venait après l'application Android.

### Nouvelle décision — 19 décembre 2026
Le site internet vient en premier. L'application Flutter déjà commencée reste en pause dans le dépôt et ne sera pas supprimée. La reprise de l'application et des audios interviendra après le site, surtout si le client confirme les audios.

Raison : le client a précisé que sa page Facebook professionnelle est déjà créée et qu'il a demandé un site internet et une page professionnelle, mais n'a pas confirmé les audios.

## Hébergement GitHub Pages — décision du client du 19 décembre 2026

Le client a lui-même rendu le dépôt unique Oyono-Mathias/MIMIG-APP public pour tester gratuitement le site avec GitHub Pages. Il sait que si le dépôt redevient privé, le site gratuit sera coupé. Cette décision expose également les sources Flutter et les documents du dépôt.

Avant livraison au client, décider avec lui si le dépôt reste public, si le site est déplacé vers un autre hébergement, ou si un nom de site propre au client est configuré. Ne jamais changer de nouveau la visibilité sans son accord.

Ne jamais ajouter de mot de passe, clé privée, jeton d'accès ou autre secret dans le dépôt public. Le workflow Pages publie uniquement le dossier site/.

Référence officielle : https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Décisions reportées

- Logo officiel : reçu et intégré dans l'en-tête, le pied de page et l'icône du site.
- Page Facebook : remplacer le bouton provisoire par le lien exact.
- Photos : les photos Unsplash de démonstration restent temporaires; les remplacer par les photos réelles du ministère.
- Guides : remplacer les deux textes EXEMPLE par les textes validés du ministère.
- Audios : aucune mise en ligne audio avant confirmation explicite.
- Application Android : reprise après le site et confirmation du périmètre audio.


## 19 décembre 2026 — Refonte Android-first et identité officielle

- Le client confirme l'ouverture et l'affichage du site sur son téléphone Android.
- La page d'accueil suit la maquette fournie et privilégie l'affichage sur téléphone, le défilement vertical, les cibles tactiles et l'absence de débordement horizontal.
- Le vrai logo officiel fourni par le client remplace le logo provisoire dans l'en-tête, le pied de page et l'icône de site.
- Les quatre activités de la maquette sont visibles, dont Communion Fraternelle.
- Les photos de la page d'accueil sont des exemples libres d'utilisation sous licence Unsplash, à remplacer par les vraies photos du client. Les sources sont notées dans site/PHOTOS-DEMO.md.
- Un bouton WhatsApp flottant est présent pendant le défilement.
- Les aperçus de partage utilisent le logo officiel avec le titre et la description MIMIG. L'affichage exact de l'aperçu doit encore être contrôlé dans WhatsApp.
- Flutter reste en pause et n'a pas été modifié.


## Publication du nouvel accueil — 19 décembre 2026

Le workflow GitHub Pages a été ajusté pour lancer une publication sur chaque mise à jour de la branche main. Cela évite de manquer une modification du site lorsqu'un commit contient aussi des fichiers de documentation.


## 19 décembre 2026 — Validation Android et finition mobile

- Le client confirme que le site s'ouvre et s'affiche sur son téléphone Android.
- La maquette fournie sert de référence pour l'accueil.
- Le logo officiel transmis par le client est intégré et doit rester entier, sans découpe ni déformation.
- Les photos actuelles sont des images d'exemple Unsplash, libres d'utilisation sous la licence Unsplash; elles ne représentent pas les photos du ministère et seront remplacées par les vraies photos.
- La prochaine étape consiste à recevoir les éléments officiels manquants regroupés : photos, lien Facebook exact, textes des guides et adresse précise à Bangui.


## 19 décembre 2026 — Trois corrections visuelles ciblées

- Icônes des cartes d'activités replacées à l'intérieur de la photo, afin de ne plus chevaucher les titres.
- Logo officiel affiché dans un cercle avec une fine bordure dorée et fond blanc circulaire : le logo reste entier, sans étirement, tandis que les coins carrés blancs sont masqués.
- Marge inférieure ajoutée aux pieds de page pour dégager les liens du bouton WhatsApp flottant.
- Aucun autre contenu, couleur, numéro, page ou code Flutter ne doit être modifié.


## 19 décembre 2026 — Décision : espace client protégé pour publier les contenus

Le client décide que le ministère gérera lui-même les contenus qui changent régulièrement depuis un espace privé protégé par son adresse e-mail et son mot de passe. Cet espace permettra d'ajouter des guides de méditation, des annonces/publicités et des photos. Après validation du bouton « Publier », le contenu sera enregistré et apparaîtra automatiquement sur les pages publiques du site, sans intervention du développeur.

Le site statique existant reste réservé aux informations stables : logo, nom, devise, présentation, quatre activités, horaires, contacts et numéros de dons. Ces éléments ne doivent pas être transformés en contenus modifiables dans le tableau de bord.

Architecture envisagée : Firebase Authentication pour la connexion, Firestore pour la clé d'autorisation et les textes/contenus, Cloudinary pour les photos. Le dépôt GitHub reste public : aucun mot de passe, secret Firebase Admin, clé API privée Cloudinary ou jeton ne doit être commité. Les règles Firestore et la fonction serveur de signature Cloudinary devront limiter toute écriture à l'utilisateur admin autorisé. Les téléchargements Cloudinary devront être signés côté serveur après vérification de son identité.

**Statut : décision enregistrée, plan à faire valider par le client avant tout développement. Aucun code n'a été écrit pour cette fonctionnalité.** L'application Flutter reste en pause.


## 19 décembre 2026 — Validation du plan et choix sans carte bancaire

Le propriétaire valide le plan de l'espace client et demande un déroulement en petites étapes. Les comptes Firebase et Cloudinary existent déjà. Informations publiques communiquées : Firebase Project ID `studio-735004933-61c31`, Auth domain `studio-735004933-61c31.firebaseapp.com`, Web App ID `1:401053589774:web:72c079db32e61f2f76f75f`; Cloudinary cloud name `dk3gqt62e`. Ces valeurs de configuration publiques ne sont pas des mots de passe. Ne jamais demander ni enregistrer la clé secrète Cloudinary.

Condition impérative : solution gratuite sans carte bancaire pour signer de façon sécurisée les uploads Cloudinary. Ne pas utiliser un preset Cloudinary non signé comme protection d'un espace réservé à l'administrateur : le nom du preset peut être découvert et réutilisé par des tiers. Piste à vérifier avant codage : Cloudflare Workers sur offre gratuite sans carte, avec vérification du jeton Firebase et secret Cloudinary conservé dans les secrets du Worker. Si une carte est nécessaire, arrêter et informer le propriétaire avant tout code.

Le propriétaire demande maintenant uniquement les instructions Firebase, bouton par bouton : activer E-mail/Mot de passe sans formulaire d'inscription publique, puis créer Firestore. Le plan est validé; aucun développement n'est encore autorisé avant son retour sur l'étape Firebase.


## 19 décembre 2026 — Administrateur de test

Le seul administrateur autorisé pendant les tests est `oyonomathias@gmail.com`. `mimigmission@gmail.com` n'est pas autorisé. Lorsque le client confirmera son adresse, elle remplacera l'adresse de test, qui sera retirée; le client deviendra l'unique administrateur. L'espace client vérifie l'e-mail après Firebase Authentication et déconnecte tout autre compte, même avec un mot de passe valide. Ce contrôle navigateur ne remplace pas les règles Firestore côté serveur, obligatoires avant les données.


## 19 décembre 2026 — Test Android et accès MTN via WARP

Le propriétaire valide la connexion Firebase sur Android avec `oyonomathias@gmail.com`, l'affichage du tableau de bord et des trois boutons, puis la déconnexion. Le test réussit lorsque Cloudflare WARP est activé; sans WARP, la connexion MTN n'accède pas correctement à GitHub Pages. Conclusion opérationnelle : problème de chemin réseau/routage probable, pas de preuve d'un défaut du site. Aucun changement d'hébergement maintenant; réévaluer plus tard avec l'accord du propriétaire et en tenant compte du client à Bangui.

Ordre de travail validé : (1) installer les règles Firestore strictes, (2) après confirmation de leur publication, activer uniquement le formulaire Guides, (3) tester avant toute autre fonction. Annonces et photos restent reportées.


## Guides validés sur Android et annonces — 19 décembre 2026

Le propriétaire confirme le test complet réussi des guides sur Android : brouillon créé et resté privé, guide publié et visible sur la page publique, puis supprimé et disparu des deux côtés. Le module Guides est validé et ne doit pas être modifié.

Le deuxième formulaire Annonces est ajouté séparément, sans photo : titre, texte, texte et lien de bouton facultatifs (à renseigner ensemble ou à laisser vides), date de début et date de fin. La date de fin doit être au moins égale à la date de début. Mes annonces affiche le statut Brouillon/Publié et permet Modifier/Supprimer. Les annonces publiées sont affichées sur l'accueil uniquement pendant leur période; les brouillons ne sont jamais affichés. Les photos restent reportées au troisième formulaire.

Les règles Firestore complètes Guides + Annonces sont enregistrées dans docs/REGLES_FIRESTORE_ACTUELLES.txt. Le propriétaire doit les coller intégralement et publier dans Firebase avant le test de création d'un brouillon d'annonce.


## 19 décembre 2026 — Validation du module Annonces

Le propriétaire confirme sur Android : brouillon privé; annonce publiée visible lorsque sa date de début arrive; suppression des annonces de test; section publique masquée lorsqu'il n'existe plus d'annonce active. Module validé et à préserver pendant le chantier Photos.

## 19 décembre 2026 — Conditions du troisième formulaire Photos

Le chantier Photos utilisera Cloudinary (`dk3gqt62e`) pour les fichiers et Firestore pour les métadonnées/statuts. Seul `oyonomathias@gmail.com` peut obtenir une signature d'upload. Un Cloudflare Worker gratuit est la piste serveur à vérifier; il doit valider le jeton Firebase Auth côté serveur et l'e-mail autorisé avant de signer. La clé secrète Cloudinary sera saisie directement comme Secret dans Cloudflare Dashboard > Worker > Settings > Variables and Secrets; elle ne transitera ni par GitHub ni par la conversation. Aucun upload non signé ou preset public ne sera utilisé. Aucun développement photo avant que le propriétaire ait créé le compte Cloudflare et confirmé l'accès au plan Free sans saisie de carte.


## Aide à la publication dans l'espace client — 20 décembre 2026

Décision appliquée : intégrer les consignes d'utilisation directement au-dessus des formulaires Guides, Annonces et Photos dans `site/espace-client.html`, afin que l'administrateur puisse publier sans assistance. Les encadrés rappellent que les brouillons sont privés, que publier rend le contenu visible, les dates de diffusion des annonces et l'attente nécessaire pendant l'envoi des photos. Aucun changement de logique métier ou de service externe.


## Navigation de l'espace client — 20 décembre 2026

Décision appliquée : transformer `site/espace-client.html` en écrans séparés sans rechargement de page. Navigation inférieure fixe à quatre destinations, affichée uniquement dans le tableau de bord connecté; formulaires dédiés avec retour à la liste; cartes d'accueil avec nombres de contenus calculés à partir des listes chargées. Les trois aides existantes sont repliables par défaut. Le JavaScript métier `site/client.js` est volontairement inchangé afin de préserver les opérations déjà validées.


## 20 décembre 2026 — Trois retouches visuelles espace client

Décision appliquée dans `site/espace-client.html` seulement : masquer le bloc d'introduction après authentification; séparer visuellement le lien Retour Accueil du petit titre de section; remplacer les caractères/icônes approximatifs par des SVG inline dorés pour Accueil, Guides, Annonces et Photos. Aucun changement de fonction, service externe, logique métier ou autre page. Contrôle réel sur Android après publication requis.

## 20 décembre 2026 — Harmonisation des couleurs des aides

Décision appliquée : conserver les trois encadrés d'aide entièrement noirs, titre et chevron dorés, étapes blanc cassé et lisibles en grands caractères, bordure dorée fine. Seul le CSS de `site/espace-client.html` est retouché; textes, interactions, fonctions métier et services externes restent inchangés.

## 20 décembre 2026 — Renforcement des couleurs des aides après retour Android

Le propriétaire a signalé que la précédente retouche ne supprimait pas visuellement le fond blanc du contenu ouvert et que le titre apparaissait noir. Le choix est de verrouiller les couleurs sur tous les éléments internes de chaque aide dans `site/espace-client.html` (conteneur, bouton, panneau, liste et éléments d'étape), avec `!important` afin de résister aux styles généraux. Les mots existants « Enregistrer comme brouillon » et « Publier » sont mis en gras doré sans modifier les textes. La règle générale `.guide-admin-panel,.guide-list-panel{background:#fff}` existe dans `site/client.css`, mais elle ne cible pas directement les aides; le nouveau CSS local applique explicitement le fond noir à tous leurs éléments internes. Aucun changement de logique, service externe, autre page ou Flutter.

## Décision — présentation des formulaires espace client (20 décembre 2026)

La refonte est limitée à `site/espace-client.html` et aux styles/scripts de présentation inline. Aucun changement à `site/client.js`, `site/client.css`, aux règles Firestore, à Firebase, Cloudinary, Cloudflare, Flutter ou aux autres pages. Les contrôles d'action conservent `data-status="published"` et `data-status="draft"`; la sélection photo conserve `#photo-file`, l'aperçu `#photo-preview-wrap` et `#photo-preview`. La barre basse reste visible dans les formulaires et garde Guides/Annonces/Photos actifs selon l'écran ouvert.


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


## Décision version 41 — listes et confirmations de l'espace client

Présentation Android-first des listes Guides/Annonces/Photos directement sur fond noir avec cartes noir charbon et bordure dorée, titres blancs visibles, descriptions gris clair, badges d'état et boutons larges. Les boutons Actualiser restent présents dans un style sombre doré, alignés à droite. Les aperçus photo sont conservés.

Toutes les confirmations de l'espace client, y compris les publications rapides qui utilisaient aussi confirm(), passent par la fenêtre personnalisée MIMIG. Les suppressions affichent le titre correspondant et le nom réel; clic extérieur et « Non, garder » annulent. Aucun appel natif confirm()/alert() n'est conservé. La logique métier de suppression/publication reste la même après validation.


## Décision interface — chargement de connexion version 42

Le chargement de l'authentification doit être un écran fixe plein écran et non un texte sous le bouton. Le logo est entouré d'un cercle doré rotatif, accompagné d'une barre animée; toute interaction est couverte pendant l'attente. En erreur, retour au formulaire avec l'e-mail conservé et message dans une carte sombre rouge discrète. Les champs de connexion doivent neutraliser le fond blanc de l'autoremplissage navigateur. La logique Firebase et la liste des deux administrateurs ne sont pas modifiées.

## Décision interface — version 43

Un composant de chargement plein écran unique est réutilisé pour les actions longues de l'espace client; seul son libellé varie selon l'action. Un verrou de soumission évite les doubles actions. Les résultats sont rendus dans des cartes de statut sombres : succès or/vert, erreurs rouge discret. En cas d'échec, le formulaire reste rempli. Les formulaires Guides, Annonces et Photos adoptent le thème noir/doré intégral, y compris champs date, textarea, select, zone de fichier et aperçu. La logique métier et les autorisations restent intactes.



## 21 décembre 2026 — Couverture facultative pour les guides

Décision appliquée : ajouter une image facultative à chaque guide, stockée sur Cloudinary et référencée dans Firestore par `coverImageUrl` et `coverPublicId`. Le flux d'upload est identique à Photos (signature Worker, aucun secret dans le navigateur ou GitHub). Les guides existants sans image restent valides. Les images publiques sont rendues en entier avec `object-fit: contain` pour préserver prix, textes et numéros imprimés sur les affiches. La logique de statut, brouillon, publication, modification et suppression est conservée; aucune règle Firestore, Worker Cloudflare, annonce, photo, authentification, menu, footer ou code Flutter n'est modifié.


## 21 décembre 2026 — Version 45 : guides présentés comme livres à commander

Décision appliquée : la page publique Guides est noir et doré de haut en bas, avec cartes sombres à bordure dorée, couvertures entières, période, titre, résumé, prix facultatif et bouton de commande WhatsApp. Le lien secondaire est « Voir la présentation »; la présentation développée conserve couverture et bouton de commande après le texte. Le prix `price` est facultatif et enregistré comme nombre FCFA ou `null`; il est formaté en français avec séparateur des milliers dans la page publique et Mes guides. La commande utilise le numéro officiel +236 75 86 67 06 et un message dynamique contenant le titre du guide. Le guide existant « Vaincre la distraction » n'est pas modifié; son prix sera saisi par le client. Les autres pages, menu, footer, annonces, photos, règles Firestore, Cloudinary, Cloudflare, secrets et Flutter restent hors périmètre.

## Version 51 — navigation basse et compteurs publics

- Navigation mobile persistante partagée sur les huit pages publiques; l'espace client reste exclu. Le header utilise `position: sticky` plutôt que `fixed` pur afin de rester visible sans recouvrir le début du contenu ni casser le menu déroulant.
- Les compteurs sont isolés dans `publicEngagement`, séparés des documents `guides`, `photos` et `announcements`. Cela évite de permettre aux visiteurs de modifier les titres, textes, catégories, dates, statuts ou médias.
- Un document de compteur porte `likes`, `comments`, `shares`; une transaction Firestore ajoute ou retire une unité selon l'action. Les règles limitent une écriture publique à un seul compteur et un seul pas par opération.
- Les liens partagés portent l'identifiant Firestore. Les visiteurs n'ont pas de compte; le contrôle anti-like repose donc sur localStorage et n'est pas inviolable contre un utilisateur qui efface ses données ou automatise des requêtes.
- Les règles Firestore ne sont jamais publiées par le code GitHub : le propriétaire doit les coller dans Firebase Console et cliquer sur Publier.

## Décision — PWA et actions hors ligne (version 56)

- Le site HTML/CSS/JS reste le site public; aucune migration Flutter ni modification de l'espace client.
- Utiliser un manifest PWA et un service worker sans bibliothèque externe. Pages publiques en réseau prioritaire, cache de secours hors ligne, images Cloudinary mises en cache après consultation.
- Firestore utilise le cache local persistant pour conserver les contenus déjà chargés. Les pages affichent d'abord les résultats cache puis actualisent depuis le serveur.
- Les transactions Firestore ne sont pas utilisables hors connexion. Les clics Like/Commenter/Partager sont donc conservés individuellement dans localStorage, affichés immédiatement, puis synchronisés avec une transaction en ligne.
- Chaque clic possède un identifiant unique et un reçu immuable dans publicEngagementEvents; la transaction vérifie le reçu avant d'incrémenter/décrémenter le compteur. Cette approche protège contre les doublons lors des reprises.
- Les règles Firestore doivent autoriser la lecture/création des reçus; le fichier complet est fourni dans docs/REGLES_FIRESTORE_ACTUELLES.txt et doit être publié manuellement par le propriétaire.
- L'espace client et Firebase Auth sont exclus du service worker; les actions admin restent réseau uniquement.


## 21 décembre 2026 — Listes administrateur avec copie locale (version 62)

Décision appliquée : conserver dans IndexedDB une photographie locale de chacune des collections privées `guides`, `announcements` et `photos` après une lecture réseau réussie. En cas de perte de réseau, l'espace client affiche cette copie et les publications locales en attente. Les éléments en attente sont remplacés proprement à chaque rendu afin d'éviter les doublons. Au retour d'Internet, recharger automatiquement les trois listes et poursuivre la synchronisation. Les données et règles Firestore restent la source officielle; le cache local sert uniquement à l'affichage et ne déclenche aucune écriture/suppression. La première copie nécessite une ouverture en ligne de chaque liste sous v62.
