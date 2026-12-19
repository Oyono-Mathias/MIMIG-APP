# 01 — MÉMOIRE DU PROJET MIMIG

## Identité officielle

- Nom complet : Mission Internationale des Modèles d'Impact des Générations.
- Devise : Construire, Impacter, Transformer les Générations.
- Pays et ville : République centrafricaine, Bangui.
- Couleurs : noir, blanc et doré.
- Dépôt : https://github.com/Oyono-Mathias/MIMIG-APP
- Branche principale : main.
- Visibilité : dépôt public, décision prise et appliquée par le client le 19 décembre 2026 pour tester gratuitement GitHub Pages.
- Le client sait que le site gratuit sera coupé si le dépôt redevient privé.
- Avant livraison au client, décider entre garder le dépôt public, déplacer le site vers un autre hébergement, ou utiliser un nom de site propre au client.
- Sécurité : ne jamais ajouter de mot de passe, clé privée, jeton ou autre secret dans ce dépôt public.

## Situation et ordre de priorité

Le client confirme que la page Facebook professionnelle du ministère est déjà créée. Il a demandé un site internet et une page professionnelle. Il n'a pas confirmé les audios.

**Ordre confirmé :**
1. Réaliser et publier le site internet MIMIG.
2. Garder le projet Android Flutter existant en pause dans le même dépôt, sans l'effacer.
3. Reprendre et terminer l'application mobile après le site, en particulier si le client confirme le besoin de diffuser des audios.

Ne pas inventer de contenus audio officiels ni engager le chantier audio sans confirmation.

## Site internet — périmètre demandé

Le site doit être léger, rapide sur téléphone et utilisable avec une connexion faible. Il est réalisé en HTML, CSS et JavaScript simple, et non en Flutter Web. Aucun Firebase ni Cloudinary pour cette première version.

Pages demandées :
1. Accueil : identité, devise, Bangui, bouton WhatsApp et bouton Voir les activités.
2. Présentation : présentation du ministère.
3. Activités : Enseignement de la Parole de Dieu, Louange et Adoration, Jeûne et Prière, Communion.
4. Guides de méditation : liste et lecture des textes; deux guides EXEMPLE en attendant les vrais textes.
5. Horaires et lieu : jeudi 16h00–18h00, vendredi 12h00–13h00, Bangui, République centrafricaine.
6. Contacts : appels vers +236 75 86 67 06, +236 72 55 04 51, +236 74 39 02 09; WhatsApp vers +236 75 86 67 06 et +236 74 39 02 09; e-mail mimigmission@gmail.com.
7. Dons : Orange Money +236 72 55 04 51 et +236 74 39 02 09; Pata Biani +236 75 86 67 06; bouton Copier pour chaque numéro.
8. Bouton vers la page Facebook professionnelle; URL officielle à ajouter après réception du lien exact.

## Informations manquantes

- Fichier du vrai logo MIMIG (aucun logo officiel exploitable n'a été reçu dans le dépôt).
- Lien exact de la page Facebook professionnelle.
- Photos officielles du ministère.
- Textes officiels des guides de méditation.
- Adresse précise du lieu à Bangui.
- Présentation institutionnelle détaillée, responsables et historique, à confirmer avant publication définitive.

## Application Android — en pause

L'application Flutter déjà commencée reste conservée dans lib/, pubspec.yaml et test/. Ne pas modifier ni supprimer son code pendant le chantier du site.

La vision initiale de l'application reste archivée : auditeurs sans compte, compte administrateur unique, Firebase Firestore/Auth pour les données et Cloudinary pour les médias, téléchargement hors ligne. Ces services ne sont pas branchés. La confirmation du besoin audio et la reprise du mobile seront décidées après le site.
