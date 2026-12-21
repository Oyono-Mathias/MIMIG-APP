## 21 décembre 2026 — Test de la publication hors ligne version 60

Après réussite du workflow GitHub Pages et vérification du déploiement du Worker mimig-photo-signature, ouvrir :
https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=59

Sur le téléphone Android :
1. Avec Internet, ouvrir l'espace client, se connecter avec l'un des deux comptes autorisés, attendre l'affichage des trois listes, puis fermer complètement le navigateur ou l'application.
2. Activer le mode avion et rouvrir le même lien. Vérifier que le tableau de bord admin s'ouvre sans redemander le mot de passe.
3. Créer et publier un guide sans couverture, puis un guide avec couverture; créer une annonce avec ses dates; choisir une photo et publier. Chaque élément doit apparaître avec « En attente de connexion ».
4. Fermer complètement puis rouvrir l'espace client en mode avion : les textes, images et badges doivent toujours être présents. Vérifier qu'une publication en attente peut être annulée.
5. Désactiver le mode avion. Vérifier les états « Publication en cours… », puis disparition du badge après succès. Vérifier sur les pages publiques que le guide, l'annonce (dans sa période) et la photo apparaissent une seule fois.
6. En cas d'échec, lire le message français dans la carte en attente; l'élément doit rester sur le téléphone pour réessai.

La première connexion sur un téléphone neuf doit toujours être effectuée avec Internet. Modifier/supprimer un contenu déjà en ligne reste en ligne uniquement.

# 04 — PROCHAINE ÉTAPE UNIQUE

## État actuel : les trois modules sont validés

Le propriétaire confirme les tests réels réussis sur Android :
- Guides : brouillon privé, publication publique, suppression.
- Annonces : brouillon privé, publication sur l'accueil selon les dates, suppression.
- Photos : upload depuis le téléphone via Cloudinary et le Worker `mimig-photo-signature`, brouillon privé, publication dans `photos.html`, suppression Firestore et disparition du site.
- Règles Firestore publiées : visiteurs en lecture uniquement sur les contenus publiés; seul `oyonomathias@gmail.com` peut créer, modifier et supprimer.

L'adresse `oyonomathias@gmail.com` est un compte de test. **Prochaine action à réaliser seulement lorsque le client final aura confirmé son adresse e-mail : remplacer l'adresse de test par l'adresse confirmée dans les contrôles d'accès et les règles Firestore, puis tester l'accès administrateur.** Ne pas deviner cette adresse et ne pas utiliser `mimigmission@gmail.com` sans confirmation explicite.

## Limite connue à planifier plus tard

Lorsqu'une photo est supprimée, ses métadonnées Firestore sont supprimées et elle disparaît du site, mais son fichier reste dans Cloudinary. Prévoir une opération de nettoyage des fichiers orphelins Cloudinary dans une étape ultérieure. Ne pas prétendre que la suppression Cloudinary fonctionne actuellement.

Aucune modification du code du site n'est demandée pour le moment.

URL espace client : https://oyono-mathias.github.io/MIMIG-APP/espace-client.html
URL galerie : https://oyono-mathias.github.io/MIMIG-APP/photos.html


## Après ajout des aides de publication — 20 décembre 2026

Faire un contrôle visuel sur téléphone Android de `site/espace-client.html?v=27` après la réussite de GitHub Actions. Vérifier que les trois encadrés sont lisibles et placés au-dessus du bon formulaire, sans gêner les champs ni les boutons. Aucun autre changement n'est requis pour cette petite amélioration.


## Vérification de la nouvelle navigation — 20 décembre 2026

Après publication GitHub Actions, ouvrir `https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=28` sur Android. Vérifier connexion et déconnexion, navigation entre les quatre écrans, compteurs, ouverture/fermeture des aides, ajout et modification des trois contenus, retour sans enregistrer et retour automatique à la liste après enregistrement. Confirmer que les opérations Firestore et l'envoi Cloudinary fonctionnent comme avant.


## Test après correctifs espace client — 20 décembre 2026

Ouvrir `https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=29` après réussite du workflow Pages. Vérifier sur Android : (1) le bloc « ESPACE PRIVÉ » est visible avant connexion et disparaît après connexion; (2) « ← Accueil » est seul sur sa ligne et le titre doré est dessous dans Guides, Annonces et Photos; (3) icônes maison, livre ouvert, haut-parleur et paysage sont claires et dorées sur cartes/navigation; (4) connexion, déconnexion, formulaires, création, modification, publication, suppression, compteurs et aides repliables fonctionnent toujours.

## Vérifier les couleurs des aides — 20 décembre 2026

Après réussite du workflow GitHub Pages, ouvrir `https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=30`. Sur Android, contrôler les trois aides Guides, Annonces et Photos : encadré noir fermé et ouvert, titre et flèche dorés, étapes blanc cassé et faciles à lire, bordure dorée fine. Vérifier également que chaque aide s'ouvre et se ferme normalement.

## Mise à jour — 20 décembre 2026

Après le commit `4806125900d5afeff965b39b6605afc7a884189d`, vérifier que le workflow GitHub Pages publie bien la branche `main`, puis demander au propriétaire de tester `espace-client.html?v=31` sur Android, en ouvrant les trois aides. Ne pas toucher aux fonctions, textes, Firebase/Firestore, Cloudinary, Cloudflare, Flutter ni aux autres pages. Si un défaut persiste après le déploiement, examiner le rendu et le cache du téléphone avant tout nouveau changement.

## Étape en cours — vérifier la refonte des formulaires (20 décembre 2026)

Le code de présentation est commité dans `site/espace-client.html` (commit `ca19d57c66e3d44d36f6cb3dc171295b4c0f6bff`). Prochaine action : vérifier l'exécution GitHub Actions déclenchée par ce commit, lire les éventuels échecs de test, puis fournir `espace-client.html?v=32` uniquement si la publication est confirmée. Le propriétaire doit ensuite tester les trois formulaires sur Android, particulièrement le sélecteur de photo et le maintien des onglets actifs.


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


## Vérification version 39 — connexion espace client

Après réussite de GitHub Actions, ouvrir `https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=39` sur Android. Vérifier que tout tient sur l'écran, que l'e-mail est vide, que l'œil affiche/masque le mot de passe, que Mot de passe oublié fonctionne, que les deux administrateurs peuvent se connecter, puis contrôler les écrans Guides, Annonces, Photos et leurs formulaires sans régression. Aucune modification Firebase ou des services externes n'est prévue.


## Test version 40 — Horaires et connexion

Après réussite de GitHub Actions, tester `https://oyono-mathias.github.io/MIMIG-APP/horaires.html?v=40` sur Android : fond noir jusqu'au footer, jeudi 16h00–18h00, vendredi 12h00–13h00, adresse une seule fois et bouton WhatsApp fonctionnel. Tester aussi `https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=40` : aucun texte technique rose et aucun message initial à vide. Ne pas modifier les services externes.


## Prochaine vérification — espace client version 41

Tester sur Android https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=41 après succès du workflow GitHub Pages : ouvrir Mes guides, Mes annonces et Mes photos; vérifier cartes, titres, dates, statuts, boutons et aperçu photo. Pour chaque type, tester « Non, garder », toucher hors de la fenêtre puis « Oui, supprimer » sur un élément de test. Vérifier également la confirmation personnalisée de publication. Ne pas modifier Firebase/Firestore, Cloudinary, Cloudflare ni Flutter pour ce test.


## Test Android — espace client version 42

Après succès de GitHub Actions, ouvrir `https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=42`. Tester un compte valide : écran noir/doré visible pendant la connexion puis arrivée sur Accueil. Tester un mot de passe erroné : loader masqué, formulaire réaffiché, e-mail conservé et erreur lisible dans la carte rouge discrète. Vérifier aussi le remplissage automatique des champs : fond sombre et texte blanc. Enfin parcourir Accueil, Guides, Annonces, Photos et les formulaires. Ne pas modifier Firebase, Firestore, Cloudinary, Cloudflare ou Flutter pour ces tests.

## Test Android — espace client version 43

Après publication GitHub Pages, ouvrir https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=43. Tester les formulaires Guides, Annonces et Photos : cartes et champs noirs/dorés, dates sombres, bouton Publier doré, brouillon sombre bordé d'or, Annuler gris. Tester les actions longues : publication, brouillon, modification, suppression après confirmation, envoi photo, déconnexion et Actualiser. Le loader doit couvrir l'écran, empêcher un second toucher, afficher le libellé approprié, puis disparaître. Vérifier les messages succès/erreur et que les valeurs sont conservées après un échec. Ne pas toucher aux services Firebase/Cloudinary/Cloudflare pendant ces essais.



## Test Android — couvertures des guides version 44

Après réussite du workflow GitHub Pages, ouvrir `https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=44`. Dans Mes guides, vérifier que « Vaincre la distraction » est toujours présent et ouvrir Modifier : les textes doivent être conservés et la zone de couverture vide. Choisir une affiche : aperçu entier, sans découpe; tester Changer puis Enlever. Enregistrer d'abord comme brouillon et vérifier que le guide reste privé; modifier ensuite et publier pour vérifier la couverture sur la page publique Guides, au-dessus du titre puis en haut du texte ouvert. Vérifier également un ancien guide sans couverture. Tester un échec réseau éventuel : les textes saisis doivent rester dans le formulaire. Ne pas modifier Firebase, les règles Firestore, Cloudinary, Cloudflare, annonces, photos, menu, footer ou Flutter.


## Test Android — Guides version 45

Après réussite du workflow GitHub Pages, tester `https://oyono-mathias.github.io/MIMIG-APP/guides.html?v=45` et `https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=45`. Sur la page publique, vérifier le fond noir de haut en bas, les cartes noir/doré, l'absence du compteur et du badge MIMIG, la couverture entière, l'ordre période/titre/résumé/prix/commande/présentation, et le message WhatsApp qui contient le vrai titre. Ouvrir « Voir la présentation » et vérifier couverture, texte et bouton Commander en bas. Dans l'espace client, ouvrir Modifier sur « Vaincre la distraction » : confirmer que le titre, le résumé, le texte et la couverture sont conservés; le prix peut être vide. Saisir 2000, enregistrer, puis vérifier 2 000 FCFA dans Mes guides et sur la page publique. Tester aussi un guide sans prix : aucune ligne prix, mais bouton Commander toujours présent. Ne pas modifier les autres pages, annonces, photos, menu, footer, règles Firestore ou services externes.


## Test Android — Guides version 48

Ouvrir `https://oyono-mathias.github.io/MIMIG-APP/guides.html?v=48` après la réussite de GitHub Pages. Vérifier qu'après chargement aucune barre blanche vide n'apparaît au-dessus des cartes; que la carte du guide reste inchangée (couverture entière, période, titre, résumé, prix, bouton Commander); ouvrir « Voir la présentation » et confirmer qu'aucune seconde couverture ne se répète, que le texte est aligné à gauche en gris clair et suffisamment espacé, que le bouton Commander est en bas, et que le libellé devient « Fermer la présentation », puis revient à « Voir la présentation » à la fermeture. Vérifier les autres pages publiques pour confirmer qu'aucune barre blanche vide similaire n'est présente. Aucun changement de données requis.

## Prochaine étape après la version 51

1. Ouvrir Firebase Console > projet `studio-7350049333-61c31` > Firestore Database > onglet **Règles**.
2. Remplacer tout le contenu par le texte complet de `docs/REGLES_FIRESTORE_ACTUELLES.txt`.
3. Vérifier que les deux adresses administrateur sont toujours présentes, puis cliquer sur **Publier**.
4. Tester sur Android les boutons Like, Commenter et Partager pour un guide, une photo et une annonce; confirmer que les nombres se synchronisent sur un autre navigateur/appareil.
5. Tester les liens partagés directs. Le client doit confirmer le rendu réel et les opérations Firebase avant de considérer la version validée.

Ne pas modifier les règles dans le code de l'espace client; ne pas supprimer les autorisations existantes des deux administrateurs.

## Vérification Android — interactions version 55

Après réussite du workflow de publication, ouvrir :
- Guides : https://oyono-mathias.github.io/MIMIG-APP/guides.html?v=55
- Photos : https://oyono-mathias.github.io/MIMIG-APP/photos.html?v=55
- Accueil / Annonces : https://oyono-mathias.github.io/MIMIG-APP/?v=55

Vérifier sur Android que chaque carte affiche une seule ligne avec cœur + nombre, bulle + nombre et flèche courbée vers la droite + nombre, sans mots dessous. Vérifier que le cœur devient doré rempli après Like, que les compteurs continuent de se synchroniser, que Commenter ouvre le WhatsApp du ministère et que Partager ouvre le menu de partage. Confirmer aussi que les grandes zones tactiles restent faciles à toucher. Ne pas modifier les données ni les règles Firestore pour ce contrôle.

## Étape suivante — activer et tester la PWA v56

1. Dans GitHub, attendre que le workflow « Publish MIMIG website » du dernier commit passe au vert et que le déploiement Pages soit terminé.
2. Dans Firebase Console, ouvrir le projet MIMIG > Firestore Database > Règles. Remplacer le contenu par le fichier complet docs/REGLES_FIRESTORE_ACTUELLES.txt, puis cliquer Publier. Ces règles conservent les deux comptes administrateurs et ajoutent les reçus immuables publicEngagementEvents.
3. Sur Android, ouvrir le site en Chrome avec Internet, parcourir Accueil, Guides, Photos et Annonces, attendre que les contenus/images se chargent, puis utiliser « Installer l’application » ou le menu Chrome > Installer l’application / Ajouter à l'écran d'accueil.
4. Ouvrir l'icône MIMIG installée, afficher des guides/photos/annonces déjà visités, couper Internet et vérifier qu'ils restent visibles avec le message hors ligne.
5. Toujours hors ligne, tester Like, retirer Like, Commenter et Partager. Les compteurs doivent réagir immédiatement. Réactiver Internet, attendre la synchronisation puis vérifier les nombres depuis une nouvelle visite. Ne pas multiplier les tests sur les publications réelles sans nécessité.
6. Tester la connexion et les opérations des deux administrateurs dans l'espace client avec Internet.

Lien public à tester après publication : https://oyono-mathias.github.io/MIMIG-APP/?v=56
Pages secondaires : guides.html?v=56, photos.html?v=56.


## Après le diagnostic connexion v57

Tester sur Android avec `https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=57`. Saisir l'adresse client (les majuscules éventuelles sont normalisées automatiquement) et le mot de passe exact, sans le modifier. Si Firebase affiche encore le message combiné d'identifiants non vérifiés, vérifier directement dans Firebase Authentication que le compte est activé et réinitialiser son mot de passe depuis Firebase Console si nécessaire. Ne jamais transmettre le mot de passe à l'assistant. Vérifier GitHub Actions et Pages avant de conclure que v57 est publiée.


## Test Android — correction du blocage Photos version 61

Ouvrir https://oyono-mathias.github.io/MIMIG-APP/espace-client.html?v=61 après la réussite du déploiement.

1. Se connecter avec l'un des deux comptes administrateurs.
2. Choisir une photo, remplir le titre, la catégorie et éventuellement la description, puis toucher Publier.
3. Vérifier que l'écran plein écran se ferme rapidement et que la photo apparaît dans Mes photos avec « Publication en cours… », puis « Publié » si l'envoi réussit.
4. Refaire un essai hors ligne : la carte doit afficher « En attente de connexion » et garder la photo. Réactiver Internet; l'envoi doit reprendre automatiquement.
5. Si un envoi échoue, toucher « Réessayer » sur la carte en attente. Vérifier que le formulaire initial n'a pas besoin d'être rempli de nouveau.
6. Confirmer enfin que la photo publiée apparaît dans la galerie publique.

Si le problème persiste, transmettre une capture de la carte d'attente et le message affiché, sans transmettre de mot de passe ni de secret. Vérifier le statut GitHub Actions avant de considérer v61 disponible.


## Prochaine vérification — version 62

1. Ouvrir l'espace client avec Internet et laisser charger successivement Guides, Annonces et Photos : cela crée les trois copies locales sur le téléphone.
2. Couper Internet, fermer puis rouvrir l'espace client depuis le même navigateur/PWA déjà connecté.
3. Vérifier que les trois listes montrent leurs contenus précédemment chargés et le message hors ligne.
4. Vérifier qu'une photo, un guide ou une annonce locale en attente apparaît une seule fois avec « En attente de connexion »; si elle porte une erreur, vérifier le bouton « Réessayer ».
5. Rétablir Internet et vérifier que les listes se mettent à jour sans doublons et que les éléments synchronisés quittent la file.

Ne pas supprimer de données du navigateur ni vider le cache avant ce test. La copie initiale v62 doit avoir été créée une fois en ligne.
