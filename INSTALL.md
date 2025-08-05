# MediCare HMS - Guide d'Installation

## Présentation

MediCare HMS est un système de gestion hospitalière complet basé sur Next.js, conçu pour les établissements de santé de toutes tailles.

## Méthodes d'Installation

### Méthode 1: Installation Locale (Recommandée)

#### Prérequis
- Node.js 18.x ou supérieur
- npm ou yarn
- Un navigateur web moderne

#### Étapes d'installation

1. **Télécharger l'application**
   ```bash
   # Cloner le dépôt
   git clone <URL_DU_DEPOT>
   cd medicare-hms
   
   # OU télécharger le fichier ZIP et l'extraire
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer la base de données**
   ```bash
   # Générer le client Prisma
   npx prisma generate
   
   # Pousser le schéma de la base de données
   npm run db:push
   ```

4. **Démarrer l'application**
   ```bash
   # Mode développement
   npm run dev
   
   # OU mode production
   npm run build
   npm start
   ```

5. **Accéder à l'application**
   Ouvrez votre navigateur et accédez à `http://localhost:3000`

### Méthode 2: Version Portable (ZIP)

Une version pré-compilée est disponible au téléchargement :

1. **Télécharger le package**
   - [Version Windows](medicare-hms-windows.zip) *(à générer)*
   - [Version macOS](medicare-hms-macos.zip) *(à générer)*
   - [Version Linux](medicare-hms-linux.zip) *(à générer)*

2. **Extraire l'archive**
   ```bash
   # Pour Linux/macOS
   unzip medicare-hms-*.zip
   cd medicare-hms
   
   # Pour Windows
   # Extraire avec l'explorateur de fichiers
   ```

3. **Démarrer l'application**
   ```bash
   # Linux/macOS
   ./start.sh
   
   # Windows
   start.bat
   ```

### Méthode 3: Installation Docker (Avancé)

1. **Télécharger Docker Desktop**
   - [Docker Desktop pour Windows/Mac](https://www.docker.com/products/docker-desktop/)
   - [Docker pour Linux](https://docs.docker.com/engine/install/)

2. **Cloner et démarrer avec Docker**
   ```bash
   git clone <URL_DU_DEPOT>
   cd medicare-hms
   docker-compose up -d
   ```

3. **Accéder à l'application**
   Ouvrez `http://localhost:3000` dans votre navigateur

## Configuration Initiale

### Premier démarrage

1. **Créer un compte administrateur**
   - Allez sur `http://localhost:3000/register`
   - Remplissez le formulaire avec vos informations
   - Sélectionnez le rôle "ADMIN"

2. **Configurer les départements**
   - Connectez-vous en tant qu'administrateur
   - Accédez au tableau de bord administrateur
   - Ajoutez les départements nécessaires

3. **Ajouter le personnel médical**
   - Créez des comptes pour les médecins et le personnel
   - Assignez-les aux départements appropriés

### Configuration de la base de données

L'application utilise SQLite par défaut, ce qui ne nécessite aucune configuration supplémentaire. Pour une base de données plus robuste :

1. **Modifier le schéma Prisma**
   ```bash
   nano prisma/schema.prisma
   ```

2. **Changer le fournisseur de base de données**
   ```prisma
   datasource db {
     provider = "postgresql"  // ou "mysql", "sqlserver"
     url      = env("DATABASE_URL")
   }
   ```

3. **Mettre à jour et migrer**
   ```bash
   npx prisma migrate dev
   ```

## Fonctionnalités Disponibles

### 🏥 Gestion Hospitalière
- **Dossiers Médicaux Électroniques** (EMR)
- **Planification Intelligentes** des rendez-vous
- **Système de Facturation** et paiements
- **Gestion des Patients** complète

### 👥 Portails Utilisateurs
- **Portail Patient**: Accès aux dossiers, rendez-vous, factures
- **Portail Médecin**: Gestion des patients, ordonnances, calendrier
- **Portail Administrateur**: Configuration système, rapports, gestion du personnel

### 🔒 Sécurité et Conformité
- **Conformité GDPR** et HIPAA
- **Chiffrement de bout en bout**
- **Contrôle d'accès** basé sur les rôles
- **Audits de sécurité** réguliers

## Dépannage

### Problèmes Courants

**L'application ne démarre pas**
```bash
# Vérifier les dépendances
npm install

# Nettoyer et reconstruire
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

**Problèmes de base de données**
```bash
# Réinitialiser la base de données
npm run db:reset

# Régénérer le client Prisma
npx prisma generate
```

**Port déjà utilisé**
```bash
# Changer le port (par défaut: 3000)
PORT=3001 npm run dev
```

### Support Technique

- **Documentation**: [docs/](docs/)
- **Issues**: [GitHub Issues](URL_DU_DEPOT/issues)
- **Email Support**: support@medicare-hms.com
- **Chat Support**: Disponible dans l'application

## Mises à Jour

### Mise à jour automatique
```bash
# Pull des dernières modifications
git pull origin main

# Mise à jour des dépendances
npm install

# Mise à jour de la base de données
npx prisma migrate dev

# Redémarrer l'application
npm run build && npm start
```

### Notifications de mises à jour
L'application vous notifiera automatiquement lorsqu'une nouvelle version est disponible.

## Configuration Avancée

### Variables d'Environnement
Créez un fichier `.env.local` :
```env
# Base de données
DATABASE_URL="file:./dev.db"

# JWT Secret
NEXTAUTH_SECRET="votre-secret-securise"
NEXTAUTH_URL="http://localhost:3000"

# Email (optionnel)
EMAIL_SERVER_HOST="smtp.votreserveur.com"
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER="votre-email@exemple.com"
EMAIL_SERVER_PASSWORD="votre-mot-de-passe"
EMAIL_FROM="noreply@medicare-hms.com"
```

### Personnalisation
- **Thème**: Modifier `src/app/globals.css`
- **Logo**: Remplacer `public/logo.png`
- **Couleurs**: Configurer dans `tailwind.config.js`

---

## Licence

MediCare HMS est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## Contact

- **Site Web**: https://medicare-hms.com
- **Support**: support@medicare-hms.com
- **Documentation**: https://docs.medicare-hms.com

---

*Merci d'avoir choisi MediCare HMS pour votre système de gestion hospitalière !*