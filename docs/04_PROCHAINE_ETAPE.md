# 04 — PROCHAINE ÉTAPE UNIQUE

## Faire valider le plan de l'espace client

Décision enregistrée : le client du ministère doit gérer lui-même, depuis un espace privé sur téléphone Android, les guides de méditation, annonces/publicités et photos. Les informations stables du site restent codées en dur. Firebase Authentication protège la connexion, Firestore stocke les textes et contenus, Cloudinary héberge les photos. Le dépôt GitHub public ne contiendra aucun secret.

**Action unique :** lire le plan présenté dans la conversation et confirmer ou demander des modifications. Aucun code ne doit être écrit avant cette validation explicite.

Après validation seulement, procéder étape par étape à la création des comptes/services et au développement. L'application Flutter reste en pause et ne doit pas être modifiée.
# 04 — PROCHAINE ÉTAPE UNIQUE

## Étape 1 : activer Firebase depuis le téléphone du propriétaire

Le plan de l'espace client est validé. Firebase et Cloudinary existent déjà. Configuration publique fournie : Firebase Project ID `studio-735004933-61c31`, Auth domain `studio-735004933-61c31.firebaseapp.com`, Web App ID `1:401053589774:web:72c079db32e61f2f76f75f`; Cloudinary cloud name `dk3gqt62e`. Ne jamais demander la clé secrète Cloudinary et ne placer aucun secret dans le dépôt public.

**Action actuelle :** le propriétaire doit activer Authentication > Sign-in method > Email/Password, puis confirmer avec une capture ou un message. Après confirmation seulement, l'accompagner dans la création de Firestore en mode production et attendre une capture des régions avant de choisir.

Condition bloquante avant développement : trouver et vérifier une solution d'upload Cloudinary signée, gratuite et sans carte bancaire. Piste à étudier : Cloudflare Workers gratuit. Si une carte est requise, arrêter et prévenir le propriétaire. Aucun code à écrire pendant l'étape 1. Flutter reste en pause.
