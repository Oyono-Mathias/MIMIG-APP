# 04 — PROCHAINE ÉTAPE UNIQUE

## À faire par le propriétaire dans Firebase

Avant de tester le nouveau module Photos, ouvrir Firebase Console > Firestore Database > Règles, remplacer entièrement les règles actuelles par le contenu de `docs/REGLES_FIRESTORE_ACTUELLES.txt`, puis appuyer sur **Publier**.

Ces règles conservent les accès existants aux guides et annonces et ajoutent la collection `photos`. Les visiteurs non connectés lisent uniquement les documents dont `status == 'published'`. Seul `oyonomathias@gmail.com` peut créer, modifier et supprimer dans les trois collections.

Après avoir publié les règles, ouvrir le site sur Android avec Internet et WARP si nécessaire, puis tester les boutons Photos dans l'ordre indiqué dans la réponse de livraison : brouillon, publication, galerie publique, modification et suppression. Ne pas utiliser de photos confidentielles pour le premier test.

URL espace client : https://oyono-mathias.github.io/MIMIG-APP/espace-client.html
URL galerie : https://oyono-mathias.github.io/MIMIG-APP/photos.html
