# Guide de Test du Chatbot

## ✅ Méthode 1 : Page HTML Interactive (RECOMMANDÉ)

1. **Ouvrez `test.html` dans votre navigateur** (double-clic sur le fichier)
2. Tapez un message dans le champ
3. Cliquez sur "Envoyer"

C'est la méthode la plus simple !

---

## ✅ Méthode 2 : PowerShell

Ouvrez PowerShell et exécutez :

```powershell
Invoke-RestMethod -Uri http://localhost:3000/chat -Method POST -ContentType "application/json" -Body '{"message":"Bonjour, comment ça va?"}'
```

---

## ✅ Méthode 3 : Navigateur Web

### Vérifier que le serveur fonctionne :
- Ouvrez : http://localhost:3000
- Vous devriez voir les informations de l'API

### Voir les instructions pour /chat :
- Ouvrez : http://localhost:3000/chat
- Vous verrez comment utiliser l'endpoint

### Tester avec le chatbot :
**Vous ne pouvez PAS tester directement dans le navigateur** car `/chat` nécessite une requête POST.

Utilisez plutôt `test.html` ou PowerShell.

---

## ⚠️ Important

- **GET** `/chat` → Affiche les instructions (maintenant ça fonctionne !)
- **POST** `/chat` → Envoie un message au chatbot (nécessite un outil comme test.html ou PowerShell)

---

## 🔧 Si ça ne fonctionne toujours pas

1. **Vérifiez que le serveur tourne :**
   ```powershell
   npm start
   ```

2. **Vérifiez que la clé API est configurée :**
   - Ouvrez le fichier `.env`
   - Assurez-vous qu'il contient : `OPENAI_API_KEY=votre_cle_ici`

3. **Testez le endpoint health :**
   - Ouvrez : http://localhost:3000/health
   - Devrait afficher : `{"status":"ok","timestamp":"..."}`

