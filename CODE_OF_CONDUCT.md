# Code de Produit (Code of Product)

## 1. Objectif & Vision
Ce document définit les standards, les valeurs et les principes directeurs qui encadrent la manière dont nous concevons, développons, livrons et maintenons notre application. Chaque fonctionnalité, correction de bug et décision doit être alignée avec ce code afin de garantir une expérience cohérente, fiable et utile à nos utilisateurs.


## 2. Principes Fondamentaux

### Conception Centrée sur l'Utilisateur
- **Résoudre de vrais problèmes :** Développer des fonctionnalités basées sur des besoins utilisateurs validés, et non sur des suppositions.
- **La clarté avant la complexité :** Les interfaces et les parcours doivent être intuitifs, accessibles et faciles à parcourir.
- **Respecter la vie privée et le temps des utilisateurs :** Nous ne voulons pas collecter des données de nos utilisateurs pour l'analyse ou la publicité, nous somme un service totalement privé.

### Excellence Technique
- **Qualité & Fiabilité :** Écrire du code propre, maintenable et le mieux testé. La stabilité n'est pas la livraison précipitée de fonctionnalités.
- **La performance compte :** Optimiser pour la rapidité (Rust), une faible latence et une utilisation efficace des ressources.
- **Sécurité par défaut :** Appliquer les bonnes pratiques de sécurité à chaque couche de la stack technique, l'application n'utilise pas par défaut des bases de données et/ou d'autres ressource à distance.

### Amélioration Itérative
- **Livrer petit, apprendre vite :** Privilégier des mises en production incrémentales permettant des retours rapides et des ajustements.
- **Mesurer ce qui compte :** Suivre des indicateurs pertinents pour évaluer l'impact et guider les futures itérations.


## 3. Cycle de Vie du Développement Produit

1. **Découverte & Spécification :** Définir clairement le problème, les objectifs, les non-objectifs et les indicateurs de succès avant d'écrire du code.
2. **Design & Revue :** Valider les parcours UX/UI et l'architecture technique avec les parties prenantes concernées.
3. **Implémentation :** Respecter les standards de code du dépôt,  et garder les pull requests ciblées, vous pouvez ajouter des tests automatisées.
4. **Assurance Qualité (QA) :** Vérifier le bon fonctionnement sur les environnements cibles et tester les cas limites.
5. **Déploiement & Monitoring :** Déployer en toute sécurité (en utilisant des feature flags ou des déploiements progressifs si nécessaire) et surveiller attentivement les logs et les métriques.
6. **Retours & Itération :** Recueillir les retours utilisateurs, documenter les leçons apprises et planifier les améliorations suivantes.


## 4. Communication & Collaboration
- **Transparence :** Partager ouvertement l'avancement, les blocages et les décisions dans les canaux dédiés ou la documentation.
- **Retours constructifs :** Critiquer les idées et les implémentations, jamais les personnes participas au développement de l'application.
- **Documentation :** Maintenir les README, changelogs, documentations et guides internes à jour au fil de l'évolution du produit.


## 5. Accessibilité & Inclusivité
- S'efforcer de respecter les standards d'accessibilité modernes (ex. : WCAG) afin que le produit soit utilisable par tous.
- Utiliser un langage clair, inclusif et sans mots compliqués dans le produit et sa documentation.


## 6. Maintenance & Dépréciation
- **Tri des bugs :** Traiter en priorité immédiate les problèmes critiques et liés à la sécurité.
- **Changements majeurs (Breaking changes) :** Communiquer les dépréciations bien à l'avance et fournir des guides de migration clairs aux utilisateurs.


## 7. Mise à Jour de ce Document
Ce Code de Produit est un document évolutif. Toute proposition de modification doit être soumise via une pull request et validée par les responsables produit et technique.