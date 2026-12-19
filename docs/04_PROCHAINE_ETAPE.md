# 04 — PROCHAINE ÉTAPE UNIQUE

Le compte Cloudflare du propriétaire est créé et accessible sans carte bancaire. Le code du Worker est prêt dans le dépôt : `worker/mimig-photo-signature.js`.

**Étape actuelle : créer le Worker dans Cloudflare et y coller le code, sans ajouter de secret pour l'instant.** Depuis le tableau de bord Cloudflare : Workers & Pages > Create > Create Worker; nommer `mimig-photo-signature`; créer/déployer le Worker initial; ouvrir Edit code; remplacer tout le code par le contenu intégral du fichier GitHub `worker/mimig-photo-signature.js`; enregistrer et déployer. Si Cloudflare propose d'ajouter des variables, ignorer pour le moment. Le Worker affichera une erreur de configuration tant que les variables/secrets ne sont pas ajoutés; c'est attendu.

Après publication, le propriétaire transmet uniquement l'URL publique `https://...workers.dev`. Ne jamais demander ni transmettre la valeur du secret Cloudinary.
