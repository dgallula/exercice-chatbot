# Code Review — exercice-chatbot

## Résumé général
Ce projet est un prototype de chatbot full-stack (Node.js/Express + Socket.IO + OpenAI + React/Vite). Il est bien structuré pour la démo, mais plusieurs points sont à améliorer pour la lisibilité, la performance et la maintenabilité.

## Lisibilité & Structure
- Les imports étaient parfois dupliqués ou mal ordonnés (corrigé).
- `server.js` fait trop de choses : séparer en modules (app, routes, services) serait préférable.
- Mélange de français/anglais dans les commentaires et docs : choisir une langue pour la cohérence.
- Les prompts système sont volumineux : à déplacer dans un fichier dédié.

## Maintenabilité
- Bonne séparation pour la feature User Profile (model/service/controller/validation).
- La validation est manuelle : utiliser une librairie comme `joi` ou `zod` pour plus de robustesse.
- Les logs sont centralisés via `utils/logger.js` : passer à un logger structuré (Winston/pino) pour la prod.
- Pas de tests automatisés : à ajouter pour les services et les routes.

## Performance
- L’historique de conversation n’est pas limité : risque de lenteur/coût élevé avec OpenAI. Limiter à N messages.
- Les données (profils, historique) sont en mémoire : OK pour la démo, mais non scalable.
- Vérifier la gestion des tokens OpenAI (null checks).

## Sécurité
- CORS pour Socket.IO corrigé, mais à rendre configurable pour la prod.
- La clé OpenAI doit rester secrète et ne jamais être loguée.
- Ajouter du rate-limiting et de la validation/sanitation sur les inputs.

## Qualité du code
- Les bugs principaux étaient liés à l’ordre des imports et à l’ajout des routes avant l’initialisation d’Express.
- Les erreurs CORS et les imports en double ont été corrigés.
- Les null checks sur les tokens OpenAI sont à ajouter.

## Recommandations
- Découper le backend en modules (app.js, index.js, prompts.js).
- Limiter l’historique envoyé à OpenAI.
- Utiliser une librairie de validation de schéma.
- Ajouter des tests unitaires et d’intégration.
- Mettre en place ESLint/Prettier et une CI.
- Améliorer la gestion des logs et des erreurs.

---
Ce fichier résume la revue de code du projet au 18/11/2025. Pour plus de détails, voir les fichiers `exception-handling.md` et `output.md`.