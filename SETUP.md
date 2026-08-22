# MedLab Maroc - Complete Setup Guide

## 🚀 Quick Start

### Prerequisites
- Docker Desktop installed and running
- Git
- At least 8GB RAM available
- 10GB free disk space

### Initial Setup (Windows)

1. **Clone and Navigate**
```powershell
cd d:\LaboApp
```

2. **Copy Environment Files**
```powershell
# Backend
Copy-Item backend\.env.example backend\.env

# Frontend
Copy-Item frontend\.env.example frontend\.env
```

3. **Start Docker Services**
```powershell
docker-compose up -d
```

4. **Install Laravel Dependencies**
```powershell
docker-compose exec app composer install
```

5. **Generate Application Key**
```powershell
docker-compose exec app php artisan key:generate
```

6. **Run Migrations**
```powershell
docker-compose exec app php artisan migrate
```

7. **Seed Database**
```powershell
docker-compose exec app php artisan db:seed
```

8. **Create Storage Link**
```powershell
docker-compose exec app php artisan storage:link
```

9. **Install Passport/Sanctum**
```powershell
docker-compose exec app php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

10. **Install Frontend Dependencies**
```powershell
cd frontend
npm install
```

11. **Start Frontend Dev Server** (if not using Docker)
```powershell
npm run dev
```

### Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **Mailpit (Email Testing)**: http://localhost:8025
- **Meilisearch**: http://localhost:7700
- **Horizon Dashboard**: http://localhost:8000/horizon

### Default Login Credentials

After seeding, use these credentials:

**Super Admin**
- Email: admin@medlab.ma
- Password: password

**Patient**
- Email: patient@medlab.ma
- Password: password

**Doctor**
- Email: doctor@medlab.ma
- Password: password

**Biologist**
- Email: biologist@medlab.ma
- Password: password

**Technician**
- Email: technician@medlab.ma
- Password: password

**Receptionist**
- Email: receptionist@medlab.ma
- Password: password

**Nurse**
- Email: nurse@medlab.ma
- Password: password

## 📁 Project Structure

```
LaboApp/
├── backend/                    # Laravel 11 API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/V1/
│   │   │   │   ├── Auth/      # Authentication
│   │   │   │   ├── Patient/   # Patient portal
│   │   │   │   ├── Doctor/    # Doctor portal
│   │   │   │   ├── Lab/       # Lab staff
│   │   │   │   ├── Admin/     # Admin dashboard
│   │   │   │   └── AI/        # AI features
│   │   │   ├── Requests/      # Form validation
│   │   │   ├── Resources/     # API transformers
│   │   │   └── Middleware/    # Custom middleware
│   │   ├── Models/            # Eloquent models
│   │   ├── Services/          # Business logic
│   │   ├── Jobs/              # Queue jobs
│   │   ├── Events/            # Event classes
│   │   ├── Listeners/         # Event listeners
│   │   ├── Notifications/     # Notification classes
│   │   ├── Observers/         # Model observers
│   │   └── Enums/             # PHP 8.3 enums
│   ├── database/
│   │   ├── migrations/        # Database migrations
│   │   ├── seeders/           # Database seeders
│   │   └── factories/         # Model factories
│   ├── routes/
│   │   └── api.php            # API routes
│   ├── tests/                 # PHPUnit tests
│   └── storage/               # File storage
│
├── frontend/                   # React 18 + TypeScript
│   ├── src/
│   │   ├── api/               # API client functions
│   │   ├── components/
│   │   │   ├── ui/            # Design system
│   │   │   ├── layout/        # Layout components
│   │   │   ├── charts/        # Chart components
│   │   │   └── forms/         # Form components
│   │   ├── pages/
│   │   │   ├── public/        # Public website
│   │   │   ├── auth/          # Authentication
│   │   │   ├── patient/       # Patient portal
│   │   │   ├── doctor/        # Doctor portal
│   │   │   ├── lab/           # Lab dashboards
│   │   │   └── admin/         # Admin panel
│   │   ├── hooks/             # Custom React hooks
│   │   ├── stores/            # Zustand stores
│   │   ├── utils/             # Utility functions
│   │   ├── i18n/              # Translations
│   │   ├── types/             # TypeScript types
│   │   └── App.tsx            # Root component
│   ├── public/                # Static assets
│   └── tests/                 # Vitest tests
│
└── docker/                     # Docker configuration
    ├── nginx/
    └── mysql/
```

## 🔧 Development Workflow

### Backend Development

**Run tests**
```powershell
docker-compose exec app php artisan test
```

**Code formatting (Laravel Pint)**
```powershell
docker-compose exec app ./vendor/bin/pint
```

**Create new migration**
```powershell
docker-compose exec app php artisan make:migration create_table_name
```

**Create new model**
```powershell
docker-compose exec app php artisan make:model ModelName -mfsc
# -m: migration, -f: factory, -s: seeder, -c: controller
```

**Clear cache**
```powershell
docker-compose exec app php artisan cache:clear
docker-compose exec app php artisan config:clear
docker-compose exec app php artisan route:clear
```

**Queue worker (development)**
```powershell
docker-compose exec app php artisan queue:work --tries=3
```

**Horizon (production queue)**
```powershell
docker-compose exec app php artisan horizon
```

### Frontend Development

**Run tests**
```powershell
cd frontend
npm run test
```

**Type check**
```powershell
npm run type-check
```

**Lint**
```powershell
npm run lint
```

**Build for production**
```powershell
npm run build
```

**Preview production build**
```powershell
npm run preview
```

## 🌍 Internationalization

The application supports three languages:
- **French (fr)** - Default
- **Arabic (ar)** - Full RTL support
- **English (en)** - Optional

Translation files are located in:
- Backend: `resources/lang/`
- Frontend: `src/i18n/locales/`

## 🔐 API Authentication

The API uses **Laravel Sanctum** for SPA authentication.

**Authentication Flow:**
1. POST `/api/v1/auth/register` - Register new user
2. POST `/api/v1/auth/verify-otp` - Verify OTP
3. POST `/api/v1/auth/login` - Login and receive token
4. Include token in subsequent requests: `Authorization: Bearer {token}`

**API Response Format:**
```json
{
  "success": true,
  "data": {},
  "message": "Success message",
  "errors": {}
}
```

## 📱 External API Integration

### Required API Keys

Add these to `backend/.env`:

**OpenAI (AI Features)**
```env
OPENAI_API_KEY=sk-...
```

**WhatsApp Business API**
```env
WHATSAPP_ACCESS_TOKEN=...
WHATSAPP_PHONE_NUMBER_ID=...
```

**Twilio (SMS)**
```env
TWILIO_SID=...
TWILIO_TOKEN=...
TWILIO_FROM=+212...
```

**Google Maps**
```env
GOOGLE_MAPS_API_KEY=...
```

Add to `frontend/.env`:
```env
VITE_GOOGLE_MAPS_KEY=...
```

**CMI Payment Gateway**
```env
CMI_MERCHANT_ID=...
CMI_API_KEY=...
```

## 🧪 Testing

### Backend Testing (PHPUnit)

```powershell
# Run all tests
docker-compose exec app php artisan test

# Run specific test file
docker-compose exec app php artisan test tests/Feature/AuthTest.php

# Run with coverage
docker-compose exec app php artisan test --coverage
```

### Frontend Testing (Vitest)

```powershell
cd frontend

# Run all tests
npm run test

# Run with UI
npm run test:ui

# Run with coverage
npm run test -- --coverage
```

## 🚀 Deployment

### Production Build

**Backend:**
```powershell
composer install --optimize-autoloader --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

**Frontend:**
```powershell
cd frontend
npm run build
# Output in frontend/dist/
```

### Environment Variables (Production)

Update these in production `.env`:
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://medlab.ma

DB_HOST=your-production-db-host
REDIS_HOST=your-production-redis-host

QUEUE_CONNECTION=redis
CACHE_STORE=redis
SESSION_DRIVER=redis

# Use real API keys
OPENAI_API_KEY=...
WHATSAPP_ACCESS_TOKEN=...
TWILIO_SID=...
```

## 📊 Database Backup

```powershell
# Backup
docker-compose exec mysql mysqldump -u medlab_user -pmedlab_pass medlab > backup.sql

# Restore
docker-compose exec -T mysql mysql -u medlab_user -pmedlab_pass medlab < backup.sql
```

## 🐛 Troubleshooting

### Docker Issues

**Containers won't start:**
```powershell
docker-compose down
docker-compose up -d --force-recreate
```

**Permission issues (storage):**
```powershell
docker-compose exec app chmod -R 775 storage bootstrap/cache
docker-compose exec app chown -R www-data:www-data storage bootstrap/cache
```

### Database Issues

**Reset database:**
```powershell
docker-compose exec app php artisan migrate:fresh --seed
```

**Check connection:**
```powershell
docker-compose exec app php artisan tinker
>>> DB::connection()->getPdo();
```

### Frontend Issues

**Clear node_modules:**
```powershell
cd frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

## 📞 Support

For issues or questions:
- Email: dev@medlab.ma
- Documentation: https://docs.medlab.ma

## 🔒 Security

- Never commit `.env` files
- Rotate API keys regularly
- Use strong passwords in production
- Enable 2FA for all staff accounts
- Regular security audits
- Keep dependencies updated

## 📝 License

Proprietary - All rights reserved © 2024 MedLab Maroc
