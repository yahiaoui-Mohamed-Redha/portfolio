<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

class ContactController extends Controller
{
    /**
     * Display a listing of contact messages
     */
    public function index()
    {
        $contacts = Contact::orderBy('created_at', 'desc')->get();
        return response()->json($contacts);
    }

    /**
     * Store a new contact message and send automatic reply
     */
    public function store(Request $request)
    {
        // Validate the request
        $validator = Validator::make($request->all(), [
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

        try {
            // Store the contact message
            $contact = Contact::create([
                'name' => $request->name,
                'email' => $request->email,
                'message' => $request->message,
                'ip_address' => $request->ip(),
            ]);

            // Return success response IMMEDIATELY
            $response = response()->json([
                'success' => true,
                'message' => 'Message sent successfully! We will get back to you soon.',
                'data' => $contact
            ], 201);

            // Send emails asynchronously (don't wait for them)
            try {
                // Send automatic reply email
                $this->sendAutomaticReply($contact);

                // Send notification email to admin
                $this->sendAdminNotification($contact);
            } catch (\Exception $emailError) {
                // Log email errors but don't affect the response
                Log::error('Email sending failed but contact was saved: ' . $emailError->getMessage());
            }

            return $response;

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to send message. Please try again.',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Send automatic reply email using PHPMailer
     */
    private function sendAutomaticReply(Contact $contact)
    {
        try {
            $mail = new PHPMailer(true);

            // Use Gmail SMTP (same configuration as your working test)
            $mail->isSMTP();
            $mail->Host = 'smtp.gmail.com';
            $mail->Port = 587;
            $mail->SMTPAuth = true;
            $mail->SMTPSecure = 'tls';
            
            // Use Gmail credentials from .env
            $mail->Username = env('GMAIL_USERNAME');
            $mail->Password = env('GMAIL_APP_PASSWORD');
            
            // Recipients
            $mail->setFrom(env('GMAIL_USERNAME'), env('MAIL_FROM_NAME', 'Portfolio Website'));
            $mail->addAddress($contact->email, $contact->name);

            // Content
            $mail->isHTML(true);
            $mail->Subject = 'Thank you for contacting us!';
            $mail->Body = $this->getAutomaticReplyEmailContent($contact);
            $mail->AltBody = $this->getAutomaticReplyTextContent($contact);

            $mail->send();
            Log::info('Automatic reply sent to: ' . $contact->email);

        } catch (Exception $e) {
            Log::error('Failed to send automatic reply: ' . $mail->ErrorInfo);
        }
    }

    /**
     * Send notification email to admin when new message is received
     */
    private function sendAdminNotification(Contact $contact)
    {
        try {
            $mail = new PHPMailer(true);

            // Use Gmail SMTP
            $mail->isSMTP();
            $mail->Host = 'smtp.gmail.com';
            $mail->Port = 587;
            $mail->SMTPAuth = true;
            $mail->SMTPSecure = 'tls';
            
            // Use Gmail credentials from .env
            $mail->Username = env('GMAIL_USERNAME');
            $mail->Password = env('GMAIL_APP_PASSWORD');
            
            // Recipients
            $mail->setFrom(env('GMAIL_USERNAME'), env('MAIL_FROM_NAME', 'Portfolio Website'));
            $mail->addAddress(env('GMAIL_USERNAME'), 'Admin'); // Send to admin's email

            // Content
            $mail->isHTML(true);
            $mail->Subject = 'New Contact Message Received';
            $mail->Body = $this->getAdminNotificationEmailContent($contact);
            $mail->AltBody = $this->getAdminNotificationTextContent($contact);

            $mail->send();
            Log::info('Admin notification sent for new message from: ' . $contact->email);

        } catch (Exception $e) {
            Log::error('Failed to send admin notification: ' . $mail->ErrorInfo);
        }
    }

    /**
     * Get HTML content for automatic reply email
     */
    private function getAutomaticReplyEmailContent(Contact $contact)
    {
        return "
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset='utf-8'>
            <title>Thank you for contacting us</title>
        </head>
        <body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>
            <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
                <h2 style='color: #2c3e50;'>Thank you for contacting us!</h2>
                
                <p>Dear {$contact->name},</p>
                
                <p>Thank you for reaching out to us. We have received your message and will get back to you as soon as possible.</p>
                
                <div style='background-color: #f8f9fa; padding: 15px; border-left: 4px solid #007bff; margin: 20px 0;'>
                    <h4 style='margin-top: 0; color: #007bff;'>Your Message:</h4>
                    <p style='margin-bottom: 0;'>{$contact->message}</p>
                </div>
                
                <p>We typically respond within 24-48 hours during business days.</p>
                
                <p>Best regards,<br>
                Your Portfolio Team</p>
                
                <hr style='border: none; border-top: 1px solid #eee; margin: 30px 0;'>
                <p style='font-size: 12px; color: #666;'>
                    This is an automatic reply. Please do not reply to this email.
                </p>
            </div>
        </body>
        </html>
        ";
    }

    /**
     * Get plain text content for automatic reply email
     */
    private function getAutomaticReplyTextContent(Contact $contact)
    {
        return "
        Thank you for contacting us!
        
        Dear {$contact->name},
        
        Thank you for reaching out to us. We have received your message and will get back to you as soon as possible.
        
        Your Message:
        {$contact->message}
        
        We typically respond within 24-48 hours during business days.
        
        Best regards,
        Your Portfolio Team
        
        ---
        This is an automatic reply. Please do not reply to this email.
        ";
    }

    /**
     * Get HTML content for admin notification email
     */
    private function getAdminNotificationEmailContent(Contact $contact)
    {
        return "
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset='utf-8'>
            <title>New Contact Message</title>
        </head>
        <body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>
            <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
                <h2 style='color: #e74c3c;'>New Contact Message Received</h2>
                
                <div style='background-color: #f8f9fa; padding: 15px; border-left: 4px solid #e74c3c; margin: 20px 0;'>
                    <h4 style='margin-top: 0; color: #e74c3c;'>Message Details:</h4>
                    <p><strong>From:</strong> {$contact->name} ({$contact->email})</p>
                    <p><strong>Date:</strong> " . $contact->created_at->format('F j, Y \a\t g:i A') . "</p>
                    <p><strong>IP Address:</strong> {$contact->ip_address}</p>
                </div>
                
                <div style='background-color: #fff; padding: 15px; border: 1px solid #ddd; margin: 20px 0;'>
                    <h4 style='margin-top: 0; color: #2c3e50;'>Message:</h4>
                    <p style='margin-bottom: 0;'>{$contact->message}</p>
                </div>
                
                <p style='font-size: 12px; color: #666;'>
                    This message was automatically sent when a new contact form submission was received.
                </p>
            </div>
        </body>
        </html>
        ";
    }

    /**
     * Get plain text content for admin notification email
     */
    private function getAdminNotificationTextContent(Contact $contact)
    {
        return "
        New Contact Message Received
        
        Message Details:
        From: {$contact->name} ({$contact->email})
        Date: " . $contact->created_at->format('F j, Y \a\t g:i A') . "
        IP Address: {$contact->ip_address}
        
        Message:
        {$contact->message}
        
        ---
        This message was automatically sent when a new contact form submission was received.
        ";
    }

    /**
     * Display the specified contact message
     */
    public function show(Contact $contact)
    {
        return response()->json($contact);
    }

    /**
     * Mark contact message as read
     */
    public function markAsRead(Contact $contact)
    {
        $contact->markAsRead();
        return response()->json([
            'success' => true,
            'message' => 'Message marked as read'
        ]);
    }

    /**
     * Get contact statistics
     */
    public function stats()
    {
        $total = Contact::count();
        $unread = Contact::unread()->count();
        $read = Contact::read()->count();

        return response()->json([
            'total' => $total,
            'unread' => $unread,
            'read' => $read
        ]);
    }

    /**
     * Remove the specified contact message
     */
    public function destroy(Contact $contact)
    {
        $contact->delete();
        return response()->json([
            'success' => true,
            'message' => 'Message deleted successfully'
        ]);
    }
} 