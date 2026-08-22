# MedLab Maroc Setup Script
# Run this script to set up the development environment

Write-Host "🏥 MedLab Maroc - Setup Script" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Check if Docker is installed
Write-Host "Checking Docker installation..." -ForegroundColor Yellow
try {
    $dockerVersion = docker --version
    Write-Host "✅ Docker found: $dockerVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker is not installed!" -ForegroundColor Red
    Write-Host "Please install Docker Desktop from: https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
    exit 1
}

# Navigate to project root
Set-Location $PSScriptRoot

# Step 1: Start Docker containers
Write-Host "`n📦 Step 1: Starting Docker containers..." -ForegroundColor Yellow
docker compose up -d

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to start Docker containers" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Docker containers started" -ForegroundColor Green

# Wait for MySQL to be ready
Write-Host "`n⏳ Waiting for MySQL to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Step 2: Install Composer dependencies
Write-Host "`n📚 Step 2: Installing Composer dependencies..." -ForegroundColor Yellow
docker compose exec app composer install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to install Composer dependencies" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Composer dependencies installed" -ForegroundColor Green

# Step 3: Copy .env file if it doesn't exist
Write-Host "`n⚙️  Step 3: Setting up environment file..." -ForegroundColor Yellow
docker compose exec app bash -c "if [ ! -f .env ]; then cp .env.example .env; fi"
Write-Host "✅ Environment file ready" -ForegroundColor Green

# Step 4: Generate application key
Write-Host "`n🔑 Step 4: Generating application key..." -ForegroundColor Yellow
docker compose exec app php artisan key:generate
Write-Host "✅ Application key generated" -ForegroundColor Green

# Step 5: Run migrations
Write-Host "`n🗄️  Step 5: Running database migrations..." -ForegroundColor Yellow
docker compose exec app php artisan migrate --force

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to run migrations" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Migrations completed" -ForegroundColor Green

# Step 6: Seed database
Write-Host "`n🌱 Step 6: Seeding database with test data..." -ForegroundColor Yellow
docker compose exec app php artisan db:seed --force

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to seed database" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Database seeded successfully" -ForegroundColor Green

# Step 7: Install frontend dependencies
Write-Host "`n📦 Step 7: Installing frontend dependencies..." -ForegroundColor Yellow
Set-Location frontend
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to install frontend dependencies" -ForegroundColor Red
    Set-Location ..
    exit 1
}

Set-Location ..
Write-Host "✅ Frontend dependencies installed" -ForegroundColor Green

# Success message
Write-Host "`n" -ForegroundColor Green
Write-Host "🎉 Setup completed successfully!" -ForegroundColor Green
Write-Host "================================`n" -ForegroundColor Green

Write-Host "📝 Test Accounts Created:" -ForegroundColor Cyan
Write-Host "  Super Admin: admin@medlab.ma" -ForegroundColor White
Write-Host "  Patient: mohammed.alami@gmail.com" -ForegroundColor White
Write-Host "  Doctor: mohammed.tazi@gmail.com" -ForegroundColor White
Write-Host "  Password for all: password`n" -ForegroundColor White

Write-Host "🚀 Next Steps:" -ForegroundColor Cyan
Write-Host "  1. Start frontend: cd frontend && npm run dev" -ForegroundColor White
Write-Host "  2. Access app: http://localhost:5173" -ForegroundColor White
Write-Host "  3. Backend API: http://localhost:8000`n" -ForegroundColor White

Write-Host "📊 Docker Services:" -ForegroundColor Cyan
docker compose ps
