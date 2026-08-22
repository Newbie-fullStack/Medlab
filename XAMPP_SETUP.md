# 🔧 Configuration XAMPP pour MedLab Maroc (PHP 8.2)

## ✅ Prérequis

Vous avez XAMPP avec PHP 8.2.12 - parfait! Le projet est maintenant compatible.

---

## 📋 Étapes d'Installation

### Étape 1: Installer les Dépendances Composer

```powershell
cd d:\LaboApp\backend
composer install --ignore-platform-req=ext-pcntl --ignore-platform-req=ext-posix
```

**Note:** Les extensions `pcntl` et `posix` ne sont pas disponibles sur Windows, mais elles ne sont pas critiques pour le développement local.

---

### Étape 2: Configurer l'Environnement

```powershell
# Copier le fichier d'environnement
copy .env.example .env

# Générer la clé d'application
php artisan key:generate
```

---

### Étape 3: Configurer la Base de Données

#### 3.1 Modifier le fichier `.env`

Ouvrez `d:\LaboApp\backend\.env` et modifiez:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=medlab
DB_USERNAME=root
DB_PASSWORD=

# Désactiver Redis et autres services Docker
CACHE_DRIVER=file
QUEUE_CONNECTION=database
SESSION_DRIVER=file
BROADCAST_DRIVER=log

# Désactiver Meilisearch
SCOUT_DRIVER=database

# Désactiver Soketi
PUSHER_APP_ID=
PUSHER_APP_KEY=
PUSHER_APP_SECRET=
```

#### 3.2 Créer la Base de Données

1. Ouvrez **phpMyAdmin**: http://localhost/phpmyadmin
2. Cliquez sur **"Nouvelle base de données"**
3. Nom: `medlab`
4. Interclassement: `utf8mb4_unicode_ci`
5. Cliquez sur **"Créer"**

---

### Étape 4: Exécuter les Migrations

```powershell
cd d:\LaboApp\backend
php artisan migrate
```

Vous devriez voir:
```
Migration table created successfully.
Migrating: 2024_01_01_000000_create_users_table
Migrated:  2024_01_01_000000_create_users_table (XX.XXms)
...
```

---

### Étape 5: Remplir la Base de Données

```powershell
php artisan db:seed
```

Cela créera:
- ✅ 8 rôles avec permissions
- ✅ 10 utilisateurs de test
- ✅ 6 catégories de tests
- ✅ 8 tests médicaux
- ✅ 5 rendez-vous

---

### Étape 6: Démarrer le Serveur Laravel

```powershell
php artisan serve
```

Le backend sera accessible sur: **http://localhost:8000**

---

### Étape 7: Démarrer le Frontend

Dans un **nouveau terminal**:

```powershell
cd d:\LaboApp\frontend
npm run dev
```

Le frontend sera accessible sur: **http://localhost:5173**

---

## 🎯 Comptes de Test

Tous les mots de passe: `password`

| Rôle | Email |
|------|-------|
| Super Admin | admin@medlab.ma |
| Admin | ahmed.alami@medlab.ma |
| Biologiste | fatima.bennani@medlab.ma |
| Technicien | youssef.idrissi@medlab.ma |
| Réceptionniste | sanaa.moussaoui@medlab.ma |
| Infirmière | karim.benjelloun@medlab.ma |
| Médecin | mohammed.tazi@gmail.com |
| Patient 1 | mohammed.alami@gmail.com |
| Patient 2 | amina.benkirane@gmail.com |
| Patient 3 | rachid.elmouden@gmail.com |

---

## 🔧 Configuration PHP (Optionnel)

Pour de meilleures performances, éditez `C:\xampp\php\php.ini`:

```ini
# Augmenter les limites
memory_limit = 512M
upload_max_filesize = 20M
post_max_size = 20M
max_execution_time = 300

# Extensions requises (décommenter si nécessaire)
extension=pdo_mysql
extension=mbstring
extension=openssl
extension=curl
extension=fileinfo
extension=gd
extension=zip
extension=intl
```

Redémarrez Apache après modification.

---

## 🐛 Résolution des Problèmes

### Erreur: "vendor/autoload.php not found"
**Solution:**
```powershell
composer install --ignore-platform-req=ext-pcntl --ignore-platform-req=ext-posix
```

### Erreur: "SQLSTATE[HY000] [1049] Unknown database"
**Solution:** Créez la base de données `medlab` dans phpMyAdmin

### Erreur: "Class 'Redis' not found"
**Solution:** Dans `.env`, changez:
```env
CACHE_DRIVER=file
QUEUE_CONNECTION=database
SESSION_DRIVER=file
```

### Erreur: "Extension pcntl is missing"
**Solution:** C'est normal sur Windows, utilisez:
```powershell
composer install --ignore-platform-req=ext-pcntl --ignore-platform-req=ext-posix
```

### Erreur de migration
**Solution:** Réinitialisez la base de données:
```powershell
php artisan migrate:fresh --seed
```

---

## 📊 Vérification de l'Installation

### Test Backend

Visitez: http://localhost:8000/api/health

Vous devriez voir:
```json
{
  "status": "ok",
  "timestamp": "2024-..."
}
```

### Test Frontend

Visitez: http://localhost:5173

Vous devriez voir la page d'accueil de MedLab Maroc.

### Test Login

1. Allez sur: http://localhost:5173/login
2. Email: `mohammed.alami@gmail.com`
3. Mot de passe: `password`
4. Cliquez sur "Se connecter"

---

## 🚀 Commandes Utiles

```powershell
# Backend
cd d:\LaboApp\backend

# Voir les routes
php artisan route:list

# Créer un contrôleur
php artisan make:controller NomController

# Créer un modèle
php artisan make:model NomModele -m

# Réinitialiser la base de données
php artisan migrate:fresh --seed

# Vider le cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear

# Accéder au REPL Laravel
php artisan tinker

# Frontend
cd d:\LaboApp\frontend

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev

# Build de production
npm run build
```

---

## 📝 Workflow de Développement Quotidien

### Démarrage

```powershell
# Terminal 1 - Backend
cd d:\LaboApp\backend
php artisan serve

# Terminal 2 - Frontend
cd d:\LaboApp\frontend
npm run dev
```

### Arrêt

- Appuyez sur `Ctrl+C` dans chaque terminal

---

## ⚠️ Limitations Sans Docker

Sans Docker, ces fonctionnalités ne seront pas disponibles:

- ❌ Redis (cache en mémoire)
- ❌ Meilisearch (recherche avancée)
- ❌ Soketi (WebSockets temps réel)
- ❌ Horizon (dashboard des queues)
- ❌ Mailpit (test d'emails)

**Mais tout le reste fonctionne:**
- ✅ Authentification
- ✅ Gestion des patients
- ✅ Rendez-vous
- ✅ Résultats
- ✅ Factures
- ✅ Tableaux de bord

---

## 🎉 C'est Prêt!

Votre environnement de développement MedLab Maroc est maintenant configuré avec XAMPP et PHP 8.2!

**Prochaines étapes:**
1. Testez la connexion avec un compte patient
2. Explorez le tableau de bord
3. Commencez à développer de nouvelles fonctionnalités

**Besoin d'aide?** Consultez les autres fichiers de documentation:
- `IMPLEMENTATION_STATUS.md` - État du projet
- `IMPLEMENTATION_ROADMAP.md` - Feuille de route
- `QUICK_START.md` - Guide de démarrage rapide
