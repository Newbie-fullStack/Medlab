# 🐳 Docker Setup Guide - MedLab Maroc

## Prerequisites

### 1. Install Docker Desktop

**Windows:**
1. Download from: https://www.docker.com/products/docker-desktop
2. Run the installer
3. Restart your computer
4. Open Docker Desktop and wait for it to start

**Verify Installation:**
```powershell
docker --version
docker compose version
```

You should see versions displayed (not errors).

---

## Quick Setup (Automated)

### Option 1: Run Setup Script (Recommended)

```powershell
cd d:\LaboApp
.\setup.ps1
```

This script will:
- ✅ Start Docker containers
- ✅ Install Composer dependencies
- ✅ Copy .env file
- ✅ Generate app key
- ✅ Run migrations
- ✅ Seed database
- ✅ Install frontend dependencies

---

## Manual Setup (Step by Step)

### Step 1: Start Docker Containers

```powershell
cd d:\LaboApp
docker compose up -d
```

**Note:** Use `docker compose` (with space) not `docker-compose` (with hyphen).  
Docker Compose V2 is built into Docker Desktop.

### Step 2: Verify Containers are Running

```powershell
docker compose ps
```

You should see 8 services running:
- app (Laravel)
- mysql
- redis
- nginx
- meilisearch
- soketi
- mailpit
- horizon

### Step 3: Install Composer Dependencies

```powershell
docker compose exec app composer install
```

### Step 4: Setup Environment File

```powershell
docker compose exec app cp .env.example .env
docker compose exec app php artisan key:generate
```

### Step 5: Run Migrations

```powershell
docker compose exec app php artisan migrate
```

### Step 6: Seed Database

```powershell
docker compose exec app php artisan db:seed
```

### Step 7: Install Frontend Dependencies

```powershell
cd frontend
npm install
```

### Step 8: Start Frontend Dev Server

```powershell
npm run dev
```

---

## Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **Mailpit (Email Testing):** http://localhost:8025
- **Horizon (Queue Dashboard):** http://localhost:8000/horizon

---

## Test Accounts

All passwords: `password`

| Role | Email |
|------|-------|
| Super Admin | admin@medlab.ma |
| Admin | ahmed.alami@medlab.ma |
| Biologist | fatima.bennani@medlab.ma |
| Patient | mohammed.alami@gmail.com |
| Doctor | mohammed.tazi@gmail.com |

---

## Common Issues & Solutions

### Issue 1: "docker-compose not recognized"

**Problem:** Using old Docker Compose V1 syntax  
**Solution:** Use `docker compose` (with space) instead of `docker-compose` (with hyphen)

```powershell
# ❌ Old syntax (V1)
docker-compose up -d

# ✅ New syntax (V2)
docker compose up -d
```

### Issue 2: "vendor/autoload.php not found"

**Problem:** Composer dependencies not installed  
**Solution:** Install dependencies inside Docker container

```powershell
docker compose exec app composer install
```

**Never run `composer install` on your local machine** - always use Docker!

### Issue 3: "PHP version mismatch"

**Problem:** Local PHP version differs from Docker  
**Solution:** Always use Docker commands, not local PHP

```powershell
# ❌ Wrong - uses local PHP
php artisan migrate

# ✅ Correct - uses Docker PHP
docker compose exec app php artisan migrate
```

### Issue 4: Containers won't start

**Problem:** Port conflicts or Docker not running  
**Solution:**

1. Check Docker Desktop is running
2. Check ports are available:
```powershell
# Stop containers
docker compose down

# Remove old containers
docker compose rm -f

# Restart
docker compose up -d
```

### Issue 5: Database connection failed

**Problem:** MySQL not ready yet  
**Solution:** Wait 10-15 seconds after starting containers

```powershell
docker compose up -d
Start-Sleep -Seconds 15
docker compose exec app php artisan migrate
```

### Issue 6: Permission errors

**Problem:** File permission issues  
**Solution:**

```powershell
docker compose exec app chmod -R 775 storage bootstrap/cache
docker compose exec app chown -R www-data:www-data storage bootstrap/cache
```

---

## Useful Docker Commands

### View Logs
```powershell
# All services
docker compose logs -f

# Specific service
docker compose logs -f app
docker compose logs -f mysql
```

### Access Container Shell
```powershell
# Laravel container
docker compose exec app bash

# MySQL container
docker compose exec mysql bash
```

### Restart Services
```powershell
# Restart all
docker compose restart

# Restart specific service
docker compose restart app
docker compose restart mysql
```

### Stop Services
```powershell
# Stop all
docker compose stop

# Stop and remove
docker compose down

# Stop and remove with volumes (⚠️ deletes database)
docker compose down -v
```

### View Container Status
```powershell
docker compose ps
```

### Run Artisan Commands
```powershell
docker compose exec app php artisan [command]

# Examples:
docker compose exec app php artisan migrate
docker compose exec app php artisan db:seed
docker compose exec app php artisan tinker
docker compose exec app php artisan route:list
docker compose exec app php artisan make:controller TestController
```

### Run Composer Commands
```powershell
docker compose exec app composer [command]

# Examples:
docker compose exec app composer install
docker compose exec app composer update
docker compose exec app composer require package/name
```

### Database Access
```powershell
# MySQL CLI
docker compose exec mysql mysql -u medlab -pmedlab123 medlab

# Run SQL file
docker compose exec mysql mysql -u medlab -pmedlab123 medlab < backup.sql
```

---

## Development Workflow

### Daily Workflow

```powershell
# 1. Start Docker
docker compose up -d

# 2. Start frontend dev server (new terminal)
cd frontend
npm run dev

# 3. Code your features!

# 4. When done, stop services
docker compose stop
```

### After Pulling New Code

```powershell
# 1. Update dependencies
docker compose exec app composer install
cd frontend && npm install && cd ..

# 2. Run new migrations
docker compose exec app php artisan migrate

# 3. Restart services
docker compose restart
```

### Reset Database

```powershell
# Fresh migration + seed
docker compose exec app php artisan migrate:fresh --seed
```

---

## Production Deployment

For production, you'll need to:

1. Build optimized frontend:
```powershell
cd frontend
npm run build
```

2. Optimize Laravel:
```powershell
docker compose exec app php artisan config:cache
docker compose exec app php artisan route:cache
docker compose exec app php artisan view:cache
docker compose exec app composer install --optimize-autoloader --no-dev
```

3. Set up proper environment variables in `.env`
4. Use production-ready docker-compose.prod.yml

---

## Troubleshooting Checklist

- [ ] Docker Desktop is installed and running
- [ ] All containers are running (`docker compose ps`)
- [ ] Composer dependencies installed (`vendor` folder exists)
- [ ] `.env` file exists in backend folder
- [ ] Application key generated
- [ ] Migrations ran successfully
- [ ] Database seeded
- [ ] Frontend dependencies installed (`node_modules` exists)

---

**Need Help?**

Check logs:
```powershell
docker compose logs -f app
```

Restart everything:
```powershell
docker compose down
docker compose up -d
```

Still stuck? Check `IMPLEMENTATION_STATUS.md` for current project status.
