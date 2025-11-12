# Guide de Configuration Rapide

## Étape 1: Installer les dépendances

```powershell
npm install
```

## Étape 2: Créer le fichier .env

Créez un fichier `.env` à la racine du projet avec votre clé API OpenAI:

```
OPENAI_API_KEY=votre_cle_api_openai_ici
PORT=3000
```

**Comment obtenir une clé API OpenAI:**
1. Allez sur https://platform.openai.com/api-keys
2. Connectez-vous ou créez un compte
3. Cliquez sur "Create new secret key"
4. Copiez la clé et collez-la dans le fichier `.env`

## Étape 3: Démarrer le serveur

```powershell
npm start
```

Vous devriez voir:
```
🚀 Server running on http://localhost:3000
📡 Chat endpoint: http://localhost:3000/chat
```

## Étape 4: Tester le serveur

Ouvrez un nouveau terminal et testez avec curl ou Postman:

**Avec PowerShell:**
```powershell
Invoke-RestMethod -Uri http://localhost:3000/chat -Method POST -ContentType "application/json" -Body '{"message":"Bonjour"}'
```

**Avec curl (si installé):**
```bash
curl -X POST http://localhost:3000/chat -H "Content-Type: application/json" -d "{\"message\":\"Bonjour\"}"
```

## Problèmes courants

### Erreur: "Cannot find module"
➡️ Exécutez `npm install`

### Erreur: "OpenAI API key is not configured"
➡️ Vérifiez que le fichier `.env` existe et contient `OPENAI_API_KEY=...`

### Erreur: "Port already in use"
➡️ Changez le port dans `.env` ou arrêtez l'autre application qui utilise le port 3000

### Le serveur ne démarre pas
➡️ Vérifiez que Node.js est installé: `node --version` (doit être 18+)

