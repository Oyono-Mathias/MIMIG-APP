# 04 — PROCHAINE ÉTAPE UNIQUE

## Tester la connexion sur Android puis sécuriser Firestore

La configuration Firebase Web est intégrée dans `site/client.js`. Le compte `oyonomathias@gmail.com` a été créé par le propriétaire. Ouvrir https://oyono-mathias.github.io/MIMIG-APP/espace-client.html, saisir cet e-mail et son propre mot de passe, vérifier que les trois boutons apparaissent, puis toucher Déconnexion. Si Firebase indique que le domaine n'est pas autorisé, ouvrir Firebase Console > Authentication > Settings > Authorized domains et ajouter `oyono-mathias.github.io`.

Après le test de connexion, prochaine étape technique : établir les règles Firestore deny-by-default et une autorisation admin basée sur l'UID. Le contrôle d'e-mail dans le navigateur ne suffit pas à protéger les données. Ne pas activer les formulaires ni les uploads avant cette sécurité.


## Vérifier le premier test navigateur automatique

Après le prochain push, ouvrir l'exécution Publish MIMIG website dans GitHub Actions et attendre les deux jobs : deploy puis test-publication. Le site ne sera considéré comme testé que si les deux réussissent. En cas d'échec, ouvrir l'artifact mimig-site-smoke-test, récupérer resultats.json et les captures PNG, puis transmettre ces éléments pour diagnostic. Le test émule un téléphone Android de 393 px dans Chromium; il ne remplace pas le test final sur le vrai téléphone et le réseau mobile.
