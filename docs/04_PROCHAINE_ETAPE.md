# 04 — PROCHAINE ÉTAPE UNIQUE

## Vérifier la publication GitHub Pages et l'ouverture du site

Le dépôt unique Oyono-Mathias/MIMIG-APP est public par décision du client pour tester gratuitement GitHub Pages. Le client sait que le site gratuit sera coupé si le dépôt redevient privé. Aucun nouveau dépôt ne doit être créé.

Le workflow .github/workflows/publish-site.yml a été modifié pour lancer automatiquement le déploiement lors des changements du site. Le run n°1 (ID 50488241967) était en état queued au dernier contrôle. L'URL attendue est https://oyono-mathias.github.io/MIMIG-APP/ mais elle n'est pas encore vérifiée.

**Action unique :** attendre la fin du run, contrôler qu'il est réussi, puis ouvrir l'URL publique et vérifier les pages sur téléphone. Ne pas commencer d'autres modifications avant cette vérification.

L'application Flutter reste en pause et son code ne doit pas être modifié.

Avant livraison client, décider si le dépôt reste public, si le site est déplacé vers un autre hébergement, ou si un nom de site propre au client est utilisé. Ne jamais ajouter de secrets au dépôt public.