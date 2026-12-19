# 04 — PROCHAINE ÉTAPE UNIQUE

## Tester la connexion sur Android puis sécuriser Firestore

La configuration Firebase Web est intégrée dans `site/client.js`. Le compte `oyonomathias@gmail.com` a été créé par le propriétaire. Ouvrir https://oyono-mathias.github.io/MIMIG-APP/espace-client.html, saisir cet e-mail et son propre mot de passe, vérifier que les trois boutons apparaissent, puis toucher Déconnexion. Si Firebase indique que le domaine n'est pas autorisé, ouvrir Firebase Console > Authentication > Settings > Authorized domains et ajouter `oyono-mathias.github.io`.

Après le test de connexion, prochaine étape technique : établir les règles Firestore deny-by-default et une autorisation admin basée sur l'UID. Le contrôle d'e-mail dans le navigateur ne suffit pas à protéger les données. Ne pas activer les formulaires ni les uploads avant cette sécurité.
