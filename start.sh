#!/bin/bash

# MediCare HMS - Script de Démarrage Automatique
# Ce script installe et démarre l'application automatiquement

echo "=========================================="
echo "  MediCare HMS - Installation & Démarrage"
echo "=========================================="

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé."
    echo "Veuillez installer Node.js depuis https://nodejs.org/"
    echo "Ensuite, réexécutez ce script."
    exit 1
fi

# Vérifier la version de Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 ou supérieure est requise."
    echo "Version actuelle: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) détecté"

# Vérifier si npm est installé
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé."
    exit 1
fi

echo "✅ npm $(npm -v) détecté"

# Installer les dépendances si nécessaire
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Échec de l'installation des dépendances."
        exit 1
    fi
    echo "✅ Dépendances installées avec succès"
else
    echo "✅ Dépendances déjà installées"
fi

# Générer Prisma client
echo "🔧 Configuration de la base de données..."
npx prisma generate
if [ $? -ne 0 ]; then
    echo "❌ Échec de la génération du client Prisma."
    exit 1
fi

# Pousser le schéma de la base de données
npm run db:push
if [ $? -ne 0 ]; then
    echo "❌ Échec de la configuration de la base de données."
    exit 1
fi

echo "✅ Base de données configurée avec succès"

# Démarrer l'application
echo "🚀 Démarrage de MediCare HMS..."
echo "L'application sera accessible à http://localhost:3000"
echo "Appuyez sur Ctrl+C pour arrêter le serveur"
echo ""

# Démarrer en mode développement
npm run dev