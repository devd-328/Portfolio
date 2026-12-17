import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { validateCors, handleOptions, corsHeaders } from "@/lib/security/cors";

interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

const escapeHtml = (text: string) =>
    text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const notSent = () =>
    NextResponse.json(
        { error: "Your message was not sent. Please email me at devdas.tech10@gmail.com instead." },
        { status: 502 }
    );

// Create reusable transporter
function createTransporter() {
    // Check if Gmail credentials are configured
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_PASS;

    if (!user || !pass) {
        return null;
    }

    return nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: user,
            pass: pass,
        },
    });
}

export async function OPTIONS(request: NextRequest) {
    return handleOptions(request);
}

export async function POST(request: NextRequest) {
    // Validate CORS
    if (!validateCors(request)) {
        return new NextResponse("Forbidden", { status: 403 });
    }

    try {
        const body: ContactFormData = await request.json();

        // Validate required fields
        const { name, email, subject, message } = body;

        if (![name, email, subject, message].every((value) => typeof value === "string" && value.trim())) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: "Invalid email format" },
                { status: 400 }
            );
        }

        // Validate message length
        if (message.length < 10) {
            return NextResponse.json(
                { error: "Message must be at least 10 characters" },
                { status: 400 }
            );
        }

        if (message.length > 5000) {
            return NextResponse.json(
                { error: "Message must be less than 5000 characters" },
                { status: 400 }
            );
        }

        const transporter = createTransporter();
        if (!transporter) {
            console.error("Contact form: GMAIL_USER and GMAIL_PASS are not set");
            return notSent();
        }

        try {
            // Send email to yourself
            await transporter.sendMail({
                from: `"Portfolio Contact Form" <${process.env.GMAIL_USER}>`,
                to: process.env.CONTACT_EMAIL || process.env.GMAIL_USER,
                replyTo: email,
                subject: `[Portfolio Contact] ${subject}`,
                text: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

---
Sent from your portfolio contact form
          `,
                html: `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #8b5cf6, #ec4899); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
    .content { background: #f9fafb; padding: 20px; border-radius: 0 0 8px 8px; }
    .field { margin-bottom: 15px; }
    .label { font-weight: bold; color: #6b7280; font-size: 12px; text-transform: uppercase; }
    .value { margin-top: 5px; }
    .message-box { background: white; padding: 15px; border-radius: 8px; border: 1px solid #e5e7eb; }
    .footer { margin-top: 20px; font-size: 12px; color: #9ca3af; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2 style="margin: 0;">New Contact Form Submission</h2>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">From</div>
        <div class="value">${escapeHtml(name)} (${escapeHtml(email)})</div>
      </div>
      <div class="field">
        <div class="label">Subject</div>
        <div class="value">${escapeHtml(subject)}</div>
      </div>
      <div class="field">
        <div class="label">Message</div>
        <div class="message-box">${escapeHtml(message).replace(/\n/g, "<br>")}</div>
      </div>
    </div>
    <div class="footer">
      Sent from your portfolio contact form at ${new Date().toLocaleString()}
    </div>
  </div>
</body>
</html>
      `,
            });
        } catch (emailError) {
            console.error("Contact form: failed to send email:", emailError);
            return notSent();
        }

        // Return success response
        return NextResponse.json(
            {
                success: true,
                message: "Thank you for your message! I will get back to you soon.",
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json(
            { error: "Failed to process your message. Please try again." },
            { status: 500 }
        );
    }
}

// Handle other methods
export async function GET() {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
