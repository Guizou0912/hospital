# 🏥 MediCare HMS - Téléchargement

## 📥 Comment télécharger l'application ?

### Option 1: Téléchargement Direct (Recommandé)

**Fichier disponible**: `medicare-hms-complete.tar.gz` (191 KB)

Ce fichier contient:
- ✅ Code source complet de l'application
- ✅ Scripts d'installation automatique
- ✅ Documentation complète
- ✅ Configuration prête à l'emploi

### Étapes pour télécharger et installer:

1. **Téléchargez le fichier** `medicare-hms-complete.tar.gz`
2. **Extrayez l'archive**:
   ```bash
   # Linux/macOS
   tar -xzf medicare-hms-complete.tar.gz
   cd medicare-hms
   
   # Windows (avec 7-Zip ou WinRAR)
   # Extraire l'archive avec votre logiciel de décompression
   ```

3. **Lancez l'installation automatique**:
   ```bash
   # Linux/macOS
   ./start.sh
   
   # Windows
   start.bat
   ```

4. **Accédez à l'application**:
   Ouvrez votre navigateur à l'adresse: `http://localhost:3000`

---

### Option 2: Installation Manuelle

Si vous préférez une installation manuelle:

1. **Téléchargez le fichier** `medicare-hms-complete.tar.gz`
2. **Extrayez l'archive**
3. **Ouvrez un terminal** dans le dossier extrait
4. **Exécutez les commandes suivantes**:
   ```bash
   npm install
   npx prisma generate
   npm run db:push
   npm run dev
   ```

---

## 🚀 Après l'installation

### Première utilisation:

1. **Créez un compte administrateur**:
   - Allez sur `http://localhost:3000/register`
   - Remplissez le formulaire
   - Choisissez le rôle "ADMIN"

2. **Configurez votre établissement**:
   - Connectez-vous en tant qu'administrateur
   - Ajoutez des départements
   - Créez des comptes pour le personnel médical

3. **Commencez à utiliser l'application**!

---

## 📋 Configuration Requise

### Système:
- **Windows**: 10 ou supérieur
- **macOS**: 10.14 ou supérieur  
- **Linux**: Ubuntu 18.04+ ou équivalent

### Logiciels:
- **Node.js**: Version 18.0 ou supérieure
- **Navigateur**: Chrome, Firefox, Safari, ou Edge (versions récentes)
- **Mémoire RAM**: 4 GB minimum (8 GB recommandés)
- **Espace disque**: 1 GB d'espace libre

---

## 🔧 Si vous rencontrez des problèmes

### Problèmes courants:

**"Node.js n'est pas installé"**
- Téléchargez Node.js depuis [https://nodejs.org/](https://nodejs.org/)
- Choisissez la version LTS (Long Term Support)

**"Port 3000 déjà utilisé"**
- Le script essaiera automatiquement le port 3001
- Ou fermez les autres applications utilisant le port 3000

**"Permission refusée"** (Linux/macOS)
- Exécutez: `chmod +x start.sh`
- Puis relancez: `./start.sh`

### Support:
- 📧 Email: support@medicare-hms.com
- 📚 Documentation: Voir le fichier `INSTALL.md`
- 🐛 Issues: Reportez les problèmes sur notre GitHub

---

## 🎉 C'est prêt !

Votre système de gestion hospitalière est maintenant prêt à être téléchargé et installé. 

**Taille du téléchargement**: 191 KB  
**Temps d'installation estimé**: 2-5 minutes  
**Compatibilité**: Windows, macOS, Linux

N'hésitez pas à nous contacter si vous avez besoin d'aide !

---

*MediCare HMS - La solution complète pour la gestion de votre établissement de santé*