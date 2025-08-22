# 🚀 Quick Start Guide - PHP & Laravel Installation

## Step 1: Install XAMPP (Easiest Method)

1. **Download XAMPP** (I've opened the download page for you)
   - Go to: https://www.apachefriends.org/download.html
   - Download "XAMPP for Windows" (includes PHP 8.2)

2. **Install XAMPP**
   - Run the installer as Administrator
   - Install to `C:\xampp` (default location)
   - Make sure to check "Apache" and "MySQL" during installation

3. **Add PHP to PATH**
   - Press `Win + R`, type `sysdm.cpl`, press Enter
   - Click "Environment Variables"
   - Under "System Variables", find "Path" and click "Edit"
   - Click "New" and add: `C:\xampp\php`
   - Click "OK" on all dialogs

4. **Restart your terminal/PowerShell**

## Step 2: Verify Installation

Open a new PowerShell window and run:
```powershell
php --version
composer --version
```

## Step 3: Install Composer (if not already installed)

1. Go to: https://getcomposer.org/download/
2. Download and run "Composer-Setup.exe"
3. Follow the installation wizard

## Step 4: Set Up Laravel Project

1. **Navigate to your project directory:**
   ```powershell
   cd C:\Users\DELL\Downloads\portfolio-website
   ```

2. **Run the setup script:**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\install-php-laravel.ps1
   ```

3. **Or manually set up:**
   ```powershell
   cd laravel-api
   composer install
   copy .env.example .env
   php artisan key:generate
   ```

## Step 5: Configure Database

1. **Start XAMPP Control Panel**
   - Start Apache and MySQL services

2. **Create Database**
   - Open http://localhost/phpmyadmin
   - Create a new database named `portfolio_admin`

3. **Update .env file**
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=portfolio_admin
   DB_USERNAME=root
   DB_PASSWORD=
   ```

## Step 6: Run Migrations

```powershell
cd laravel-api
php artisan migrate
```

## Step 7: Start the Server

```powershell
php artisan serve
```

## Step 8: Test the API

Open a new terminal and run:
```powershell
curl http://localhost:8000/api/health
```

You should see:
```json
{"status":"healthy","timestamp":"2024-01-01T00:00:00.000000Z","version":"1.0.0"}
```

## Step 9: Access Admin Panel

1. **Start Next.js frontend:**
   ```powershell
   npm run dev
   ```

2. **Open admin panel:**
   - Go to: http://localhost:3000/admin

## 🎉 You're Done!

Your portfolio admin system is now running with:
- **Frontend**: http://localhost:3000/admin
- **Backend API**: http://localhost:8000

## 🔧 Troubleshooting

### PHP not found
- Make sure you added `C:\xampp\php` to PATH
- Restart your terminal after adding to PATH

### Composer not found
- Download from https://getcomposer.org/download/
- Run the installer as Administrator

### Database connection failed
- Make sure MySQL is running in XAMPP
- Check database credentials in `.env`
- Ensure database `portfolio_admin` exists

### CORS errors
- The API is configured for `http://localhost:3000`
- Make sure both servers are running

## 📞 Need Help?

1. Check the detailed guide: `INSTALLATION_GUIDE.md`
2. Look at Laravel logs: `laravel-api/storage/logs/laravel.log`
3. Enable debug mode: Set `APP_DEBUG=true` in `.env`

---

**Happy coding! 🚀** 