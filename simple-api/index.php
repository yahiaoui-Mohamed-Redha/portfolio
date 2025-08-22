<?php
header('Content-Type: application/json');

// Allow CORS for localhost variations
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (strpos($origin, 'localhost') !== false || strpos($origin, '127.0.0.1') !== false) {
    header('Access-Control-Allow-Origin: ' . $origin);
}
header('Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database configuration
$host = 'localhost';
$dbname = 'portfolio_admin';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    // If database doesn't exist, create it
    try {
        $pdo = new PDO("mysql:host=$host;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        // Create database
        $pdo->exec("CREATE DATABASE IF NOT EXISTS $dbname");
        $pdo->exec("USE $dbname");
        
        // Create contacts table
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS contacts (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL,
                message TEXT NOT NULL,
                ip_address VARCHAR(45),
                read_at TIMESTAMP NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        ");
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
        exit();
    }
}

// Get request path
$request_uri = $_SERVER['REQUEST_URI'];
$path = parse_url($request_uri, PHP_URL_PATH);

// Remove the base path from the URL
$base_path = '/simple-api';
if (strpos($path, $base_path) === 0) {
    $path = substr($path, strlen($base_path));
}

// Get request method
$method = $_SERVER['REQUEST_METHOD'];

// Get request body
$input = json_decode(file_get_contents('php://input'), true);

// Route handling
switch ($path) {
    case '/api/health':
        echo json_encode([
            'status' => 'healthy',
            'timestamp' => date('c'),
            'version' => '1.0.0'
        ]);
        break;
        
    case '/api/admin/contacts':
        if ($method === 'GET') {
            $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
            $per_page = 20;
            $offset = ($page - 1) * $per_page;
            
            $where_clause = '';
            $params = [];
            
            if (isset($_GET['unread']) && $_GET['unread'] === 'true') {
                $where_clause = 'WHERE read_at IS NULL';
            }
            
            // Get total count
            $count_sql = "SELECT COUNT(*) FROM contacts $where_clause";
            $count_stmt = $pdo->prepare($count_sql);
            $count_stmt->execute($params);
            $total = $count_stmt->fetchColumn();
            
            // Get contacts
            $sql = "SELECT * FROM contacts $where_clause ORDER BY created_at DESC LIMIT $per_page OFFSET $offset";
            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            $contacts = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'data' => [
                    'data' => $contacts,
                    'current_page' => $page,
                    'last_page' => ceil($total / $per_page),
                    'per_page' => $per_page,
                    'total' => $total
                ]
            ]);
        }
        break;
        
    case '/api/admin/contacts/stats':
        if ($method === 'GET') {
            $stats_sql = "
                SELECT 
                    COUNT(*) as total,
                    COUNT(CASE WHEN read_at IS NULL THEN 1 END) as unread,
                    COUNT(CASE WHEN DATE(created_at) = CURDATE() THEN 1 END) as today,
                    COUNT(CASE WHEN created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY) THEN 1 END) as this_week
                FROM contacts
            ";
            $stmt = $pdo->prepare($stats_sql);
            $stmt->execute();
            $stats = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'data' => $stats
            ]);
        }
        break;
        
    case '/api/contact':
        if ($method === 'POST') {
            if (!isset($input['name']) || !isset($input['email']) || !isset($input['message'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Missing required fields']);
                break;
            }
            
            $stmt = $pdo->prepare("
                INSERT INTO contacts (name, email, message, ip_address) 
                VALUES (?, ?, ?, ?)
            ");
            $stmt->execute([
                $input['name'],
                $input['email'],
                $input['message'],
                $_SERVER['REMOTE_ADDR'] ?? null
            ]);
            
            $id = $pdo->lastInsertId();
            
            $stmt = $pdo->prepare("SELECT * FROM contacts WHERE id = ?");
            $stmt->execute([$id]);
            $contact = $stmt->fetch(PDO::FETCH_ASSOC);
            
            http_response_code(201);
            echo json_encode([
                'success' => true,
                'message' => 'Message sent successfully',
                'data' => $contact
            ]);
        }
        break;
        
    default:
        // Handle dynamic routes for individual contacts
        if (preg_match('/^\/api\/admin\/contacts\/(\d+)$/', $path, $matches)) {
            $id = $matches[1];
            
            if ($method === 'GET') {
                $stmt = $pdo->prepare("SELECT * FROM contacts WHERE id = ?");
                $stmt->execute([$id]);
                $contact = $stmt->fetch(PDO::FETCH_ASSOC);
                
                if ($contact) {
                    echo json_encode([
                        'success' => true,
                        'data' => $contact
                    ]);
                } else {
                    http_response_code(404);
                    echo json_encode(['error' => 'Contact not found']);
                }
            } elseif ($method === 'DELETE') {
                $stmt = $pdo->prepare("DELETE FROM contacts WHERE id = ?");
                $stmt->execute([$id]);
                
                echo json_encode([
                    'success' => true,
                    'message' => 'Message deleted successfully'
                ]);
            }
        } elseif (preg_match('/^\/api\/admin\/contacts\/(\d+)\/read$/', $path, $matches)) {
            if ($method === 'PATCH') {
                $id = $matches[1];
                
                $stmt = $pdo->prepare("UPDATE contacts SET read_at = NOW() WHERE id = ? AND read_at IS NULL");
                $stmt->execute([$id]);
                
                $stmt = $pdo->prepare("SELECT * FROM contacts WHERE id = ?");
                $stmt->execute([$id]);
                $contact = $stmt->fetch(PDO::FETCH_ASSOC);
                
                echo json_encode([
                    'success' => true,
                    'message' => 'Message marked as read',
                    'data' => $contact
                ]);
            }
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Endpoint not found', 'path' => $path]);
        }
        break;
}
?> 