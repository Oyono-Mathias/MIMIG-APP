## Publication hors ligne espace client — règles complémentaires (version 59)

- Les créations hors ligne doivent rester dans IndexedDB avec les blobs d'images; ne jamais utiliser localStorage pour stocker les fichiers.
- Un UUID local doit servir d'ID Firestore; toujours employer setDoc sur ce même ID pour les tentatives, jamais addDoc lors d'une reprise.
- Pour les uploads Cloudinary mis en file, conserver un public_id stable signé par le Worker et activer overwrite pour éviter les assets dupliqués après interruption.
- Ne supprimer une entrée IndexedDB qu'après confirmation de l'écriture Firestore. Si une étape échoue, remettre l'état en attente et conserver les données avec un message compréhensible.
- N'autoriser l'accès hors ligne que si Firebase Auth restaure une session déjà authentifiée et que l'e-mail appartient toujours à la liste exacte des deux administrateurs. Première connexion toujours en ligne.
- Les éditions et suppressions existantes restent en ligne. Ne pas élargir les règles Firestore ni modifier les compteurs sociaux pour cette fonctionnalité.
- Le service worker partagé peut mettre en cache la page et les ressources admin; préserver strictement les stratégies de cache des pages publiques.
- Distinguer code commité, réussite des workflows, déploiement Cloudflare et test réel Android. Ne pas affirmer le fonctionnement final avant ces contrôles.

## 20 décembre 2026 — Tests réels validés et limites connues

51. Le propriétaire confirme que Guides (brouillon privé, publication publique, suppression), Annonces (brouillon privé, publication sur l'accueil selon les dates, suppression) et Photos (upload téléphone via Worker Cloudflare + Cloudinary, brouillon privé, publication dans photos.html, suppression Firestore et disparition du site) ont tous été testés avec succès sur Android.
52. Les règles Firestore sont publiées : les visiteurs lisent seulement les contenus publiés dans guides, announcements et photos; seul oyonomathias@gmail.com peut créer, modifier et supprimer.
53. oyonomathias@gmail.com est un compte de test, pas l'adresse définitive du client. Le remplacer uniquement après confirmation explicite de l'adresse du client final; ne jamais la deviner.
54. Limite de suppression Photos : la suppression Firestore retire la photo du site, mais ne supprime pas encore le fichier image de Cloudinary. Le nettoyage Cloudinary est une tâche ultérieure. Ne pas affirmer que le fichier Cloudinary est supprimé.
55. Lors d'une mise à jour de mémoire uniquement, ne modifier aucun fichier de code du site, aucun fichier Flutter et aucune configuration Cloudflare/Firebase.

---


## 20 décembre 2026 — Règles du module Photos

45. Le Worker Cloudflare `mimig-photo-signature` possède les quatre bindings Production vérifiés. Pour `CLOUDINARY_API_SECRET`, ne vérifier que la présence/type; ne jamais lire ou afficher la valeur.
46. Le Worker vérifie le Firebase ID token côté serveur et n'autorise que `oyonomathias@gmail.com`. Il signe les uploads dans le dossier fixe `mimig/photos` et les suppressions seulement si le `public_id` commence par ce dossier.
47. Ne jamais mettre le secret Cloudinary dans le code client, GitHub, les logs, les docs ou la conversation.
48. Les photos vont dans Cloudinary; Firestore collection `photos` conserve les métadonnées et le statut. Les visiteurs doivent requêter uniquement `status == 'published'`; les brouillons restent privés.
49. Les règles Firestore officielles complètes sont dans `docs/REGLES_FIRESTORE_ACTUELLES.txt`. Toute mise à jour doit conserver les règles déjà validées des collections `guides` et `announcements`.
50. Ne pas modifier les modules Guides et Annonces ni le code Flutter pendant le chantier Photos, sauf demande explicite ou bug confirmé.


40. Le propriétaire confirme que le Worker Cloudflare `mimig-photo-signature` existe et fournit son URL `https://mimig-photo-signature.oyonomathias.workers.dev`. Pour mettre à jour son code, utiliser désormais Cloudflare Workers Builds connecté au dépôt GitHub; ne plus demander de copier-coller le code dans l'éditeur Cloudflare.
41. Le fichier `wrangler.toml` doit rester à la racine et conserver `name = "mimig-photo-signature"` et `main = "worker/mimig-photo-signature.js"`. Le nom doit correspondre exactement au Worker existant dans Cloudflare.
42. Dans Workers Builds pour ce dépôt : Build command vide; Deploy command `npx wrangler deploy`; Root directory vide (racine par défaut `/`). Branche de production `main`.
43. Ne jamais placer un secret Cloudinary dans GitHub, `wrangler.toml`, le Build command ou les variables de build. Les seules valeurs publiques `FIREBASE_PROJECT_ID`, `CLOUDINARY_CLOUD_NAME` et `CLOUDINARY_API_KEY` peuvent être déclarées dans `[vars]` de `wrangler.toml` pour que Workers Builds les conserve. `CLOUDINARY_API_SECRET` reste uniquement un Secret dans Cloudflare.
44. Ne déclarer la connexion ni le déploiement réussis qu'après que le propriétaire a confirmé le résultat Cloudflare ou qu'un statut de déploiement vérifiable a été observé.
# 06 — RÈGLES OBLIGATOIRES POUR TOUTE IA

1. Lire docs/00_LIRE_EN_PREMIER.md avant toute modification.
2. Lire ensuite docs/01 à docs/07 dans l'ordre.
3. Le client travaille depuis son téléphone; l'IA écrit les fichiers directement dans GitHub quand les outils le permettent.
4. Répondre en français facile, avec des explications simples.
5. Avancer une étape à la fois.
6. Ne jamais recommencer le projet à zéro.
7. Lire les fichiers concernés avant de les modifier.
8. Après chaque travail, mettre à jour docs/03_ETAT_AVANCEMENT.md, docs/04_PROCHAINE_ETAPE.md et docs/05_JOURNAL.md.
9. Si une décision change, ajouter la nouvelle décision et sa raison dans docs/02_DECISIONS.md.
10. Si l'architecture change, mettre à jour docs/07_TECHNIQUE.md.
11. Ne jamais inventer un lien de site, d'APK ou de déploiement. Vérifier la réussite et l'accès réel.
12. Distinguer code écrit, test automatisé réussi, déploiement réussi et test sur téléphone.
13. **Priorité actuelle : le site internet MIMIG.** Le projet Flutter est en pause et doit être conservé sans suppression.
14. Le client n'a pas confirmé les audios. Ne pas lancer le chantier audio ni présenter des audios comme contenu officiel sans confirmation.
15. Site : HTML, CSS et JavaScript simple; pas de Flutter Web.
16. Ne pas brancher Firebase ou Cloudinary au site.
17. Ne pas modifier le code Flutter pendant le chantier du site.
18. Le dépôt MIMIG-APP est public par décision explicite du client pour tester GitHub Pages gratuitement; ne jamais changer de nouveau sa visibilité sans accord. Le site gratuit sera coupé si le dépôt redevient privé.
19. Ne jamais placer de mot de passe, clé privée, jeton d'accès ou autre secret dans le dépôt public.
20. Ne pas inventer le logo, le lien Facebook, les photos, les guides officiels ou l'adresse précise. Utiliser des placeholders clairement identifiés.
21. Garder un seul ensemble de mémoire officielle : docs/00 à docs/07. Ne pas recréer un résumé parallèle.
22. Ajouter les nouvelles entrées en haut du journal sans effacer l'historique.

23. Le client a confirmé le 19 décembre 2026 que le site s'ouvre sur son téléphone Android; ne plus demander de refaire ce test comme si le site n'avait jamais été publié.
24. Le logo officiel est désormais dans site/assets/logo-mimig-officiel.webp. Ne pas remettre le logo provisoire.
25. Les images Unsplash de la page d'accueil sont temporaires; les remplacer par les vraies photos du ministère quand le client les transmet.
26. La seule prochaine étape actuelle est de recevoir les vraies photos, le lien Facebook exact, les textes officiels des guides et l'adresse précise à Bangui.


27. Nouvelle décision du 19 décembre 2026 : le client du ministère publiera lui-même les guides, annonces/publicités et photos depuis un espace privé protégé par e-mail et mot de passe.
28. Les informations stables du site (logo, nom, devise, présentation, quatre activités, horaires, contacts et numéros de dons) restent codées en dur et ne sont pas éditables depuis l'espace client.
29. Architecture visée : Firebase Authentication, Firestore pour les contenus textuels et les autorisations, Cloudinary pour les photos.
30. Ne commencer aucun développement de l'espace client avant validation explicite du plan par le propriétaire.
31. Le dépôt est public : aucun mot de passe, secret Admin Firebase, clé privée Cloudinary ni jeton ne doit être ajouté au dépôt. Protéger Firestore par règles strictes et signer les envois Cloudinary côté serveur après authentification.
32. L'espace client doit être Android-first : gros boutons, textes lisibles, une colonne, formulaires courts et images compressées.
33. Ne pas modifier le code Flutter; l'application reste en pause.


34. Le plan de l'espace client est validé par le propriétaire le 19 décembre 2026; avancer petit pas par petit pas, depuis son téléphone, sans lui demander de créer un compte.
35. Comptes existants : Firebase Project ID `studio-735004933-61c31`, Auth domain `studio-735004933-61c31.firebaseapp.com`, Web App ID `1:401053589774:web:72c079db32e61f2f76f75f`; Cloudinary cloud name `dk3gqt62e`.
36. Ces valeurs sont des identifiants/configurations publiques. Ne jamais demander la clé secrète Cloudinary, ne jamais la placer dans GitHub, et ne jamais demander le mot de passe du client.
37. Condition absolue : pas de carte bancaire. Avant tout code d'upload Cloudinary, vérifier une solution serveur signée gratuite sans carte. Étudier Cloudflare Workers gratuit; si carte requise, arrêter et prévenir le propriétaire. Ne pas présenter un upload Cloudinary non signé comme protégé contre les tiers.
38. Les intégrations Guides, Annonces et Photos sont implémentées et leurs tests réels Android sont confirmés réussis. Les règles Firestore sont publiées.
39. Pas de code espace client avant retour de l'étape Firebase; pas de modification Flutter.


## Modification du 20 décembre 2026 — aides de l'espace client

Les encadrés d'aide Guides, Annonces et Photos sont présents dans `site/espace-client.html`. Conserver les textes et leur emplacement au-dessus de chaque formulaire lors des futures modifications, sauf demande explicite. Ils ne changent pas les formulaires ni la logique de publication. Ne pas modifier Firebase, Cloudinary, Cloudflare, Firestore ou Flutter pour cette fonctionnalité.


## Restructuration espace client — 20 décembre 2026

L'interface de `site/espace-client.html` est organisée en écrans contrôlés côté navigateur. Préserver les IDs des éléments de formulaire et de liste utilisés par `site/client.js`. La logique métier se trouve dans `site/client.js` et ne doit pas être changée lors d'une simple évolution de présentation. La barre inférieure ne doit être visible qu'après connexion et pas sur les écrans de formulaire. Les aides doivent rester repliables et fermées par défaut. Ne pas modifier les services Firebase/Firestore, Cloudinary, Worker ou Flutter sans demande explicite.


## Règle de préservation — retouches visuelles espace client (20 décembre 2026)

Pour les corrections de présentation de `site/espace-client.html`, conserver tous les IDs, formulaires et gestionnaires existants. L'état connecté est déterminé par `#dashboard[hidden]`; ne pas modifier `site/client.js` pour masquer l'introduction. Utiliser des SVG inline simples, sans dépendance ni image externe, pour les icônes. Toute modification limitée demandée par le propriétaire doit laisser Firebase/Firestore/Cloudinary/Cloudflare, Flutter et les autres pages intacts.

## Préservation des aides de l'espace client — 20 décembre 2026

Les trois aides `guide-help`, `announcement-help` et `photo-help` utilisent les classes `.help-accordion`, `.help-toggle` et `.help-content` dans `site/espace-client.html`. Pour une retouche visuelle, ne pas modifier les textes HTML, les attributs `aria-expanded`/`aria-controls`, les IDs ni le gestionnaire de clic qui ouvre/ferme les panneaux. Palette attendue : fond noir pour conteneur et contenu, texte des étapes blanc cassé, titre et chevron dorés, bordure dorée fine.

## Règle complémentaire — aides espace client (20 décembre 2026)

Pour toute correction visuelle des trois aides Guides/Annonces/Photos, le fichier concerné est `site/espace-client.html`. Contrôler aussi les styles généraux dans `site/client.css` et `site/styles.css`. Ne pas supposer qu'une règle sur le conteneur suffit : imposer le fond noir au conteneur, bouton, panneau ouvert, liste et éléments d'étape; forcer le titre/chevron dorés et les étapes blanches. Les mentions existantes « Enregistrer comme brouillon » et « Publier » doivent être dorées et grasses sans modifier les mots. Ne pas toucher au JavaScript métier ni aux autres pages.

## Préserver les fonctions lors des changements visuels de formulaires

Les trois formulaires de `site/espace-client.html` utilisent des IDs reliés à `site/client.js`. Toute refonte doit conserver exactement ces IDs, `data-status="draft"` / `data-status="published"`, le champ `#photo-file`, l'aperçu `#photo-preview-wrap` / `#photo-preview`, et les contrôles d'annulation/modification. Ne pas changer les gestionnaires ni les services Firebase/Cloudinary pour une demande purement visuelle. Quand un input file est masqué visuellement, garder l'élément original et un label associé par `for` afin que le sélecteur Android reste accessible. Vérifier l'ordre et le statut de chaque bouton ainsi que la navigation en mode formulaire.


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


54. Pour la refonte de connexion version 39, conserver le thème noir et doré et l'approche Android-first. Le bouton œil ne fait qu'alterner l'affichage du champ mot de passe; ne pas modifier Firebase Auth. Garder les deux administrateurs autorisés déjà configurés, sans remplacer l'adresse du propriétaire. Ne jamais préremplir l'e-mail ni ajouter de secret. La présentation de connexion est indépendante des écrans et formulaires du tableau de bord.


55. Version 40 : pour Horaires, conserver le fond noir intégral, les cartes compactes noir/doré, les deux rendez-vous exacts, l'adresse en une seule occurrence et le lien WhatsApp déjà présent. Ne jamais modifier le pied de page partagé. Pour la connexion, retirer seulement le message technique initial demandé, sans toucher à la logique d'authentification, aux deux administrateurs ou aux messages d'erreur.


## Règle interface version 41 — listes et boîtes de dialogue

Pour les listes admin Guides, Annonces et Photos, utiliser le thème noir/doré : aucun grand panneau blanc autour de la liste, cartes charbon, bordure dorée discrète, badge état en haut à gauche, date/période en haut à droite, titre blanc gras, description gris clair et boutons Modifier/Supprimer tactiles. Conserver les images des photos et le bouton Actualiser sombre doré aligné à droite.

Ne jamais utiliser confirm() ni alert() dans l'espace client. Toute confirmation utilisateur doit utiliser la fenêtre MIMIG accessible via window.mimigConfirm, présente dans site/espace-client.html. Pour suppression, fournir le titre exact selon le type et le vrai nom de l'élément. Le refus ou clic extérieur annule sans action; l'acceptation déclenche ensuite la fonction métier existante. Les confirmations de publication doivent également rester personnalisées.


## Règle interface version 42 — connexion

Le bouton Se connecter déclenche un écran de chargement plein écran noir/doré, avec logo officiel rond, anneau doré rotatif, nom MIMIG, textes de patience, barre de progression animée et devise en bas. Le formulaire est caché pendant l'attente; ne jamais laisser un texte rose de chargement sous la carte ni permettre plusieurs soumissions. À la réussite, retirer le loader et laisser le flux d'authentification afficher Accueil. À l'erreur, retirer le loader, revenir au formulaire, conserver l'e-mail et afficher une erreur française dans une carte sombre à bordure rouge discrète. Les champs de connexion doivent rester sombres et blancs même en autofill. Ne pas modifier Firebase Auth, les deux administrateurs autorisés, les écrans de gestion, les services externes ni Flutter.

## Règle interface version 43 — actions et formulaires

Réutiliser le loader plein écran commun pour toutes les actions asynchrones de l'espace client; changer son texte selon l'action, couvrir l'interface et bloquer les doubles déclenchements. Ne pas afficher de texte rose de progression sous les formulaires. Après succès, afficher un message clair dans une carte sombre or/vert; après échec, carte sombre bordée de rouge, français simple avec « vous », fermer le loader et conserver les valeurs saisies. Les trois formulaires Guides, Annonces et Photos doivent rester intégralement noirs/dorés, y compris dates, textarea, select, upload et aperçus; bouton Publier doré, brouillon sombre/or, Annuler sombre/gris. Ne pas changer la logique Firebase/Firestore/Cloudinary, les deux administrateurs, les pages publiques, Cloudflare ni Flutter.



## Règle — couvertures facultatives des guides (version 44)

Les guides peuvent avoir une image de couverture facultative. Réutiliser exclusivement le circuit Photos existant : préparation image côté navigateur, ID token Firebase, Worker Cloudflare `mimig-photo-signature`, signature serveur et upload Cloudinary. Ne jamais exposer de secret ni changer le Worker ou ses bindings pour cette fonctionnalité. Enregistrer les références de l'image dans le document guide avec `coverImageUrl` et `coverPublicId`; ne pas créer une nouvelle collection ni modifier les règles Firestore. Les anciens guides sans ces champs doivent continuer à fonctionner. Dans les listes, ne montrer une vignette que si l'URL existe. Sur le site public, afficher la couverture entière (`object-fit: contain`), sans recadrer les affiches qui peuvent contenir prix, textes et numéros; la placer avant le titre de la carte et avant le texte du guide ouvert. Garder la couverture facultative à la création et à la modification. En cas d'erreur, conserver les textes saisis. Ne pas toucher aux annonces, photos, connexion, navigation, menu, pied de page ni Flutter.


## Règle version 45 — guides commerciaux avec prix facultatif et commande

La page publique Guides utilise un fond noir intégral et des cartes noir charbon à bordure dorée. Conserver l'en-tête, le menu, le pied de page et le bouton WhatsApp flottant existants. Les couvertures de guides doivent rester entières (`object-fit: contain`) sans couper les affiches. Chaque guide publié présente dans cet ordre : couverture si présente, période en petit doré majuscule, titre blanc, résumé gris, prix si `price` est valide, bouton doré de commande WhatsApp, puis lien « Voir la présentation ». Le prix Firestore `price` est facultatif; vide/absent signifie ne rien afficher, mais le bouton Commander reste obligatoire. Formater les montants avec séparateur des milliers en FCFA. WhatsApp doit ouvrir `https://wa.me/23675866706` avec un message prérempli contenant le titre exact du guide. Dans la présentation développée, afficher la couverture entière en haut et le même bouton après le texte. Le champ admin Prix (FCFA) se place entre Résumé et Texte complet, accepte uniquement une valeur numérique entière positive ou vide, et doit préremplir la modification; la liste Mes guides affiche le prix s'il existe. Ne jamais écraser les autres champs lors d'une édition. Préserver tous les guides existants, notamment « Vaincre la distraction ». Ne pas toucher aux annonces, photos, autres pages publiques, menu, footer, règles Firestore, secrets, Cloudinary, Cloudflare ou Flutter sans demande explicite.


## Règle version 48 — panneau de présentation publique Guides

Dans `site/guides.js`, après chargement réussi d'au moins un guide, retirer du DOM `#public-guides-message` plutôt que de conserver un élément vide. Si aucun guide ou si erreur de chargement, conserver le message utile. Le style local de `site/guides.html` doit empêcher l'ancien style partagé blanc de transformer le message d'état en barre blanche. Dans la présentation développée, ne jamais réafficher la couverture : elle est déjà présente entière dans la carte. Le texte est aligné à gauche, gris clair, avec interligne confortable et espace entre paragraphes. Conserver le bouton Commander en fin de texte. Le libellé du summary est « Voir la présentation » fermé et « Fermer la présentation » ouvert. Toute correction reste limitée à la page Guides et à ses docs sauf demande explicite.

## Précautions version 51 — compteurs publics

- Ne jamais autoriser les visiteurs à écrire directement dans `guides`, `photos` ou `announcements`; leurs contenus restent administrateur uniquement.
- Les compteurs anonymes résident exclusivement dans `publicEngagement`. Les règles doivent vérifier les champs autorisés et un changement d'une unité; conserver les deux comptes admin.
- Les règles dans `docs/REGLES_FIRESTORE_ACTUELLES.txt` sont proposées pour publication manuelle; ne jamais dire qu'elles sont actives sans preuve dans Firebase Console.
- `localStorage` est une limitation pratique des likes répétés sur le même navigateur, pas une identité vérifiée ni une protection anti-fraude inviolable.
- Préserver `site/espace-client.html`, ses formulaires et le menu/pied de page existants lors de toute amélioration de la navigation publique.

## Règle version 55 — présentation compacte des interactions

Pour les boutons Like, Commenter et Partager sur Guides, Photos et Annonces, conserver une seule rangée de trois zones tactiles réparties sur la carte. Chaque zone affiche uniquement SVG + compteur côte à côte; ne pas afficher de libellé en dessous. Like actif : cœur plein doré et compteur doré. État normal : icône et compteur blanc cassé. Commenter : bulle en trait fin. Partager : flèche courbée vers la droite, sans carré ni flèche diagonale externe. Garder la fine séparation dorée au-dessus et des zones tactiles confortables Android.

Ne jamais modifier la logique des compteurs ou données pour une demande purement visuelle : préserver Firestore publicEngagement, onSnapshot, transactions, les compteurs existants, la clé localStorage du Like, WhatsApp +23675866706 et le partage natif/copie. Ne pas toucher au header fixe, à la navigation basse, à l'espace client, aux formulaires ou aux autres pages sans demande explicite.

## Règles PWA et hors ligne — version 56

- Ne pas appliquer le service worker à espace-client.html; ne pas mettre en cache les réponses Firebase Auth/Firestore. Les opérations administrateur doivent continuer à nécessiter Internet.
- Toute page publique doit référencer manifest.webmanifest et pwa.js; conserver la portée sous /MIMIG-APP/. Lors d'une nouvelle release, augmenter la constante de version dans sw.js et les cache-busters HTML.
- Garder le réseau prioritaire pour les navigations et le rafraîchissement des ressources; utiliser le cache comme repli hors ligne. Ne jamais servir volontairement une vieille page quand le réseau répond.
- Conserver les images externes déjà vues dans le cache service worker, en particulier Cloudinary.
- Conserver persistentLocalCache Firestore pour Guides, Photos, Annonces et interactions. Préférer l'affichage getDocsFromCache immédiat puis rafraîchir avec getDocs.
- Ne jamais revenir à runTransaction directement au clic hors ligne. Les clics sont mis dans la file locale mimig-pending-engagement-event-*; chaque événement possède un ID stable, puis une transaction vérifie le reçu publicEngagementEvents/{id} avant de changer le compteur. Ne supprimer un événement local qu'après transaction réussie.
- Like reste optimiste et conserve la clé localStorage mimig-liked-{type}-{id}. Commenter/Partager sont aussi mis en file.
- Les règles de la collection publicEngagementEvents sont dans docs/REGLES_FIRESTORE_ACTUELLES.txt. Toute modification de ces règles doit conserver les deux administrateurs et les restrictions des collections Guides, Annonces, Photos. Les règles ne sont pas déployées par GitHub; le propriétaire doit les publier dans Firebase Console.


## Règle ajoutée — diagnostic Auth v57

Ne pas interpréter `auth/invalid-credential` comme une preuve de mot de passe faux : selon les réglages Firebase, ce code peut masquer un compte introuvable. Conserver le message combiné et vérifier Firebase Authentication côté propriétaire. Ne jamais demander ni afficher le mot de passe. Le parcours admin ne doit pas activer la connexion anonyme; les compteurs publics utilisent leur propre application Firebase séparée.
