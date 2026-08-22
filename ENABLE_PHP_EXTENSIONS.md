# 🔧 Activer les Extensions PHP dans XAMPP

## Extension GD Manquante

L'installation nécessite l'extension GD pour la manipulation d'images.

---

## ✅ Solution Rapide

### Méthode 1: Activer l'Extension (Recommandé)

1. **Ouvrir le fichier php.ini**
   - Chemin: `C:\xampp\php\php.ini`
   - Ou via XAMPP Control Panel: Cliquez sur "Config" à côté de Apache → "PHP (php.ini)"

2. **Rechercher la ligne** (Ctrl+F):
   ```ini
   ;extension=gd
   ```

3. **Retirer le point-virgule** pour activer:
   ```ini
   extension=gd
   ```

4. **Sauvegarder le fichier**

5. **Redémarrer Apache** dans XAMPP Control Panel

6. **Vérifier** que l'extension est active:
   ```powershell
   php -m | findstr gd
   ```
   Vous devriez voir "gd" dans la liste.

---

### Méthode 2: Ignorer Temporairement (Alternative)

Si vous ne pouvez pas modifier php.ini maintenant:

```powershell
cd d:\LaboApp\backend
composer install --ignore-platform-req=ext-gd --ignore-platform-req=ext-pcntl --ignore-platform-req=ext-posix
```

**Note:** Cette méthode fonctionne mais certaines fonctionnalités d'images pourraient ne pas marcher.

---

## 📋 Extensions Recommandées pour MedLab

Ouvrez `C:\xampp\php\php.ini` et assurez-vous que ces extensions sont activées (sans `;` devant):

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

## 🔄 Après Activation

1. **Redémarrer Apache** dans XAMPP
2. **Réexécuter l'installation**:
   ```powershell
   cd d:\LaboApp\backend
   composer install
   ```

---

## ✅ Vérification

Pour vérifier toutes les extensions actives:

```powershell
php -m
```

Vous devriez voir:
- ✅ gd
- ✅ mysqli
- ✅ pdo_mysql
- ✅ mbstring
- ✅ openssl
- ✅ curl
- ✅ fileinfo
- ✅ zip

---

## 🎯 Script Automatique

Ou utilisez le script qui active automatiquement les bonnes extensions:

```powershell
cd d:\LaboApp
.\setup-xampp.ps1
```

Le script détectera les extensions manquantes et vous guidera.
