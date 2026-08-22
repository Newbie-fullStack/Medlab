# MedLab Maroc - Medical Laboratory Management System

A comprehensive, production-ready full-stack web application for professional medical analysis laboratories in Morocco.

## Tech Stack

### Backend
- Laravel 11 (PHP 8.3)
- MySQL 8
- Redis 7
- Laravel Sanctum (Authentication)
- Laravel Horizon (Queue Management)
- Meilisearch (Full-text Search)
- Soketi (WebSocket Server)

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- Framer Motion
- React Query
- Zustand

### Features
- Multi-role authentication (Patient, Doctor, Technician, Biologist, Receptionist, Nurse, Admin)
- Online appointment booking with home collection
- Real-time result notifications (WhatsApp, SMS, Email)
- AI-powered result interpretation (GPT-4o)
- ISO 15189 compliance tools
- CMI payment integration
- CNOPS/CNSS insurance management
- Progressive Web App (PWA)
- Full Arabic RTL support

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd LaboApp
```

2. Start Docker containers:
```bash
docker-compose up -d
```

3. Install Laravel dependencies:
```bash
docker-compose exec app composer install
```

4. Set up Laravel environment:
```bash
docker-compose exec app cp .env.example .env
docker-compose exec app php artisan key:generate
docker-compose exec app php artisan migrate --seed
docker-compose exec app php artisan storage:link
```

5. Install frontend dependencies:
```bash
cd frontend
npm install
```

6. Access the application:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- Mailpit: http://localhost:8025
- Meilisearch: http://localhost:7700

## Default Credentials

After seeding, you can login with:
- **Super Admin**: admin@medlab.ma / password
- **Patient**: patient@medlab.ma / password
- **Doctor**: doctor@medlab.ma / password
- **Biologist**: biologist@medlab.ma / password

## Environment Variables

### Backend (.env)
```env
APP_NAME="MedLab Maroc"
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=mysql
DB_DATABASE=medlab
REDIS_HOST=redis
QUEUE_CONNECTION=redis
OPENAI_API_KEY=your_openai_key
WHATSAPP_ACCESS_TOKEN=your_whatsapp_token
TWILIO_SID=your_twilio_sid
GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_PUSHER_KEY=medlab-key
VITE_PUSHER_HOST=localhost
VITE_PUSHER_PORT=6001
VITE_GOOGLE_MAPS_KEY=your_google_maps_key
```

## Development

### Run tests
```bash
# Backend
docker-compose exec app php artisan test

# Frontend
cd frontend && npm run test
```

### Code quality
```bash
# Laravel Pint (PHP)
docker-compose exec app ./vendor/bin/pint

# ESLint (Frontend)
cd frontend && npm run lint
```

## Project Structure

```
LaboApp/
├── backend/           # Laravel application
│   ├── app/
│   │   ├── Http/Controllers/Api/V1/
│   │   ├── Models/
│   │   ├── Services/
│   │   ├── Jobs/
│   │   └── Notifications/
│   ├── database/migrations/
│   └── routes/api.php
├── frontend/          # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── hooks/
│   │   └── stores/
│   └── public/
└── docker/            # Docker configuration
```

## License

Proprietary - All rights reserved

## Support

For support, email support@medlab.ma
