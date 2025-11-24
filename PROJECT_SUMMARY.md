# Résumé du projet — Chatbot

## But
Ce dépôt contient un prototype full-stack d'un chatbot : un backend Node.js/Express qui appelle l'API OpenAI et deux clients (une page statique dans `public/` et une application React + Vite dans `src/`). Le service expose un endpoint REST `/chat` et une interface temps réel via `socket.io`.

## Architecture (vue d'ensemble)
- Backend : `server.js` — Express + Socket.IO. Gère les requêtes REST et les connexions WebSocket, compose les messages pour OpenAI et conserve l'historique de conversation en mémoire (`conversationHistory` Map).
- Frontend (option 1) : `public/index.html` — UI vanilla JS qui se connecte via Socket.IO et affiche les tokens, indicateurs de frappe et gestion d'historique.
- Frontend (option 2) : `src/` (React + Vite) — composant principal `src/components/Chat.jsx` qui implémente la même logique côté client.

## Principaux fichiers
- `server.js` — logique OpenAI, `SYSTEM_PROMPT` (impose un format JSON strict), routes Express (`/chat`, `/health`) et gestion des événements Socket.IO (`message`, `typing`, `clear_history`).
- `package.json` — dépendances et scripts (`start`, `dev`, `client`, `client:dev`).
- `vite.config.js` — config Vite (proxy `/socket.io` → `http://localhost:3000`).
- `public/index.html` — page web statique servie par le backend.
- `src/components/Chat.jsx` — version React du client (affiche tokens, contexte, erreurs).
- `.env` / `.env.example` — variables d'environnement (nécessite `OPENAI_API_KEY`).

## Conventions et comportements spécifiques
- Le `SYSTEM_PROMPT` demande au modèle de répondre UNIQUEMENT par un objet JSON exact : `{ "response": "...", "context": "..." }`. Le code utilise `response_format: { type: "json_object" }` et prévoit un fallback si le texte n'est pas du JSON valide.
- L'historique de conversation est stocké en mémoire, indexé par `socket.id`. C'est simple et adapté au prototype — pas de persistance.
- Les réponses incluent des informations sur l'usage des tokens (lecture depuis `completion.usage`) et les clients agrègent un total.
- Le projet utilise des modules ES ( `"type": "module"` ), donc Node 18+ est recommandé.

## Dépendances externes importantes
- `openai` — client officiel OpenAI (utilisé pour `chat.completions.create`).
- `socket.io` / `socket.io-client` — communication temps réel.
- `express` — serveur HTTP.
- `vite`, `react`, `react-dom` — pour le client moderne.

## Commandes de développement et exécution
1. Installer les dépendances :
```powershell
npm install
```
2. Démarrer uniquement le backend :
```powershell
npm start
```
3. Backend en développement (reload automatique) :
```powershell
npm run dev
```
4. Démarrer le client Vite :
```powershell
npm run client
```
Recommandation locale : ouvrir deux terminaux — `npm run dev` (backend) et `npm run client` (frontend Vite). Le site statique est accessible sur `http://localhost:3000` et le client Vite sur `http://localhost:5173`.

## Astuces de debug
- Si l'API OpenAI renvoie du texte non-JSON, vérifier les logs du serveur et le contenu de `SYSTEM_PROMPT` dans `server.js`.
- Si le client React ne se connecte pas en websocket, confirmer que Vite proxy (/socket.io) est actif et que le backend écoute sur `http://localhost:3000`.
- Vérifier la présence de `OPENAI_API_KEY` dans `.env`; le serveur affiche un avertissement au démarrage si la clé est absente.

## Où modifier le comportement du modèle
- Modifier `model` ou `response_format` dans les appels `client.chat.completions.create(...)` situés dans `server.js`.
- Adapter `SYSTEM_PROMPT` si vous souhaitez changer le format de sortie (attention au code qui parse JSON).

---
Si vous voulez, je peux :
- ajouter une version française du `README` ;
- créer un `.env.example` si absent ;
- ou ajouter `.github/copilot-instructions.md` basé sur ce résumé. Dites-moi quelle option vous préférez.
