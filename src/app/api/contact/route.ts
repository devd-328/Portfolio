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
                // Inline styles and tables: Gmail and Outlook drop <style> blocks and most layout CSS.
                html: `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#F9CF6B;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F9CF6B;">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFF3D6;border:4px solid #3B2036;font-family:Verdana,Arial,sans-serif;color:#3B2036;">
        <tr><td style="background:#3B2036;padding:20px 24px;">
          <div style="font-family:'Courier New',monospace;font-size:13px;font-weight:bold;letter-spacing:2px;color:#F9CF6B;">DEVDAS.TECH</div>
          <div style="font-family:'Courier New',monospace;font-size:26px;font-weight:bold;color:#FFF3D6;margin-top:6px;">New message!</div>
        </td></tr>
        <tr><td style="padding:24px;">
          <div style="font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#C4402F;">From</div>
          <div style="font-size:16px;margin:4px 0 18px;">${escapeHtml(name)} &middot; <a href="mailto:${escapeHtml(email)}" style="color:#3B2036;">${escapeHtml(email)}</a></div>
          <div style="font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#C4402F;">Subject</div>
          <div style="font-size:16px;margin:4px 0 18px;">${escapeHtml(subject)}</div>
          <div style="font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#C4402F;">Message</div>
          <div style="font-size:16px;line-height:1.6;background:#FBE0A0;border:3px solid #3B2036;padding:16px;margin-top:6px;">${escapeHtml(message).replace(/\n/g, "<br>")}</div>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px;"><tr>
            <td style="background:#C4402F;border:3px solid #3B2036;">
              <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}" style="display:inline-block;padding:10px 20px;font-family:'Courier New',monospace;font-size:15px;font-weight:bold;color:#FFF3D6;text-decoration:none;">Reply to ${escapeHtml(name)} &rarr;</a>
            </td>
          </tr></table>
        </td></tr>
        <tr><td style="border-top:3px solid #3B2036;padding:12px 24px;font-size:12px;color:#3B2036;">
          Sent from the contact form on devdas-portfolio.vercel.app, ${new Date().toLocaleString("en-GB", { timeZone: "Asia/Karachi" })} (Karachi)
        </td></tr>
      </table>
    </td></tr>
  </table>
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
