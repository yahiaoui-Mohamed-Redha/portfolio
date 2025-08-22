#!/bin/bash

# Laravel API Setup Script
# This script sets up the Laravel API backend for the portfolio admin

echo "🚀 Setting up Laravel API for Portfolio Admin..."

# Check if PHP is installed
if ! command -v php &> /dev/null; then
    echo "❌ PHP is not installed. Please install PHP 8.1 or higher."
    exit 1
fi

# Check if Composer is installed
if ! command -v composer &> /dev/null; then
    echo "❌ Composer is not installed. Please install Composer."
    exit 1
fi

# Check PHP version
PHP_VERSION=$(php -r "echo PHP_VERSION;")
echo "✅ PHP version: $PHP_VERSION"

# Install dependencies
echo "📦 Installing dependencies..."
composer install

# Copy environment file
if [ ! -f .env ]; then
    echo "📋 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created"
else
    echo "✅ .env file already exists"
fi

# Generate application key
echo "🔑 Generating application key..."
php artisan key:generate

# Create database if it doesn't exist
echo "🗄️  Setting up database..."
DB_NAME=$(grep DB_DATABASE .env | cut -d '=' -f2)
if [ -z "$DB_NAME" ]; then
    DB_NAME="portfolio_admin"
    echo "DB_DATABASE=$DB_NAME" >> .env
fi

# Check if MySQL is available
if command -v mysql &> /dev/null; then
    echo "Creating database '$DB_NAME' if it doesn't exist..."
    mysql -u root -e "CREATE DATABASE IF NOT EXISTS $DB_NAME;" 2>/dev/null || echo "⚠️  Could not create database. Please create it manually."
fi

# Run migrations
echo "🔄 Running database migrations..."
php artisan migrate --force

# Create storage link
echo "🔗 Creating storage link..."
php artisan storage:link

# Set permissions
echo "🔐 Setting permissions..."
chmod -R 775 storage bootstrap/cache

# Install Laravel Sail (optional)
read -p "🤔 Do you want to install Laravel Sail for Docker development? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🐳 Installing Laravel Sail..."
    composer require laravel/sail --dev
    php artisan sail:install
    echo "✅ Laravel Sail installed"
fi

echo ""
echo "🎉 Laravel API setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Configure your database settings in .env file"
echo "2. Start the development server: php artisan serve"
echo "3. The API will be available at http://localhost:8000"
echo ""
echo "🔧 API Endpoints:"
echo "   - GET  /api/admin/contacts - List contact messages"
echo "   - GET  /api/admin/contacts/stats - Get statistics"
echo "   - POST /api/contact - Submit contact form"
echo ""
echo "🌐 CORS is configured for:"
echo "   - http://localhost:3000 (Next.js dev server)"
echo "   - http://127.0.0.1:3000"
echo ""
echo "💡 To start the server:"
echo "   php artisan serve"
echo ""
echo "💡 To use with Docker (if Sail is installed):"
echo "   ./vendor/bin/sail up" 