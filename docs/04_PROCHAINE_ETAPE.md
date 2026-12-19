# 04 — PROCHAINE ÉTAPE UNIQUE

## Activer GitHub Pages dans les paramètres du dépôt

Le dépôt unique Oyono-Mathias/MIMIG-APP est public par décision du client pour tester gratuitement GitHub Pages. Le client sait que le site gratuit sera coupé si le dépôt redevient privé. Aucun nouveau dépôt ne doit être créé.

Le workflow de publication est prêt et le dossier publié est site/. Le premier essai a échoué parce que Pages n'était pas activé. Le second essai, même avec enablement: true, a été refusé par GitHub avec « Resource not accessible by integration » : l'intégration GitHub Actions ne peut pas activer elle-même le service Pages dans ce dépôt.

**Action unique du client :** ouvrir le dépôt sur GitHub, aller dans Settings > Pages, puis dans Build and deployment choisir « GitHub Actions » comme Source. Une fois cette option enregistrée, l'IA pourra relancer le workflow et vérifier le site.

URL attendue, pas encore publiée : https://oyono-mathias.github.io/MIMIG-APP/

L'application Flutter reste en pause et son code ne doit pas être modifié. Avant livraison, décider si le dépôt reste public, si le site est déplacé vers un autre hébergement, ou si un nom de site propre au client est utilisé. Ne jamais ajouter de secrets au dépôt public.