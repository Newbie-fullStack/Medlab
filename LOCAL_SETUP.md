# 🔧 Local Setup Without Docker - MedLab Maroc

## Current Situation

You have XAMPP with PHP 8.2, but the project requires PHP 8.3.

---

## ✅ Recommended Solution: Install Docker Desktop

**This is the easiest and most reliable option.**

### Steps:

1. **Download Docker Desktop**
   - Visit: https://www.docker.com/products/docker-desktop
   - Download for Windows
   - Install and restart your computer

2. **Run Automated Setup**
   ```powershell
   cd d:\LaboApp
   .\setup.ps1
   ```

3. **Done!** Everything will be configured automatically.

---

## 🔄 Alternative: Upgrade XAMPP PHP to 8.3

If you prefer to use XAMPP:

### Step 1: Upgrade PHP

1. Download PHP 8.3 for Windows: https://windows.php.net/download/
2. Extract to `C:\xampp\php` (backup old folder first)
3. Restart Apache in XAMPP Control Panel

### Step 2: Enable Required Extensions

Edit `C:\xampp\php\php.ini` and uncomment these lines:

```ini
extension=pdo_mysql
extension=mbstring
extension=openssl
extension=curl
extension=fileinfo
extension=gd
extension=zip
extension=redis
```

### Step 3: Install Composer Dependencies

```powershell
cd d:\LaboApp\backend
composer install --ignore-platform-req=ext-pcntl --ignore-platform-req=ext-posix
```

### Step 4: Setup Environment

```powershell
# Copy environment file
copy .env.example .env

# Generate app key
php artisan key:generate
```

### Step 5: Configure Database

Edit `backend/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=medlab
DB_USERNAME=root
DB_PASSWORD=
```

### Step 6: Create Database

In XAMPP phpMyAdmin (http://localhost/phpmyadmin):
1. Create new database named `medlab`
2. Collation: `utf8mb4_unicode_ci`

### Step 7: Run Migrations & Seed

```powershell
cd d:\LaboApp\backend
php artisan migrate
php artisan db:seed
```

### Step 8: Start Laravel Server

```powershell
php artisan serve
```

Backend will run on: http://localhost:8000

### Step 9: Setup Frontend

```powershell
cd d:\LaboApp\frontend
npm install
npm run dev
```

Frontend will run on: http://localhost:5173

---

## ⚡ Quick Start (If PHP 8.3 is Installed)

```powershell
# Backend
cd d:\LaboApp\backend
composer install --ignore-platform-req=ext-pcntl --ignore-platform-req=ext-posix
copy .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
php artisan serve

# Frontend (new terminal)
cd d:\LaboApp\frontend
npm install
npm run dev
```

---

## 🐛 Troubleshooting

### Error: "vendor/autoload.php not found"
**Solution:** Run `composer install` first

### Error: "SQLSTATE[HY000] [1049] Unknown database"
**Solution:** Create `medlab` database in phpMyAdmin

### Error: "Class 'Redis' not found"
**Solution:** Comment out Redis in `.env`:
```env
CACHE_DRIVER=file
QUEUE_CONNECTION=database
SESSION_DRIVER=file
```

### Error: "Extension pcntl is missing"
**Solution:** Add `--ignore-platform-req=ext-pcntl` to composer commands

---

## 📊 What You'll Be Missing Without Docker

Without Docker, these services won't work:
- ❌ Redis (caching/sessions)
- ❌ Meilisearch (search)
- ❌ Soketi (WebSockets)
- ❌ Mailpit (email testing)
- ❌ Horizon (queue dashboard)

But the core application will work:
- ✅ Laravel backend
- ✅ React frontend
- ✅ MySQL database
- ✅ Authentication
- ✅ Basic features

---

## 🎯 My Recommendation

**Install Docker Desktop** - It's much easier and you get all features working out of the box.

The setup script (`setup.ps1`) will handle everything automatically:
- ✅ No PHP version conflicts
- ✅ All services configured
- ✅ Database seeded with test data
- ✅ Ready to use in 5 minutes

**Download:** https://www.docker.com/products/docker-desktop
