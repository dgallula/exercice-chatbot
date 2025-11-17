# Exception Handling — Résumé du projet

Ce document synthétise tous les endroits et pratiques de gestion d’erreurs/exceptions dans le projet chatbot (Node.js/React).

## Backend (server.js)
- **Endpoints REST & Socket.io**
  - Utilisation de `try/catch` dans les handlers `/chat` (POST) et `socket.on('message')` pour capturer les erreurs d’appel OpenAI et de parsing JSON.
  - Fallback si la réponse du modèle n’est pas du JSON :
    ```js
    try {
      parsedResponse = JSON.parse(aiResponse);
    } catch (parseError) {
      parsedResponse = { response: aiResponse, context: "General conversation" };
    }
    ```
  - Réponses HTTP 400/500 pour les erreurs de validation ou internes :
    ```js
    if (!message) return res.status(400).json({ error: "Message is required" });
    if (!process.env.OPENAI_API_KEY) return res.status(500).json({ error: "OpenAI API key is not configured" });
    ```
  - Emission d’événements d’erreur côté socket :
    ```js
    socket.emit("error", { error: "Message is required" });
    socket.emit("error", { error: "OpenAI API key is not configured" });
    socket.emit("error", { error: "An error occurred...", details: error.message });
    ```
- **Logging centralisé**
  - Utilisation de `utils/logger.js` pour tous les logs d’erreur/warning/info.
  - Middleware Express d’erreur ajouté en fin de chaîne :
    ```js
    app.use((err, req, res, next) => {
      logger.error('Unhandled error caught by middleware:', err);
      res.status(500).json({ error: 'Internal server error', details: err.message });
    });
    ```

## Frontend React (src/components/Chat.jsx)
- **Gestion des erreurs socket côté client**
  - Écoute de l’événement `'error'` et affichage dans l’UI :
    ```js
    socketRef.current.on('error', (error) => {
      setIsTyping(false)
      setMessages(prev => [...prev, { type: 'error', text: error.error || 'An error occurred' }])
    })
    ```
- **ErrorBoundary**
  - Ajout de `src/components/ErrorBoundary.jsx` pour capturer les erreurs runtime React et afficher un fallback UI.

## Frontend Vanilla (public/index.html)
- **Gestion des erreurs socket côté client**
  - Écoute de `'error'` et affichage :
    ```js
    socket.on('error', (error) => {
      isTyping = false;
      removeTypingIndicator();
      addMessage('error', error.error || 'An error occurred');
    });
    ```

## Tests & exemples
- **test-server.js**
  - Utilisation de `try/catch` pour capturer les erreurs de requête HTTP et loguer :
    ```js
    try {
      ...
    } catch (error) {
      console.error('❌ Error:', error.message);
    }
    ```
- **test.html**
  - Utilisation de `try/catch` autour du fetch et fallback UI en cas d’erreur réseau :
    ```js
    try {
      ...
    } catch (error) {
      responseDiv.className = 'response error';
      responseDiv.innerHTML = `<strong>Connection error:</strong> ${error.message}`;
    }
    ```

## Remarques
- Pas de `throw` global ni de ErrorBoundary React custom dans le code original (ajouté).
- Pas de persistance d’historique en cas d’erreur serveur (stockage en mémoire).
- Pour production, envisager un logger plus robuste (Winston, Sentry) et une gestion d’erreur plus fine côté client.

---
Ce fichier est à jour avec les pratiques et extraits du projet au 18/11/2025.
