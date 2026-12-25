# Guide de Contribution (Contributing)

Merci pour l'intérêt porté à ce projet ! Comme cette application React fonctionne entièrement en local sur l'appareil de l'utilisateur (sans API ni serveur externe), les contributions doivent préserver cette simplicité, la confidentialité des données et la qualité du code.

---

## 1. Démarrer en Local
1. Forker le dépôt et cloner ta copie en local :
```Bash
git clone https://github.com/MarcelTEXTA/texta-score-edit.git
cd texta-score-edit

```
2. Installer les dépendances :
   `npm install`
3. Lancer le serveur de développement :
   `npm run dev`

> En cas de soucis de démo, veuillez mentionnez le probème dans une Issue.

---

## 2. Règles Clés pour ce Projet
- 100 % local et privé : N'ajoute aucun appel réseau, tracking, télémétrie ou dépendance à un service externe sans discussion préalable.
- Sécurité des données et du rendu : Évite l'injection de HTML non sécurisé (dangerouslySetInnerHTML sans assainissement strict) et vérifie comment les données importées ou stockées localement sont traitées.
- Portée limitée : Garde chaque Pull Request centrée sur un seul objectif (une fonctionnalité, un correctif ou une amélioration de documentation).
- Tests et qualité : Vérifie que le build passe (npm run build), que le linter ne signale pas d'erreurs et ajoute ou mets à jour les tests si pertinent.

---

## 3. Proposer une Amélioration ou un Bug
- Signaler un bug : Ouvre une issue en précisant le comportement attendu, le comportement observé, les étapes pour reproduire, ainsi que la version de l'application, le navigateur et le système d'exploitation. (Pour une faille de sécurité, suis plutôt les instructions de SECURITY.md.)
- Proposer une idée : Décris le besoin utilisateur concret et l'approche envisagée avant d'ouvrir une PR importante.

---

## 4. Soumettre une Pull Request
1. Crée une branche dédiée depuis la branche principale (git checkout -b feat/ma-fonctionnalite ou fix/mon-correctif).
2. Effectue tes changements avec des messages de commit clairs.
3. Ouvre une Pull Request en résumant tes modifications et comment les tester.
