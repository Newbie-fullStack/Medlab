# 🚀 Quick Start Guide - MedLab Maroc

## Current Status

✅ **Completed:**
- Docker environment configuration
- 27 database migrations
- Laravel backend structure (routes, models, controllers, services)
- React frontend structure (components, stores, types, i18n)
- Authentication system (backend + frontend)
- UI component library (Button, Input, Card, Navbar, Footer)

⚠️ **TypeScript Errors:** All "Cannot find module" errors are **expected** and will disappear after running `npm install`.

---

## 🎯 Next Steps to Get Running

### Step 1: Install Frontend Dependencies

```powershell
cd d:\LaboApp\frontend
npm install
```

This will install all React packages and resolve all TypeScript errors.

### Step 2: Initialize Laravel Application

Since we need the full Laravel framework structure, run:

```powershell
cd d:\LaboApp

# Create a temporary Laravel installation
composer create-project laravel/laravel:^11.0 temp-laravel

# Copy Laravel core files to backend
Copy-Item -Recurse temp-laravel\app\* backend\app\ -Force
Copy-Item -Recurse temp-laravel\bootstrap\* backend\bootstrap\ -Force
Copy-Item -Recurse temp-laravel\config backend\ -Force
Copy-Item -Recurse temp-laravel\public backend\ -Force
Copy-Item -Recurse temp-laravel\resources backend\ -Force
Copy-Item -Recurse temp-laravel\storage backend\ -Force
Copy-Item temp-laravel\phpunit.xml backend\ -Force

# Remove temp directory
Remove-Item -Recurse -Force temp-laravel

# Install backend dependencies
cd backend
composer install
```

### Step 3: Configure Environment

```powershell
cd d:\LaboApp\backend
Copy-Item .env.example .env

# Generate application key
php artisan key:generate
```

### Step 4: Start Docker Services

```powershell
cd d:\LaboApp
docker-compose up -d
```

Wait for all services to start (about 30 seconds).

### Step 5: Run Database Migrations

```powershell
docker-compose exec app php artisan migrate
```

### Step 6: Install Spatie Permissions

```powershell
docker-compose exec app php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"
docker-compose exec app php artisan migrate
```

### Step 7: Seed Database (Optional)

Create a seeder to add test data:

```powershell
docker-compose exec app php artisan db:seed
```

### Step 8: Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **Mailpit:** http://localhost:8025

---

## 📦 What's Been Built

### Backend (Laravel)

**Models Created:**
- `User` - Main user model with roles
- `Patient` - Patient profile
- `Appointment` - Appointment management
- `Test` - Medical tests catalog
- `Result` - Test results with validation

**Controllers:**
- `AuthController` - Registration, login, 2FA
- `OtpController` - OTP verification
- Patient, Doctor, Lab, Admin controllers (routes defined)

**Services:**
- `AuthService` - Authentication logic
- `OtpService` - OTP generation and verification

**API Routes:**
- `/api/v1/auth/*` - Authentication endpoints
- `/api/v1/patient/*` - Patient portal
- `/api/v1/doctor/*` - Doctor portal
- `/api/v1/lab/*` - Lab staff operations
- `/api/v1/admin/*` - Admin panel
- `/api/v1/ai/*` - AI features

### Frontend (React)

**Components:**
- `Button` - Multi-variant button component
- `Input` - Form input with validation
- `Card` - Card layout components
- `Navbar` - Responsive navigation with language switcher
- `Footer` - Footer with contact info
- `ProtectedRoute` - Route guard by role

**Layouts:**
- `PublicLayout` - For public pages
- `AuthLayout` - For auth pages (to be created)
- `DashboardLayout` - For authenticated users (to be created)

**Stores (Zustand):**
- `authStore` - User authentication state
- `notificationStore` - Notifications management
- `settingsStore` - App settings (locale, theme)

**i18n:**
- French (default)
- Arabic (RTL support)
- English

---

## 🔧 Development Workflow

### Backend Development

**Watch logs:**
```powershell
docker-compose logs -f app
```

**Run artisan commands:**
```powershell
docker-compose exec app php artisan [command]
```

**Access container:**
```powershell
docker-compose exec app bash
```

### Frontend Development

The Vite dev server has Hot Module Replacement (HMR) - changes appear instantly.

**Run dev server:**
```powershell
cd frontend
npm run dev
```

**Build for production:**
```powershell
npm run build
```

---

## 🐛 Troubleshooting

### "Cannot find module" errors in VS Code

**Solution:** Run `npm install` in the frontend directory. These errors are normal before package installation.

### Docker containers won't start

**Solution:**
```powershell
docker-compose down
docker-compose up -d --force-recreate
```

### Database connection failed

**Solution:** Check MySQL is running:
```powershell
docker-compose ps
```

### Permission denied errors

**Solution:**
```powershell
docker-compose exec app chmod -R 775 storage bootstrap/cache
```

---

## 📝 Missing Files to Create

To complete the setup, you still need:

### Backend:
1. **Request Classes** - Form validation
2. **Resource Classes** - API response transformers
3. **Middleware** - Custom middleware (RoleMiddleware, etc.)
4. **Remaining Models** - Order, Invoice, Sample, etc.
5. **Seeders** - Test data
6. **Mail Classes** - Email templates

### Frontend:
1. **Page Components** - Home, Login, Register, Dashboard, etc.
2. **Auth Layout** - Layout for login/register pages
3. **Dashboard Layout** - Layout for authenticated pages
4. **API Functions** - API call wrappers
5. **Custom Hooks** - useAuth, useResults, etc.
6. **More UI Components** - Modal, Badge, Table, etc.

---

## 🎯 Recommended Next Steps

**Option A: Complete Authentication Flow**
1. Create missing auth pages (Login, Register, VerifyOTP)
2. Create AuthLayout component
3. Test registration and login

**Option B: Create Database Seeders**
1. Create test users with different roles
2. Create sample tests and categories
3. Create sample appointments

**Option C: Build Patient Portal**
1. Create Dashboard page
2. Create Appointments page
3. Create Results page

**Which would you like me to build next?**

---

## 📞 Need Help?

All TypeScript errors will resolve after `npm install`. If you encounter other issues:

1. Check Docker containers are running: `docker-compose ps`
2. Check logs: `docker-compose logs -f`
3. Restart services: `docker-compose restart`

**Ready to continue building? Let me know which feature to implement next!**
