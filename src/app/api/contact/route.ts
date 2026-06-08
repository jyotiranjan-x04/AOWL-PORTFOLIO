import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Rate limiting: simple in-memory store (per-instance)
const submissions = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_SUBMISSIONS = 3;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = submissions.get(ip) || [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW);
  submissions.set(ip, recent);
  return recent.length >= MAX_SUBMISSIONS;
}

// Basic server-side validation
function sanitize(str: string): string {
  return str
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .trim();
}

export async function POST(req: NextRequest) {
  try {
    // Rate limiting
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { name, company, phone, email, requirement } = body;

    // Validate required fields
    if (!name || !company || !phone || !email || !requirement) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // Validate phone format (at least 10 digits)
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      return NextResponse.json(
        { error: "Invalid phone number." },
        { status: 400 }
      );
    }

    // Sanitize inputs
    const safe = {
      name: sanitize(name),
      company: sanitize(company),
      phone: sanitize(phone),
      email: sanitize(email),
      requirement: sanitize(requirement),
    };

    // Record submission for rate limiting
    const timestamps = submissions.get(ip) || [];
    timestamps.push(Date.now());
    submissions.set(ip, timestamps);

    // Configure nodemailer transporter
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpHost || !smtpUser || !smtpPass) {
      // Fallback: log submission when SMTP is not configured
      console.log("[AOWL Contact Form — No SMTP configured]", safe);
      return NextResponse.json({
        success: true,
        note: "Logged locally (SMTP not configured)",
      });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Send email to AOWL
    await transporter.sendMail({
      from: `"AOWL Website" <${smtpUser}>`,
      to: "sahojyotiranjan595@gmail.com",
      subject: `🦉 New Inquiry: ${safe.requirement} — ${safe.company}`,
      html: `
        <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; border: 3px solid #0A0A0A; padding: 0;">
          <div style="background: #0A0A0A; color: #F7EE21; padding: 24px 32px;">
            <h1 style="margin: 0; font-size: 24px;">New Contact Form Submission</h1>
          </div>
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 12px 0; border-bottom: 1px solid #eee; font-weight: bold; width: 140px;">Name</td><td style="padding: 12px 0; border-bottom: 1px solid #eee;">${safe.name}</td></tr>
              <tr><td style="padding: 12px 0; border-bottom: 1px solid #eee; font-weight: bold;">Company</td><td style="padding: 12px 0; border-bottom: 1px solid #eee;">${safe.company}</td></tr>
              <tr><td style="padding: 12px 0; border-bottom: 1px solid #eee; font-weight: bold;">Phone</td><td style="padding: 12px 0; border-bottom: 1px solid #eee;"><a href="tel:${safe.phone}">${safe.phone}</a></td></tr>
              <tr><td style="padding: 12px 0; border-bottom: 1px solid #eee; font-weight: bold;">Email</td><td style="padding: 12px 0; border-bottom: 1px solid #eee;"><a href="mailto:${safe.email}">${safe.email}</a></td></tr>
              <tr><td style="padding: 12px 0; font-weight: bold;">Requirement</td><td style="padding: 12px 0;">${safe.requirement}</td></tr>
            </table>
          </div>
          <div style="background: #F0F0F0; padding: 16px 32px; font-size: 12px; color: #8A8A8A;">
            Submitted from AOWL website contact form
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[AOWL Contact API Error]", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
