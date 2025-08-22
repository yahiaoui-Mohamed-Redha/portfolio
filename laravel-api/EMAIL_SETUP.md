# Email Setup Guide

## Current Issues & Solutions

### Issue 1: Simple Mail Test Fails
**Error**: `mail(): Failed to connect to mailserver at "localhost" port 25`

**Solution**: The PHP `mail()` function requires a local mail server. You have several options:

#### Option A: Use XAMPP Mercury (Local Development)
1. **Start XAMPP Control Panel**
2. **Start Mercury Mail Server** (click "Start" next to Mercury)
3. **Configure Mercury**:
   - Click "Config" next to Mercury
   - Set your domain name (e.g., `localhost`)
   - Ensure SMTP is enabled on port 25
4. **Test**: `GET http://127.0.0.1:8000/api/test-mail-simple`

#### Option B: Use Mock Email (Immediate Testing)
For testing without mail server setup:
```
GET http://127.0.0.1:8000/api/test-email-mock
```

### Issue 2: Gmail SMTP Authentication Fails
**Error**: `SMTP Error: Could not authenticate`

**Solution**: Gmail requires 2-Factor Authentication and App Password

## Complete Gmail SMTP Setup

### Step 1: Enable 2-Factor Authentication
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Click "Security" in the left sidebar
3. Under "Signing in to Google", click "2-Step Verification"
4. Follow the setup process

### Step 2: Generate App Password
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Click "Security" → "2-Step Verification"
3. Scroll down and click "App passwords"
4. Select "Mail" as the app and "Other" as device
5. Click "Generate"
6. Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

### Step 3: Create .env File
Create a `.env` file in the `laravel-api` directory with:

```env
APP_NAME="Portfolio Website"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

# Database
DB_CONNECTION=sqlite
DB_DATABASE=database/database.sqlite

# Gmail SMTP Configuration
GMAIL_USERNAME=your-actual-email@gmail.com
GMAIL_APP_PASSWORD=your-16-digit-app-password

# Laravel Mail Configuration
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-actual-email@gmail.com
MAIL_PASSWORD=your-16-digit-app-password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=your-actual-email@gmail.com
MAIL_FROM_NAME="Portfolio Website"
```

### Step 4: Test Gmail SMTP
```
GET http://127.0.0.1:8000/api/test-email
```

## Alternative Solutions

### Solution 3: XAMPP Mercury Setup (Local Development)
1. **Start Mercury** in XAMPP Control Panel
2. **Configure Mercury**:
   - Click "Config" next to Mercury
   - Set domain name to `localhost`
   - Configure SMTP settings
3. **Test**: `GET http://127.0.0.1:8000/api/test-email-alt`

### Solution 4: External SMTP Services

#### Mailgun
```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailgun.org
MAIL_PORT=587
MAIL_USERNAME=your-mailgun-username
MAIL_PASSWORD=your-mailgun-password
MAIL_ENCRYPTION=tls
```

#### SendGrid
```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.sendgrid.net
MAIL_PORT=587
MAIL_USERNAME=apikey
MAIL_PASSWORD=your-sendgrid-api-key
MAIL_ENCRYPTION=tls
```

## Available Test Endpoints

1. **Mock Email**: `/api/test-email-mock` (works immediately)
2. **Gmail SMTP**: `/api/test-email` (requires Gmail setup)
3. **Multiple Configs**: `/api/test-email-alt` (tests various options)
4. **Simple Mail**: `/api/test-mail-simple` (requires local mail server)

## Troubleshooting

### Gmail Issues
- **"Could not authenticate"**: Check that 2FA is enabled and app password is correct
- **"Username and Password not accepted"**: Use app password, not regular password
- **"Less secure app access"**: This feature is deprecated, use app passwords instead

### Local Mail Server Issues
- **Port 25 blocked**: Try port 587 or 465
- **Mercury not starting**: Check if another service is using the port
- **Firewall blocking**: Allow the mail server through Windows Firewall

### General Issues
- **"Connection timeout"**: Check internet connection and firewall settings
- **"SSL/TLS error"**: Ensure `MAIL_ENCRYPTION=tls` is set
- **"Invalid credentials"**: Double-check username and password

## For Production
Use a reliable email service like:
- SendGrid (recommended)
- Mailgun
- Amazon SES
- Gmail SMTP (with app password)

## Quick Test Commands
```bash
# Test mock email (always works)
curl http://127.0.0.1:8000/api/test-email-mock

# Test Gmail SMTP (requires setup)
curl http://127.0.0.1:8000/api/test-email

# Test multiple configurations
curl http://127.0.0.1:8000/api/test-email-alt

# Test simple mail (requires local server)
curl http://127.0.0.1:8000/api/test-mail-simple
``` 