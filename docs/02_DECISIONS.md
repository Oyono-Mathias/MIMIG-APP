# 02 — DÉCISIONS ET RAISONS

Ce fichier conserve les décisions et leurs changements. Ne pas effacer les anciennes décisions : ajouter une entrée datée et expliquer le changement.

## Décisions actuelles

| Décision | Raison | Statut |
|---|---|---|
| Site internet MIMIG en priorité | Le client a demandé le site et la page professionnelle existe déjà; les audios ne sont pas confirmés. | Confirmée le 19 décembre 2026 |
| Site en HTML, CSS et JavaScript simple | Chargement rapide avec connexion faible, lecture confortable des textes, partage social simple. | Confirmée |
| Site mobile d'abord | Le public doit pouvoir consulter facilement depuis un téléphone. | Confirmée |
| Application Flutter conservée en pause | Ne pas perdre le travail déjà commencé; la terminer après le site si les audios sont confirmés. | Confirmée |
| GitHub Pages comme hébergement visé | Publication statique gratuite souhaitée par le client. | Choix confirmé, éligibilité et activation à régler |
| Aucun Firebase ni Cloudinary sur le site | Le site de départ est statique et n'a pas besoin de ces services. | Confirmée |
| Palette noir, blanc et doré | Respecter l'identité MIMIG. | Confirmée |
| Une seule mémoire officielle : docs/00 à docs/07 | Éviter des résumés contradictoires et les doublons. | Confirmée |

## Décision remplacée : ordre de priorité

### Ancienne décision — 19 décembre 2026
Le site internet venait après l'application Android.

### Nouvelle décision — 19 décembre 2026
Le site internet vient en premier. L'application Flutter déjà commencée reste en pause dans le dépôt et ne sera pas supprimée. La reprise de l'application et des audios interviendra après le site, surtout si le client confirme les audios.

Raison : le client a précisé que sa page Facebook professionnelle est déjà créée et qu'il a demandé un site internet et une page professionnelle, mais n'a pas confirmé les audios.

## Hébergement GitHub Pages — condition à respecter

Le dépôt Oyono-Mathias/MIMIG-APP est actuellement privé. Selon la documentation GitHub, GitHub Pages est disponible avec GitHub Free pour les dépôts publics; un dépôt privé nécessite un plan compatible comme GitHub Pro. Rendre le dépôt public exposerait tout son contenu, y compris le code Flutter et les documents. **Ne jamais changer la visibilité du dépôt sans autorisation explicite du client.**

La publication attend donc soit la confirmation d'un plan GitHub compatible avec Pages depuis un dépôt privé, soit l'autorisation explicite de rendre le dépôt public. Le workflow de publication est préparé mais volontairement manuel.

Référence officielle : https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Décisions reportées

- Logo officiel : intégrer le fichier quand le client le transmet.
- Page Facebook : remplacer le bouton provisoire par le lien exact.
- Photos : ajouter uniquement des images officielles fournies ou validées.
- Guides : remplacer les deux textes EXEMPLE par les textes validés du ministère.
- Audios : aucune mise en ligne audio avant confirmation explicite.
- Application Android : reprise après le site et confirmation du périmètre audio.
