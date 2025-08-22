<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Admin\ContactController;
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Health check endpoint
Route::get('/health', function () {
    return response()->json([
        'status' => 'healthy',
        'timestamp' => now()->toISOString(),
        'version' => '1.0.0'
    ]);
});

// Test PHPMailer endpoint
Route::get('/test-email', function () {
    try {
        // Check if Gmail credentials are configured
        $gmailUsername = env('GMAIL_USERNAME');
        $gmailPassword = env('GMAIL_APP_PASSWORD');
        
        if (!$gmailUsername || $gmailUsername === 'your-email@gmail.com' || !$gmailPassword || $gmailPassword === 'your-app-password') {
            return response()->json([
                'success' => false,
                'message' => 'Gmail credentials not configured',
                'error' => 'Please configure GMAIL_USERNAME and GMAIL_APP_PASSWORD in your .env file',
                'setup_instructions' => [
                    '1. Enable 2-Factor Authentication on your Gmail account',
                    '2. Generate an App Password: Google Account Settings → Security → 2-Step Verification → App passwords',
                    '3. Create a .env file in the laravel-api directory with:',
                    '   GMAIL_USERNAME=your-actual-email@gmail.com',
                    '   GMAIL_APP_PASSWORD=your-16-digit-app-password'
                ]
            ], 400);
        }

        $mail = new PHPMailer(true);

        // Use Gmail SMTP for testing (more reliable than local XAMPP)
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->Port = 587;
        $mail->SMTPAuth = true;
        $mail->SMTPSecure = 'tls';
        
        // Use configured credentials
        $mail->Username = $gmailUsername;
        $mail->Password = $gmailPassword;

        // Recipients
        $mail->setFrom($gmailUsername, 'Portfolio Website');
        $mail->addAddress('mohamedredha0711@gmail.com', 'Mohamed Redha');

        // Content
        $mail->isHTML(true);
        $mail->Subject = 'PHPMailer Test - Portfolio Website';
        $mail->Body = '
        <h2>PHPMailer Test Successful!</h2>
        <p>This is a test email sent from your Laravel portfolio website using PHPMailer.</p>
        <p><strong>Timestamp:</strong> ' . now() . '</p>
        <p><strong>From:</strong> ' . $gmailUsername . '</p>
        <hr>
        <p style="color: #666; font-size: 12px;">This email confirms that your PHPMailer configuration is working correctly.</p>
        ';
        $mail->AltBody = 'PHPMailer Test Successful! This is a test email sent from your Laravel portfolio website.';

        $mail->send();
        
        return response()->json([
            'success' => true,
            'message' => 'Test email sent successfully to mohamedredha0711@gmail.com',
            'timestamp' => now()->toISOString()
        ]);

    } catch (Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Failed to send test email',
            'error' => $mail->ErrorInfo ?? $e->getMessage(),
            'note' => 'Please check your Gmail credentials and ensure 2FA is enabled with app password'
        ], 500);
    }
});

// Alternative test email endpoint with multiple configurations
Route::get('/test-email-alt', function () {
    try {
        $mail = new PHPMailer(true);
        
        // Try different configurations
        $configs = [
            [
                'name' => 'XAMPP Mercury (Port 25)',
                'method' => 'smtp',
                'host' => 'localhost',
                'port' => 25,
                'auth' => false,
                'tls' => false
            ],
            [
                'name' => 'XAMPP Mercury (Port 465)',
                'method' => 'smtp',
                'host' => 'localhost',
                'port' => 465,
                'auth' => false,
                'tls' => true
            ],
            [
                'name' => 'XAMPP Mercury (Port 587)',
                'method' => 'smtp',
                'host' => 'localhost',
                'port' => 587,
                'auth' => false,
                'tls' => true
            ],
            [
                'name' => 'Direct Mail',
                'method' => 'mail',
                'host' => null,
                'port' => null,
                'auth' => null,
                'tls' => null
            ]
        ];
        
        $success = false;
        $lastError = '';
        
        foreach ($configs as $config) {
            try {
                $mail = new PHPMailer(true);
                
                if ($config['method'] === 'smtp') {
                    $mail->isSMTP();
                    $mail->Host = $config['host'];
                    $mail->Port = $config['port'];
                    $mail->SMTPAuth = $config['auth'];
                    $mail->SMTPAutoTLS = $config['tls'];
                } else {
                    $mail->isMail();
                }
                
                // Recipients
                $mail->setFrom('noreply@localhost', 'Portfolio Website');
                $mail->addAddress('mohamedredha0711@gmail.com', 'Mohamed Redha');
                
                // Content
                $mail->isHTML(true);
                $mail->Subject = 'PHPMailer Test - ' . $config['name'];
                $mail->Body = '
                <h2>PHPMailer Test Successful!</h2>
                <p>This is a test email sent from your Laravel portfolio website using PHPMailer.</p>
                <p><strong>Configuration:</strong> ' . $config['name'] . '</p>
                <p><strong>Timestamp:</strong> ' . now() . '</p>
                <hr>
                <p style="color: #666; font-size: 12px;">This email confirms that your PHPMailer configuration is working correctly.</p>
                ';
                $mail->AltBody = 'PHPMailer Test Successful! Configuration: ' . $config['name'];
                
                $mail->send();
                $success = true;
                $workingConfig = $config['name'];
                break;
                
            } catch (Exception $e) {
                $lastError = $config['name'] . ': ' . $e->getMessage();
                continue;
            }
        }
        
        if ($success) {
            return response()->json([
                'success' => true,
                'message' => 'Test email sent successfully using: ' . $workingConfig,
                'timestamp' => now()->toISOString()
            ]);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'All mail configurations failed',
                'errors' => $lastError
            ], 500);
        }
        
    } catch (Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Failed to send test email',
            'error' => $e->getMessage()
        ], 500);
    }
});

// Simple mail test using PHP's built-in mail() function
Route::get('/test-mail-simple', function () {
    try {
        $to = 'mohamedredha0711@gmail.com';
        $subject = 'Simple Mail Test - Portfolio Website';
        $message = '
        <html>
        <head>
            <title>Simple Mail Test</title>
        </head>
        <body>
            <h2>Simple Mail Test Successful!</h2>
            <p>This is a test email sent using PHP\'s built-in mail() function.</p>
            <p><strong>Timestamp:</strong> ' . now() . '</p>
            <hr>
            <p style="color: #666; font-size: 12px;">This confirms that basic mail functionality is working.</p>
        </body>
        </html>
        ';
        
        $headers = array(
            'MIME-Version: 1.0',
            'Content-type: text/html; charset=UTF-8',
            'From: Portfolio Website <noreply@localhost>',
            'Reply-To: noreply@localhost',
            'X-Mailer: PHP/' . phpversion()
        );
        
        $result = mail($to, $subject, $message, implode("\r\n", $headers));
        
        if ($result) {
            return response()->json([
                'success' => true,
                'message' => 'Simple mail test sent successfully to mohamedredha0711@gmail.com',
                'method' => 'PHP mail() function',
                'timestamp' => now()->toISOString()
            ]);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Simple mail test failed',
                'method' => 'PHP mail() function'
            ], 500);
        }
        
    } catch (Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Simple mail test failed',
            'error' => $e->getMessage()
        ], 500);
    }
});

// Mock email test - simulates email sending for testing
Route::get('/test-email-mock', function () {
    try {
        // Simulate email sending process
        $emailData = [
            'to' => 'mohamedredha0711@gmail.com',
            'to_name' => 'Mohamed Redha',
            'from' => 'noreply@portfolio.com',
            'from_name' => 'Portfolio Website',
            'subject' => 'Mock Email Test - Portfolio Website',
            'body' => '
            <h2>Mock Email Test Successful!</h2>
            <p>This is a simulated email sent from your Laravel portfolio website.</p>
            <p><strong>Timestamp:</strong> ' . now() . '</p>
            <p><strong>From:</strong> noreply@portfolio.com</p>
            <p><strong>To:</strong> mohamedredha0711@gmail.com</p>
            <hr>
            <p style="color: #666; font-size: 12px;">This is a mock email for testing purposes. In production, this would be sent via a real email service.</p>
            ',
            'alt_body' => 'Mock Email Test Successful! This is a simulated email for testing purposes.'
        ];
        
        // Simulate processing time
        sleep(1);
        
        // Log the email (in a real app, this would be stored in database)
        Log::info('Mock email sent', $emailData);
        
        return response()->json([
            'success' => true,
            'message' => 'Mock email test completed successfully',
            'data' => [
                'to' => $emailData['to'],
                'subject' => $emailData['subject'],
                'timestamp' => now()->toISOString(),
                'note' => 'This is a mock email for testing. No actual email was sent.'
            ]
        ]);
        
    } catch (Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Mock email test failed',
            'error' => $e->getMessage()
        ], 500);
    }
});

// Admin routes for contact messages
Route::prefix('admin')->group(function () {
    Route::get('/contacts', [ContactController::class, 'index']);
    Route::get('/contacts/stats', [ContactController::class, 'stats']);
    Route::get('/contacts/{contact}', [ContactController::class, 'show']);
    Route::patch('/contacts/{contact}/read', [ContactController::class, 'markAsRead']);
    Route::delete('/contacts/{contact}', [ContactController::class, 'destroy']);
});

// Public contact form submission
Route::post('/contact', [ContactController::class, 'store']);

// Test contact form submission with email sending
Route::post('/test-contact-form', function (Request $request) {
    try {
        // Get real form data from the request
        $contactData = [
            'name' => $request->input('name', 'Test User'),
            'email' => $request->input('email', 'mohamedredha0711@gmail.com'),
            'message' => $request->input('message', 'This is a test message from the contact form. Testing automatic email functionality.')
        ];

        // Validate the data
        $validator = \Illuminate\Support\Facades\Validator::make($contactData, [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'message' => 'required|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        // Create a Contact model instance with real data
        $contact = new \App\Models\Contact();
        $contact->fill($contactData);
        $contact->ip_address = $request->ip();
        $contact->created_at = now();
        $contact->save();

        // Send automatic reply email
        $controller = new \App\Http\Controllers\Admin\ContactController();
        
        // Use reflection to access private methods
        $reflection = new \ReflectionClass($controller);
        
        // Send automatic reply
        $sendAutomaticReply = $reflection->getMethod('sendAutomaticReply');
        $sendAutomaticReply->setAccessible(true);
        $sendAutomaticReply->invoke($controller, $contact);
        
        // Send admin notification
        $sendAdminNotification = $reflection->getMethod('sendAdminNotification');
        $sendAdminNotification->setAccessible(true);
        $sendAdminNotification->invoke($controller, $contact);

        return response()->json([
            'success' => true,
            'message' => 'Contact form test completed successfully!',
            'emails_sent' => [
                'automatic_reply' => 'Sent to: ' . $contactData['email'],
                'admin_notification' => 'Sent to: ' . env('GMAIL_USERNAME')
            ],
            'data' => $contactData,
            'timestamp' => now()->toISOString()
        ]);

    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Contact form test failed',
            'error' => $e->getMessage()
        ], 500);
    }
}); 