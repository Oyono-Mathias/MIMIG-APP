# 04 — PROCHAINE ÉTAPE UNIQUE

Le Worker Cloudflare `mimig-photo-signature` existe déjà. URL communiquée par le propriétaire : https://mimig-photo-signature.oyonomathias.workers.dev.

La préparation GitHub est terminée : `worker/mimig-photo-signature.js` contient le code et `wrangler.toml` à la racine déclare le Worker `mimig-photo-signature` avec ce fichier comme point d'entrée. Aucun secret ni variable runtime n'est stocké dans GitHub.

**Étape actuelle unique : connecter le dépôt GitHub à ce Worker avec Cloudflare Workers Builds.** Sur téléphone :

1. Ouvrir Cloudflare Dashboard > Workers & Pages.
2. Ouvrir le Worker existant `mimig-photo-signature`.
3. Ouvrir Settings > Builds.
4. Toucher Connect.
5. Autoriser Cloudflare à accéder à GitHub si demandé.
6. Choisir le dépôt `Oyono-Mathias/MIMIG-APP` et la branche `main`.
7. Dans les réglages : Build command = laisser vide; Deploy command = `npx wrangler deploy`; Root directory = laisser vide (racine `/`).
8. Enregistrer / connecter. Si Cloudflare lance automatiquement un déploiement, attendre la fin et vérifier qu'il est réussi.

Le fichier `wrangler.toml` est à la racine du dépôt. Le nom dans Cloudflare doit rester exactement `mimig-photo-signature`. Ne pas ajouter de secret dans GitHub ni dans les variables de build. Les variables runtime et le secret Cloudinary seront ajoutés directement dans Cloudflare à l'étape suivante, après confirmation de la connexion.

Après cette étape, le propriétaire transmet le résultat affiché (succès ou message d'erreur). Ne pas avancer à la configuration des secrets avant cette confirmation.
