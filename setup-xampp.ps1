# MedLab Maroc - Configuration XAMPP (PHP 8.2)
# Script d'installation pour environnement local sans Docker

Write-Host "🏥 MedLab Maroc - Configuration XAMPP" -ForegroundColor Cyan
Write-Host "====================================`n" -ForegroundColor Cyan

# Vérifier PHP
Write-Host "Vérification de PHP..." -ForegroundColor Yellow
try {
    $phpVersion = php -v
    Write-Host "✅ PHP trouvé:" -ForegroundColor Green
    Write-Host $phpVersion[0] -ForegroundColor White
} catch {
    Write-Host "❌ PHP n'est pas installé ou n'est pas dans le PATH!" -ForegroundColor Red
    Write-Host "Assurez-vous que XAMPP est installé et que PHP est dans le PATH" -ForegroundColor Yellow
    exit 1
}

# Vérifier Composer
Write-Host "`nVérification de Composer..." -ForegroundColor Yellow
try {
    $composerVersion = composer --version
    Write-Host "✅ Composer trouvé: $composerVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Composer n'est pas installé!" -ForegroundColor Red
    Write-Host "Téléchargez Composer depuis: https://getcomposer.org/download/" -ForegroundColor Yellow
    exit 1
}

# Naviguer vers le backend
Set-Location "$PSScriptRoot\backend"

# Étape 1: Installer les dépendances
Write-Host "`n📦 Étape 1: Installation des dépendances Composer..." -ForegroundColor Yellow
composer install --ignore-platform-req=ext-pcntl --ignore-platform-req=ext-posix

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Échec de l'installation des dépendances" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Dépendances installées" -ForegroundColor Green

# Étape 2: Copier .env
Write-Host "`n⚙️  Étape 2: Configuration de l'environnement..." -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "✅ Fichier .env créé" -ForegroundColor Green
} else {
    Write-Host "⚠️  Le fichier .env existe déjà" -ForegroundColor Yellow
}

# Étape 3: Générer la clé
Write-Host "`n🔑 Étape 3: Génération de la clé d'application..." -ForegroundColor Yellow
php artisan key:generate
Write-Host "✅ Clé générée" -ForegroundColor Green

# Étape 4: Configurer .env pour XAMPP
Write-Host "`n⚙️  Étape 4: Configuration pour XAMPP..." -ForegroundColor Yellow

$envContent = Get-Content ".env" -Raw

# Remplacer les configurations Docker par XAMPP
$envContent = $envContent -replace 'DB_HOST=mysql', 'DB_HOST=127.0.0.1'
$envContent = $envContent -replace 'CACHE_DRIVER=redis', 'CACHE_DRIVER=file'
$envContent = $envContent -replace 'QUEUE_CONNECTION=redis', 'QUEUE_CONNECTION=database'
$envContent = $envContent -replace 'SESSION_DRIVER=redis', 'SESSION_DRIVER=file'
$envContent = $envContent -replace 'BROADCAST_DRIVER=pusher', 'BROADCAST_DRIVER=log'
$envContent = $envContent -replace 'SCOUT_DRIVER=meilisearch', 'SCOUT_DRIVER=database'

Set-Content ".env" $envContent
Write-Host "✅ Configuration XAMPP appliquée" -ForegroundColor Green

# Étape 5: Vérifier la base de données
Write-Host "`n🗄️  Étape 5: Vérification de la base de données..." -ForegroundColor Yellow
Write-Host "Assurez-vous que:" -ForegroundColor Yellow
Write-Host "  1. XAMPP MySQL est démarré" -ForegroundColor White
Write-Host "  2. La base de données 'medlab' existe dans phpMyAdmin" -ForegroundColor White
Write-Host ""

$response = Read-Host "La base de données 'medlab' existe-t-elle? (O/N)"

if ($response -ne "O" -and $response -ne "o") {
    Write-Host "`n📝 Créez la base de données:" -ForegroundColor Yellow
    Write-Host "  1. Ouvrez http://localhost/phpmyadmin" -ForegroundColor White
    Write-Host "  2. Cliquez sur 'Nouvelle base de données'" -ForegroundColor White
    Write-Host "  3. Nom: medlab" -ForegroundColor White
    Write-Host "  4. Interclassement: utf8mb4_unicode_ci" -ForegroundColor White
    Write-Host "  5. Cliquez sur 'Créer'" -ForegroundColor White
    Write-Host ""
    Read-Host "Appuyez sur Entrée une fois la base de données créée"
}

# Étape 6: Migrations
Write-Host "`n🗄️  Étape 6: Exécution des migrations..." -ForegroundColor Yellow
php artisan migrate --force

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Échec des migrations" -ForegroundColor Red
    Write-Host "Vérifiez que MySQL est démarré et que la base de données existe" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Migrations terminées" -ForegroundColor Green

# Étape 7: Seeders
Write-Host "`n🌱 Étape 7: Remplissage de la base de données..." -ForegroundColor Yellow
php artisan db:seed --force

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Échec du seeding" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Base de données remplie" -ForegroundColor Green

# Étape 8: Frontend
Write-Host "`n📦 Étape 8: Installation des dépendances frontend..." -ForegroundColor Yellow
Set-Location "$PSScriptRoot\frontend"

npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Échec de l'installation frontend" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Dépendances frontend installées" -ForegroundColor Green

# Retour à la racine
Set-Location $PSScriptRoot

# Message de succès
Write-Host "`n" -ForegroundColor Green
Write-Host "🎉 Installation terminée avec succès!" -ForegroundColor Green
Write-Host "===================================`n" -ForegroundColor Green

Write-Host "📝 Comptes de Test Créés:" -ForegroundColor Cyan
Write-Host "  Super Admin: admin@medlab.ma" -ForegroundColor White
Write-Host "  Patient: mohammed.alami@gmail.com" -ForegroundColor White
Write-Host "  Médecin: mohammed.tazi@gmail.com" -ForegroundColor White
Write-Host "  Mot de passe pour tous: password`n" -ForegroundColor White

Write-Host "🚀 Pour Démarrer l'Application:" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Terminal 1 - Backend:" -ForegroundColor Yellow
Write-Host "    cd backend" -ForegroundColor White
Write-Host "    php artisan serve" -ForegroundColor White
Write-Host ""
Write-Host "  Terminal 2 - Frontend:" -ForegroundColor Yellow
Write-Host "    cd frontend" -ForegroundColor White
Write-Host "    npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "  Puis accédez à: http://localhost:5173`n" -ForegroundColor White

Write-Host "📚 Documentation:" -ForegroundColor Cyan
Write-Host "  - XAMPP_SETUP.md - Guide complet XAMPP" -ForegroundColor White
Write-Host "  - IMPLEMENTATION_STATUS.md - État du projet" -ForegroundColor White
Write-Host ""

# Demander si on démarre les serveurs
$startServers = Read-Host "Voulez-vous démarrer les serveurs maintenant? (O/N)"

if ($startServers -eq "O" -or $startServers -eq "o") {
    Write-Host "`n🚀 Démarrage des serveurs...`n" -ForegroundColor Green
    
    # Démarrer le backend dans un nouveau terminal
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; Write-Host '🔧 Backend Laravel - http://localhost:8000' -ForegroundColor Cyan; php artisan serve"
    
    # Attendre 2 secondes
    Start-Sleep -Seconds 2
    
    # Démarrer le frontend dans un nouveau terminal
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; Write-Host '⚛️  Frontend React - http://localhost:5173' -ForegroundColor Cyan; npm run dev"
    
    Write-Host "✅ Serveurs démarrés dans de nouveaux terminaux!" -ForegroundColor Green
    Write-Host "Accédez à l'application: http://localhost:5173" -ForegroundColor Cyan
}

Write-Host "`nBon développement! 🎉`n" -ForegroundColor Green
