# Portfolio Website with Admin Panel

A modern portfolio website built with Next.js frontend and Laravel API backend, featuring a comprehensive admin panel for managing contact messages.

## 🚀 Features

### Frontend (Next.js)
- **Modern UI/UX**: Beautiful, responsive design with dark/light theme support
- **Multi-language Support**: Internationalization with Arabic, English, and French
- **Interactive Components**: Smooth animations and transitions
- **Contact Form**: Integrated contact form with validation
- **Admin Panel**: Secure admin interface for message management
- **Real-time Updates**: Live statistics and message management
- **Search & Filter**: Advanced search and filtering capabilities

### Backend (Laravel API)
- **RESTful API**: Clean, well-structured API endpoints
- **Contact Management**: Full CRUD operations for contact messages
- **Statistics**: Real-time message statistics and analytics
- **Security**: Input validation, CORS protection, and authentication ready
- **Database**: MySQL/PostgreSQL support with migrations
- **Pagination**: Efficient data pagination for large datasets

## 📁 Project Structure

```
portfolio-website/
├── app/                          # Next.js app directory
│   ├── admin/                    # Admin panel pages
│   ├── api/                      # Next.js API routes
│   └── globals.css              # Global styles
├── components/                   # React components
│   ├── ui/                      # Reusable UI components
│   └── ...                      # Feature components
├── lib/                         # Utilities and services
├── laravel-api/                 # Laravel backend
│   ├── app/
│   │   ├── Http/Controllers/    # API controllers
│   │   └── Models/              # Eloquent models
│   ├── database/migrations/     # Database migrations
│   ├── routes/api.php           # API routes
│   └── config/cors.php          # CORS configuration
└── public/                      # Static assets
```

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - Modern UI components
- **Lucide React** - Beautiful icons
- **Framer Motion** - Animation library

### Backend
- **Laravel 10** - PHP framework
- **MySQL/PostgreSQL** - Database
- **Eloquent ORM** - Database abstraction
- **Laravel Sanctum** - API authentication
- **Carbon** - Date/time manipulation

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/pnpm
- PHP 8.1+ and Composer
- MySQL/PostgreSQL database
- Git

### Frontend Setup

1. **Install dependencies:**
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   Add your Laravel API URL:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Backend Setup

1. **Navigate to Laravel directory:**
   ```bash
   cd laravel-api
   ```

2. **Run the setup script:**
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

3. **Or manually set up:**
   ```bash
   composer install
   cp .env.example .env
   php artisan key:generate
   php artisan migrate
   php artisan serve
   ```

4. **Configure database in `.env`:**
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=portfolio_admin
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```

## 📚 API Documentation

### Authentication Endpoints
```
POST /api/auth/login     - Admin login
POST /api/auth/logout    - Admin logout
```

### Contact Management
```
GET    /api/admin/contacts           - List all messages (paginated)
GET    /api/admin/contacts/stats     - Get message statistics
GET    /api/admin/contacts/{id}      - Get specific message
PATCH  /api/admin/contacts/{id}/read - Mark message as read
DELETE /api/admin/contacts/{id}      - Delete message
```

### Public Endpoints
```
POST /api/contact        - Submit contact form
```

### Query Parameters
- `unread=true` - Filter unread messages only
- `date_from=YYYY-MM-DD` - Filter from date
- `date_to=YYYY-MM-DD` - Filter to date
- `page=1` - Pagination page number

## 🔐 Admin Panel

### Access
Navigate to `/admin` to access the admin panel.

### Features
- **Dashboard**: Real-time statistics and overview
- **Message Management**: View, read, and delete contact messages
- **Search & Filter**: Find specific messages quickly
- **Responsive Design**: Works on all devices
- **Authentication**: Secure login system (demo mode available)

### Demo Mode
The admin panel includes a demo mode that works without the Laravel backend, using localStorage for data persistence.

## 🎨 Customization

### Styling
- Modify `tailwind.config.ts` for theme customization
- Update `app/globals.css` for global styles
- Customize components in `components/ui/`

### Content
- Update project data in `lib/project-data.ts`
- Modify translations in `lib/translations.ts`
- Add new sections in `components/`

### API Integration
- Update API endpoints in `lib/api-service.ts`
- Modify CORS settings in `laravel-api/config/cors.php`
- Add new API routes in `laravel-api/routes/api.php`

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Connect your repository to Vercel or Netlify
2. Set environment variables:
   - `NEXT_PUBLIC_API_URL` - Your production API URL
3. Deploy automatically on push

### Backend (Shared Hosting/VPS)
1. Upload Laravel files to your server
2. Configure web server (Apache/Nginx)
3. Set up database and run migrations
4. Configure environment variables
5. Set proper file permissions

### Environment Variables
```env
# Frontend
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api

# Backend
APP_ENV=production
APP_DEBUG=false
DB_CONNECTION=mysql
DB_HOST=your-db-host
DB_DATABASE=your-db-name
DB_USERNAME=your-db-user
DB_PASSWORD=your-db-password
```

## 🧪 Testing

### Frontend
```bash
npm run test
npm run test:e2e
```

### Backend
```bash
cd laravel-api
php artisan test
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Review the documentation
3. Create a new issue with detailed information

## 🔄 Updates

Stay updated with the latest changes:
- Follow the repository
- Check the releases page
- Review the changelog

---

**Built with ❤️ using Next.js and Laravel** 