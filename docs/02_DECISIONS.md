# 02 — DÉCISIONS ET RAISONS

Ce fichier conserve les décisions. Une proposition ou une décision à confirmer ne doit pas être présentée comme définitivement validée. Ajouter une entrée datée lorsqu'une décision change; ne pas réécrire l'histoire.

## Décisions de base

| Décision | Raison / contexte | Statut |
|---|---|---|
| Flutter / Dart pour l'application Android | Construire une application mobile et produire un APK Android avec une base de code maintenable. | Confirmée |
| Firebase Cloud Firestore pour les informations et métadonnées | Le client privilégie une base gérée avec une offre gratuite adaptée au démarrage et sans mise en veille automatique comparable à certains services gratuits. Quotas et conditions peuvent évoluer; les vérifier avant lancement. | Choix confirmé, configuration à faire |
| Firebase Authentication pour le compte admin seulement | Protéger la gestion des contenus sans imposer de compte aux auditeurs. | Confirmée |
| Cloudinary pour les audios et images, pas Firebase Storage | Le client veut héberger les médias hors de Firebase Storage; il indique que l'accès à Firebase Storage peut demander une carte bancaire selon le contexte de facturation. Vérifier les conditions et le compte au moment de l'intégration. | Choix confirmé |
| Ne pas retenir Supabase pour ce projet à ce stade | Le client veut éviter le risque de mise en pause d'un projet sur une offre gratuite après une période d'inactivité (il cite une semaine). Les règles dépendent de l'offre en vigueur et doivent être revérifiées si ce choix est réexaminé. | Choix actuel |
| Pas de compte pour les utilisateurs publics | Écoute immédiate et parcours simple. | Confirmée |
| Un seul compte admin | Le ministère gère ses contenus; pas de système d'inscription public. | Confirmée |
| Téléchargement local des audios | Permettre l'écoute hors connexion. | Confirmée |
| GitHub Actions pour fabriquer l'APK | Automatiser les builds à chaque changement sur main et rendre l'APK disponible en artifact. | Confirmée |
| Le site internet vient après l'application | Priorité à la réalisation et validation de l'application mobile avant le site. | Confirmée comme ordre de priorité |
| Avancer étape par étape et conserver la mémoire dans GitHub | Le client travaille depuis son téléphone et veut qu'une autre IA puisse reprendre sans recommencer. | Confirmée |

## Sécurité et choix techniques associés

- Ne jamais mettre une clé secrète Cloudinary dans l'application Android.
- L'envoi vers Cloudinary devra passer par un mécanisme signé ou un service serveur contrôlé.
- Les règles Firestore devront réserver les écritures à l'administrateur autorisé.
- Les prix, quotas et limites des offres gratuites ne sont pas garantis à vie : revérifier les conditions officielles au moment de configurer les services.

## Décisions reportées

- Notifications : l'intégration technique est à étudier; le client les mentionne dans la liste technique, mais le type, les événements et le calendrier ne sont pas encore définis.
- Site internet : pas dans le périmètre actuel.
- Publication Play Store : à décider après validation de l'application.
- Lecture audio en arrière-plan/écran verrouillé : à confirmer et tester.

## Journal des décisions

### 19 décembre 2026
- Choix de Flutter, Firestore, Authentication admin uniquement, Cloudinary et GitHub Actions consignés.
- Le prototype doit rester sans Firebase à l'étape 1.
- Priorité au mobile avant le site internet.
