@echo off
REM MediCare HMS - Script de Démarrage Automatique pour Windows

echo ==========================================
echo   MediCare HMS - Installation & Demarrage
echo ==========================================

REM Verifier si Node.js est installe
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js n'est pas installe.
    echo Veuillez installer Node.js depuis https://nodejs.org/
    echo Ensuite, reexecutez ce script.
    pause
    exit /b 1
)

echo ✅ Node.js detecte

REM Verifier si npm est installe
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm n'est pas installe.
    pause
    exit /b 1
)

echo ✅ npm detecte

REM Installer les dependances si necessaire
if not exist "node_modules" (
    echo 📦 Installation des dependances...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Echec de l'installation des dependances.
        pause
        exit /b 1
    )
    echo ✅ Dependances installees avec succes
) else (
    echo ✅ Dependances deja installees
)

REM Generer Prisma client
echo 🔧 Configuration de la base de donnees...
npx prisma generate
if %errorlevel% neq 0 (
    echo ❌ Echec de la generation du client Prisma.
    pause
    exit /b 1
)

REM Pousser le schema de la base de donnees
npm run db:push
if %errorlevel% neq 0 (
    echo ❌ Echec de la configuration de la base de donnees.
    pause
    exit /b 1
)

echo ✅ Base de donnees configuree avec succes

REM Demarrer l'application
echo 🚀 Demarrage de MediCare HMS...
echo L'application sera accessible a http://localhost:3000
echo Appuyez sur Ctrl+C pour arreter le serveur
echo.

REM Demarrer en mode developpement
npm run dev

pause