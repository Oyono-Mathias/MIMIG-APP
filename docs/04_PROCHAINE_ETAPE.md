# 04 — PROCHAINE ÉTAPE UNIQUE

## Tester l'enregistrement d'un brouillon sur Android

Le propriétaire a confirmé que les règles Firestore sont publiées. Le formulaire Guides est ajouté dans l'espace administrateur : titre, mois/période, résumé, texte complet, boutons Enregistrer comme brouillon et Publier, liste admin avec modification et suppression. La page publique ne charge que les guides dont `status == 'published'`.

**Le déploiement et les deux jobs GitHub Actions sont maintenant verts (run 50520811304). Prochaine action :** ouvrir https://oyono-mathias.github.io/MIMIG-APP/espace-client.html sur Android avec Cloudflare WARP activé, se connecter avec le compte administrateur et enregistrer un guide de test comme brouillon. Vérifier qu'il apparaît dans la liste avec l'état Brouillon, puis ouvrir https://oyono-mathias.github.io/MIMIG-APP/guides.html et vérifier qu'il n'y apparaît pas.

Ne pas encore tester la publication, la modification ou la suppression : nous validerons ces actions après ce premier test. Si Actions échoue, ne pas tester sur le téléphone; corriger d'abord le problème. Annonces et photos restent désactivées.
