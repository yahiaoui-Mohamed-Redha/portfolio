# Simple PHP API for Portfolio Admin

This is a lightweight PHP API server that provides the same functionality as the Laravel API but with minimal setup requirements.

## 🚀 Quick Setup

### Prerequisites
- XAMPP (already installed at `C:\xampp2`)
- MySQL running
- PHP 8.1+ (already available)

### Installation Steps

1. **Copy the simple-api folder to your XAMPP htdocs:**
   ```bash
   # Copy the simple-api folder to C:\xampp2\htdocs\
   xcopy simple-api C:\xampp2\htdocs\simple-api /E /I
   ```

2. **Start XAMPP services:**
   - Open XAMPP Control Panel
   - Start Apache and MySQL services

3. **Access the API:**
   - Health check: http://localhost/simple-api/api/health
   - Admin contacts: http://localhost/simple-api/api/admin/contacts
   - Stats: http://localhost/simple-api/api/admin/contacts/stats

## 🔧 Configuration

The API automatically:
- Creates the `portfolio_admin` database if it doesn't exist
- Creates the `contacts` table with proper structure
- Handles CORS for `http://localhost:3000` (Next.js frontend)

## 📡 API Endpoints

### Health Check
```
GET /api/health
```

### Contact Management
```
GET    /api/admin/contacts           - List all messages (with pagination)
GET    /api/admin/contacts/stats     - Get message statistics
GET    /api/admin/contacts/{id}      - Get specific message
PATCH  /api/admin/contacts/{id}/read - Mark message as read
DELETE /api/admin/contacts/{id}      - Delete message
```

### Public Contact Form
```
POST /api/contact                    - Submit new contact message
```

## 🔗 Frontend Integration

Update your Next.js frontend to use the new API URL:

```env
# In your .env.local file
NEXT_PUBLIC_API_URL=http://localhost/simple-api/api
```

## 🧪 Testing

Test the API endpoints:

```bash
# Health check
curl http://localhost/simple-api/api/health

# Get contacts
curl http://localhost/simple-api/api/admin/contacts

# Get stats
curl http://localhost/simple-api/api/admin/contacts/stats
```

## 🎉 You're Done!

Your portfolio admin system is now running with:
- **Frontend**: http://localhost:3000/admin (Next.js)
- **Backend**: http://localhost/simple-api/api (PHP API)

## 🔧 Troubleshooting

### Database Connection Issues
- Make sure MySQL is running in XAMPP
- Check that the database credentials are correct
- The API will automatically create the database and table

### CORS Issues
- The API is configured for `http://localhost:3000`
- Make sure both servers are running

### File Permissions
- Ensure the simple-api folder is readable by Apache
- Check XAMPP error logs if needed

---

**This simple API provides the same functionality as Laravel but with much easier setup!** 🚀 