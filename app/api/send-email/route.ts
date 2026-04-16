import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate input
    if (!name || !email || !message) {
      console.error('[v0] Missing required fields:', { name, email, message });
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Check if environment variables are set
    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASSWORD) {
      console.error('[v0] Missing Gmail credentials in environment variables');
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASSWORD,
      },
    });

    // Verify transporter connection
    await transporter.verify();
    console.log('[v0] Transporter verified successfully');

    // Send email to owner
    const ownerResult = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: 'piyushhyadavv21@gmail.com',
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #333; border-bottom: 2px solid #0066cc; padding-bottom: 10px;">New Message from Your Portfolio</h2>
          
          <div style="margin-top: 20px; background-color: #f5f5f5; padding: 15px; border-radius: 8px;">
            <p style="margin: 10px 0;"><strong style="color: #333;">Name:</strong> <span style="color: #666;">${name}</span></p>
            <p style="margin: 10px 0;"><strong style="color: #333;">Email:</strong> <span style="color: #0066cc;"><a href="mailto:${email}">${email}</a></span></p>
          </div>
          
          <div style="margin-top: 20px;">
            <h3 style="color: #333;">Message:</h3>
            <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #0066cc; border-radius: 4px; white-space: pre-wrap; word-wrap: break-word; color: #555;">
${message}
            </div>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #999;">
            <p>This email was sent from your portfolio contact form.</p>
          </div>
        </div>
      `,
    });

    console.log('[v0] Owner email sent successfully:', ownerResult.messageId);

    // Send confirmation email to visitor
    const visitorResult = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: `Thank you for contacting me - ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #333;">Thank you for reaching out!</h2>
          
          <p style="color: #666; line-height: 1.6;">
            Hi ${name},<br><br>
            I've received your message and appreciate you taking the time to contact me. I'll get back to you as soon as possible.
          </p>
          
          <div style="margin-top: 20px; background-color: #f5f5f5; padding: 15px; border-radius: 8px;">
            <p style="margin: 5px 0; color: #666;"><strong>Your Message:</strong></p>
            <p style="margin: 10px 0; color: #555; white-space: pre-wrap; word-wrap: break-word;">
${message}
            </p>
          </div>
          
          <div style="margin-top: 30px; padding: 20px; background-color: #f0f8ff; border-radius: 8px; text-align: center;">
            <p style="color: #0066cc; margin: 0;">
              <strong>Let's connect on social media:</strong><br>
              <a href="https://github.com/piyushyadav17" style="color: #0066cc; text-decoration: none; margin: 0 10px;">GitHub</a> | 
              <a href="https://www.linkedin.com/in/piyush-yadav-a5603521b/" style="color: #0066cc; text-decoration: none; margin: 0 10px;">LinkedIn</a>
            </p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #999;">
            <p style="margin: 5px 0;">Best regards,<br>Piyush Yadav<br>React Native Developer</p>
          </div>
        </div>
      `,
    });

    console.log('[v0] Visitor confirmation email sent successfully:', visitorResult.messageId);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Email sent successfully',
        ownerMessageId: ownerResult.messageId,
        visitorMessageId: visitorResult.messageId,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Email API error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Failed to send email', details: errorMessage },
      { status: 500 }
    );
  }
}
