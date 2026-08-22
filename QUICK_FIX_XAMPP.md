# ⚡ Correction Rapide XAMPP - Extensions PHP

## 🎯 Problème

Composer ne peut pas installer les dépendances car des extensions PHP sont manquantes.

---

## ✅ Solution en 3 Minutes

### Étape 1: Ouvrir php.ini

**Option A:** Via XAMPP Control Panel
1. Ouvrez XAMPP Control Panel
2. Cliquez sur "Config" à côté de "Apache"
3. Sélectionnez "PHP (php.ini)"

**Option B:** Directement
- Ouvrez: `C:\xampp\php\php.ini` avec un éditeur de texte

---

### Étape 2: Activer les Extensions

Recherchez (Ctrl+F) et **retirez le `;`** devant ces lignes:

```ini
;extension=gd          →  extension=gd
;extension=zip         →  extension=zip
;extension=intl        →  extension=intl
;extension=exif        →  extension=exif
```

**Avant:**
```ini
;extension=gd
;extension=zip
;extension=intl
;extension=exif
```

**Après:**
```ini
extension=gd
extension=zip
extension=intl
extension=exif
```

---

### Étape 3: Redémarrer Apache

1. Dans XAMPP Control Panel
2. Cliquez sur "Stop" pour Apache
3. Attendez 2 secondes
4. Cliquez sur "Start"

---

### Étape 4: Vérifier

```powershell
php -m
```

Vous devriez voir dans la liste:
- ✅ gd
- ✅ zip
- ✅ intl
- ✅ exif

---

### Étape 5: Réinstaller

```powershell
cd d:\LaboApp\backend
composer install
```

---

## 🚀 Ou Utilisez le Script Automatique

Si les extensions sont maintenant activées:

```powershell
cd d:\LaboApp
.\setup-xampp.ps1
```

---

## ⚠️ Si Vous Ne Pouvez Pas Modifier php.ini

Utilisez cette commande qui ignore toutes les vérifications:

```powershell
cd d:\LaboApp\backend
composer install --ignore-platform-reqs
```

**Note:** Cela fonctionnera mais certaines fonctionnalités pourraient ne pas marcher (export Excel, génération PDF, etc.)

---

## 📋 Liste Complète des Extensions Recommandées

Dans `C:\xampp\php\php.ini`, activez (retirez `;`):

```ini
extension=curl
extension=fileinfo
extension=gd
extension=intl
extension=mbstring
extension=exif
extension=mysqli
extension=openssl
extension=pdo_mysql
extension=zip
```

---

## ✅ Après Installation Réussie

Continuez avec:

```powershell
# 1. Copier .env
copy .env.example .env

# 2. Générer la clé
php artisan key:generate

# 3. Créer la base de données 'medlab' dans phpMyAdmin
# http://localhost/phpmyadmin

# 4. Exécuter les migrations
php artisan migrate

# 5. Remplir la base
php artisan db:seed

# 6. Démarrer le serveur
php artisan serve
```

---

**Temps estimé: 3 minutes** ⏱️
