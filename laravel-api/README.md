# Laravel API Backend for Portfolio Admin

This is the Laravel API backend for the portfolio website admin panel. It provides endpoints for managing contact messages.

## Features

- Contact message management (CRUD operations)
- Message statistics
- Mark messages as read/unread
- IP address tracking
- Pagination support
- CORS configuration for Next.js frontend

## Setup Instructions

### Prerequisites

- PHP 8.1 or higher
- Composer
- MySQL/PostgreSQL database
- Laravel Sail (optional, for Docker setup)

### Installation

1. **Clone or navigate to the Laravel API directory:**
   ```bash
   cd laravel-api
   ```

2. **Install dependencies:**
   ```bash
   composer install
   ```

3. **Copy environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Generate application key:**
   ```bash
   php artisan key:generate
   ```

5. **Configure database in `.env`:**
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=portfolio_admin
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```

6. **Run database migrations:**
   ```bash
   php artisan migrate
   ```

7. **Start the development server:**
   ```bash
   php artisan serve
   ```

The API will be available at `http://localhost:8000`

## API Endpoints

### Contact Messages

- `GET /api/admin/contacts` - List all contact messages (with pagination)
- `GET /api/admin/contacts/stats` - Get message statistics
- `GET /api/admin/contacts/{id}` - Get specific message details
- `PATCH /api/admin/contacts/{id}/read` - Mark message as read
- `DELETE /api/admin/contacts/{id}` - Delete message

### Public Contact Form

- `POST /api/contact` - Submit new contact message

### Query Parameters

- `unread=true` - Filter unread messages only
- `date_from=YYYY-MM-DD` - Filter messages from specific date
- `date_to=YYYY-MM-DD` - Filter messages until specific date

## Database Schema

### Contacts Table

- `id` - Primary key
- `name` - Contact person's name
- `email` - Contact email address
- `message` - Contact message content
- `ip_address` - IP address of the sender
- `read_at` - Timestamp when message was read (nullable)
- `created_at` - Message creation timestamp
- `updated_at` - Last update timestamp

## CORS Configuration

The API is configured to allow requests from:
- `http://localhost:3000` (Next.js development server)
- `http://127.0.0.1:3000`

## Development

### Using Laravel Sail (Docker)

If you prefer using Docker:

```bash
# Install Laravel Sail
composer require laravel/sail --dev

# Start the application
./vendor/bin/sail up

# Run migrations
./vendor/bin/sail artisan migrate
```

### Testing

```bash
# Run tests
php artisan test

# Run with Sail
./vendor/bin/sail test
```

## Security

- Input validation on all endpoints
- SQL injection protection through Eloquent ORM
- XSS protection through proper output encoding
- CORS configuration to restrict origins

## Production Deployment

1. Set `APP_ENV=production` in `.env`
2. Set `APP_DEBUG=false` in `.env`
3. Configure proper database credentials
4. Set up proper CORS origins for your domain
5. Configure web server (Apache/Nginx) to serve the application
6. Set up SSL certificate for HTTPS

## Troubleshooting

### Common Issues

1. **CORS errors**: Ensure your frontend URL is in the `allowed_origins` array in `config/cors.php`
2. **Database connection**: Verify database credentials and ensure the database exists
3. **Permission errors**: Ensure storage and bootstrap/cache directories are writable

### Logs

Check Laravel logs at `storage/logs/laravel.log` for detailed error information. 