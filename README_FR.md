# 🏥 MedLab Maroc - Système de Gestion de Laboratoire Médical

Application web complète pour la gestion d'un laboratoire d'analyses médicales au Maroc.

## 🚀 Installation Rapide

### Option 1: Avec XAMPP (Recommandé pour Windows)

**Prérequis:**
- XAMPP avec PHP 8.2+ et MySQL
- Composer
- Node.js 18+

**Installation:**
```powershell
cd d:\LaboApp
.\setup-xampp.ps1
```

Le script va automatiquement:
- ✅ Installer les dépendances
- ✅ Configurer l'environnement
- ✅ Créer la base de données
- ✅ Exécuter les migrations
- ✅ Remplir avec des données de test

**Documentation:** Voir `XAMPP_SETUP.md`

---

### Option 2: Avec Docker

**Prérequis:**
- Docker Desktop

**Installation:**
```powershell
cd d:\LaboApp
.\setup.ps1
```

**Documentation:** Voir `DOCKER_SETUP.md`

---

## 📋 Comptes de Test

Tous les mots de passe: `password`

| Rôle | Email |
|------|-------|
| Super Admin | admin@medlab.ma |
| Patient | mohammed.alami@gmail.com |
| Médecin | mohammed.tazi@gmail.com |
| Biologiste | fatima.bennani@medlab.ma |

---

## 🎯 Fonctionnalités

### ✅ Implémenté
- Authentification multi-rôles (8 rôles)
- Vérification OTP (email + SMS)
- Tableau de bord patient
- Gestion des rendez-vous
- Système de permissions
- Interface multilingue (FR, AR, EN)
- Design responsive

### 🔄 En Cours
- Portail médecin
- Gestion des échantillons
- Validation des résultats
- Facturation

### ⏳ À Venir
- Panel administrateur
- Fonctionnalités IA
- Notifications WhatsApp/SMS
- Module qualité ISO 15189

---

## 🛠️ Technologies

### Backend
- Laravel 11
- PHP 8.2+
- MySQL 8.0
- Sanctum (Auth)
- Spatie Permissions

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- Zustand
- React Query

---

## 📚 Documentation

- `XAMPP_SETUP.md` - Installation avec XAMPP
- `DOCKER_SETUP.md` - Installation avec Docker
- `IMPLEMENTATION_STATUS.md` - État du projet
- `IMPLEMENTATION_ROADMAP.md` - Feuille de route
- `QUICK_START.md` - Guide de démarrage

---

## 🚀 Démarrage

### Avec XAMPP

**Terminal 1 - Backend:**
```powershell
cd backend
php artisan serve
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

**Accès:** http://localhost:5173

---

### Avec Docker

```powershell
docker compose up -d
cd frontend
npm run dev
```

**Accès:** http://localhost:5173

---

## 🧪 Tests

```powershell
# Backend
cd backend
php artisan test

# Frontend
cd frontend
npm run test
```

---

## 📊 Structure du Projet

```
LaboApp/
├── backend/              # Laravel API
│   ├── app/
│   ├── database/
│   │   ├── migrations/   # 27 migrations
│   │   └── seeders/      # 5 seeders
│   └── routes/
├── frontend/             # React App
│   ├── src/
│   │   ├── components/   # UI Components
│   │   ├── pages/        # Pages
│   │   ├── stores/       # Zustand stores
│   │   └── types/        # TypeScript types
│   └── public/
└── docker/               # Docker configs
```

---

## 🤝 Contribution

Ce projet est propriétaire. Pour toute question, contactez l'équipe de développement.

---

## 📄 Licence

Propriétaire - MedLab Maroc © 2024

---

## 🆘 Support

- **Documentation:** Voir les fichiers `*.md` à la racine
- **Problèmes:** Consultez `XAMPP_SETUP.md` section "Résolution des Problèmes"
- **État:** Voir `IMPLEMENTATION_STATUS.md`

---

## 🎨 Captures d'Écran

### Page de Connexion
Interface moderne avec support multilingue et vérification OTP.

### Tableau de Bord Patient
Vue d'ensemble des rendez-vous, résultats et factures.

### Interface Responsive
Design adaptatif pour mobile, tablette et desktop.

---

**Développé avec ❤️ pour les laboratoires médicaux marocains**
