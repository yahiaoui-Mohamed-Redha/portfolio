<?php

/**
 * Environment Setup Script for Laravel API
 * This script helps you create a .env file with proper Gmail SMTP configuration
 */

echo "=== Laravel API Environment Setup ===\n\n";

// Check if .env file already exists
if (file_exists('.env')) {
    echo "⚠️  .env file already exists!\n";
    echo "Do you want to overwrite it? (y/N): ";
    $handle = fopen("php://stdin", "r");
    $line = fgets($handle);
    fclose($handle);
    
    if (trim(strtolower($line)) !== 'y') {
        echo "Setup cancelled.\n";
        exit(0);
    }
}

echo "Please provide your Gmail configuration:\n\n";

// Get Gmail username
echo "Enter your Gmail address: ";
$handle = fopen("php://stdin", "r");
$gmailUsername = trim(fgets($handle));
fclose($handle);

// Validate email
if (!filter_var($gmailUsername, FILTER_VALIDATE_EMAIL)) {
    echo "❌ Invalid email address!\n";
    exit(1);
}

// Get Gmail app password
echo "Enter your Gmail App Password (16 characters): ";
$handle = fopen("php://stdin", "r");
$gmailPassword = trim(fgets($handle));
fclose($handle);

// Remove spaces from app password
$gmailPassword = str_replace(' ', '', $gmailPassword);

if (strlen($gmailPassword) !== 16) {
    echo "❌ App password should be 16 characters long!\n";
    echo "To get an app password:\n";
    echo "1. Go to Google Account Settings\n";
    echo "2. Security → 2-Step Verification → App passwords\n";
    echo "3. Generate password for 'Mail'\n";
    exit(1);
}

// Create .env content
$envContent = <<<ENV
APP_NAME="Portfolio Website"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

LOG_CHANNEL=stack
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=debug

DB_CONNECTION=sqlite
DB_DATABASE=database/database.sqlite

BROADCAST_DRIVER=log
CACHE_DRIVER=file
FILESYSTEM_DISK=local
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

MEMCACHED_HOST=127.0.0.1

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME={$gmailUsername}
MAIL_PASSWORD={$gmailPassword}
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS={$gmailUsername}
MAIL_FROM_NAME="Portfolio Website"

AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=
AWS_USE_PATH_STYLE_ENDPOINT=false

PUSHER_APP_ID=
PUSHER_APP_KEY=
PUSHER_APP_SECRET=
PUSHER_HOST=
PUSHER_PORT=443
PUSHER_SCHEME=https
PUSHER_APP_CLUSTER=mt1

VITE_APP_NAME="Portfolio Website"
VITE_PUSHER_APP_KEY=""
VITE_PUSHER_HOST=""
VITE_PUSHER_PORT=""
VITE_PUSHER_SCHEME=""
VITE_PUSHER_APP_CLUSTER=""

# Gmail SMTP Configuration for PHPMailer
GMAIL_USERNAME={$gmailUsername}
GMAIL_APP_PASSWORD={$gmailPassword}
ENV;

// Write .env file
if (file_put_contents('.env', $envContent)) {
    echo "\n✅ .env file created successfully!\n\n";
    echo "Next steps:\n";
    echo "1. Generate Laravel app key: php artisan key:generate\n";
    echo "2. Test Gmail SMTP: curl http://127.0.0.1:8000/api/test-email\n";
    echo "3. Test mock email: curl http://127.0.0.1:8000/api/test-email-mock\n\n";
    
    echo "Configuration summary:\n";
    echo "- Gmail Username: {$gmailUsername}\n";
    echo "- App Password: " . str_repeat('*', 16) . "\n";
    echo "- SMTP Host: smtp.gmail.com\n";
    echo "- SMTP Port: 587\n";
    echo "- Encryption: TLS\n\n";
    
    echo "If you get authentication errors, make sure:\n";
    echo "1. 2-Factor Authentication is enabled on your Gmail account\n";
    echo "2. You're using an App Password, not your regular password\n";
    echo "3. The App Password was generated for 'Mail' application\n";
    
} else {
    echo "❌ Failed to create .env file!\n";
    echo "Make sure you have write permissions in the current directory.\n";
    exit(1);
} 