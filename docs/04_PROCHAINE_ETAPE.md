# 04 — PROCHAINE ÉTAPE UNIQUE

## Finaliser la connexion Firebase et créer le compte administrateur

Administrateur de test : `oyonomathias@gmail.com`. Créer cet utilisateur depuis Firebase Console > Authentication > Users > Add user, en choisissant son propre mot de passe; ne jamais communiquer ce mot de passe. La page `site/espace-client.html` attend encore la clé API Web (`apiKey`) dans `site/client.js`. La trouver : Paramètres du projet (roue dentée) > Général > Vos applications > application Web > SDK setup and configuration > Config. C'est une valeur publique, pas le secret Cloudinary. Ensuite tester l'accès autorisé et le refus d'un autre compte, puis déployer des règles Firestore deny-by-default avant d'activer les formulaires.
