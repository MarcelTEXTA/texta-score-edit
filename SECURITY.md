# Politique de Sécurité (Security Policy)

## 1. Nature de l'Application
Cette application est développée avec **React** et fonctionne **entièrement en local sur l'appareil de l'utilisateur**. Elle n'utilise aucune API externe, aucun serveur backend, aucun service d'analyse tiers et n'envoie aucune donnée sur Internet.

Toutes les données saisies ou générées par l'utilisateur restent sur son propre appareil (par exemple dans `localStorage`, `sessionStorage`, `IndexedDB` ou en mémoire).


## 2. Périmètre de Sécurité
Bien qu'il n'y ait pas de serveur distant, une application web locale reste concernée par certains risques :
- **Exécution de scripts non fiables (XSS)** si des entrées utilisateur ou des données importées sont affichées ou interprétées sans précaution.
- **Stockage local sur un appareil partagé ou compromis** (données accessibles via les outils développeurs du navigateur ou des extensions malveillantes).
- **Dépendances npm** : vulnérabilités connues dans les paquets utilisés lors du build ou de l'exécution côté client.
- **Intégrité de la distribution** : s'assurer que l'application servie ou téléchargée n'a pas été altérée.


## 3. Versions Supportées
Seule la version la plus récente de l'application bénéficie des correctifs de sécurité.

| Version | Supportée |
| :--- | :--- |
| Dernière version (`main` / dernière release) | Oui |
| Versions antérieures | Non |


## 4. Signaler une Vulnérabilité
Si vous identifiez une faille de sécurité potentielle, merci de ne pas l'ouvrir publiquement dans un ticket (*issue*) avant qu'elle ne soit analysée ou corrigée.

- **Contact :** spprttexta@gmail.com
- **Informations utiles à inclure :**
  - Description claire de la vulnérabilité et de son impact potentiel.
  - Étapes précises pour reproduire le problème.
  - Version de l'application, navigateur et système d'exploitation concernés.

Nous nous efforçons d'accuser réception du signalement rapidement et de communiquer sur l'avancement de la correction.


## 5. Bonnes Pratiques pour les Utilisateurs
- Utiliser l'application sur un appareil et un navigateur à jour.
- Éviter d'installer des extensions de navigateur non vérifiées, car elles peuvent accéder au contenu des pages et au stockage local.
- Exporter ou sauvegarder ses données locales si nécessaire avant de vider le cache ou le stockage du site.