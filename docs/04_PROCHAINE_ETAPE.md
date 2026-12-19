# 04 — PROCHAINE ÉTAPE UNIQUE

Le module Guides est validé sur Android et ne doit pas être modifié. Le formulaire Annonces a été testé en brouillon sur Android avec succès. Un correctif vient d'être publié pour la lecture publique : Firestore demande uniquement status == 'published', puis le navigateur filtre les dates. La section Annonces est masquée si aucune annonce n'est actuellement active.

Prochain test unique : sur Android, actualise la page d'accueil publique et vérifie qu'aucune erreur n'est affichée et que la section Annonces reste masquée puisque le seul contenu créé est un brouillon. Ensuite, dans l'espace admin, publie une annonce avec une période qui inclut aujourd'hui; vérifie qu'elle apparaît sur l'accueil. Les règles Firestore ne doivent pas être modifiées. Ne touche pas aux guides. Photos reportées.
