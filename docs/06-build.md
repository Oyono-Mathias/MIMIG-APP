# Build Android
Le workflow Android APK s'exécute à chaque push sur main et manuellement. Il génère les fichiers Android, installe Flutter/Java, exécute pub get/analyze/build apk et publie l'artifact mimig-android-apk pendant 30 jours. Après succès : dépôt GitHub > Actions > dernière exécution verte > Artifacts > mimig-android-apk.
