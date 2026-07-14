import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Message from "@/models/Message";

// Simple input sanitization function
function sanitizeInput(str: string): string {
  if (!str) return "";
  return str
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message, honeypot } = body;

    // 1. Spam Protection: Honeypot check
    // If honeypot has value, it's a bot submission. Drop it silently but report success to spambot.
    if (honeypot) {
      console.warn("Spam detected via honeypot field. Silently dropping.");
      return NextResponse.json(
        { success: true, message: "Message sent successfully!" },
        { status: 200 }
      );
    }

    // 2. Input Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: "Please complete all required fields." },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Length validation
    if (message.length < 10) {
      return NextResponse.json(
        { success: false, message: "Message must be at least 10 characters long." },
        { status: 400 }
      );
    }
    if (message.length > 2000) {
      return NextResponse.json(
        { success: false, message: "Message cannot exceed 2000 characters." },
        { status: 400 }
      );
    }

    // Sanitize inputs
    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = email.trim().toLowerCase();
    const sanitizedSubject = sanitizeInput(subject);
    const sanitizedMessage = sanitizeInput(message);

    // 3. Connect to Database
    await connectToDatabase();

    // 4. Rate Limiting / Duplicate Prevention
    const clientIp = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "127.0.0.1";
    const userAgent = req.headers.get("user-agent") || "unknown";

    // Find any message from this IP in the last 60 seconds
    const oneMinuteAgo = new Date(Date.now() - 60000);
    const recentSubmission = await Message.findOne({
      ipAddress: clientIp,
      createdAt: { $gte: oneMinuteAgo },
    });

    if (recentSubmission) {
      return NextResponse.json(
        { success: false, message: "You are submitting messages too quickly. Please wait 60 seconds." },
        { status: 429 }
      );
    }

    // Check for exact duplicate message within last 5 minutes to prevent spam loops
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const duplicateMessage = await Message.findOne({
      email: sanitizedEmail,
      message: sanitizedMessage,
      createdAt: { $gte: fiveMinutesAgo },
    });

    if (duplicateMessage) {
      return NextResponse.json(
        { success: false, message: "Duplicate message detected. Please write a different message." },
        { status: 409 }
      );
    }

    // 5. Save message to MongoDB
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" });
    const timeStr = now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: '2-digit', minute: '2-digit' });

    const newMessage = new Message({
      name: sanitizedName,
      email: sanitizedEmail,
      subject: sanitizedSubject,
      message: sanitizedMessage,
      date: dateStr,
      time: timeStr,
      status: "unread",
      ipAddress: clientIp,
      userAgent: userAgent,
    });

    await newMessage.save();

    // 6. Send Emails via EmailJS REST API
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const autoreplyTemplateId = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      try {
        // Send email to admin
        const adminEmailResponse = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: {
              from_name: sanitizedName,
              reply_to: sanitizedEmail,
              subject: sanitizedSubject,
              message: sanitizedMessage,
              date: `${dateStr} at ${timeStr}`,
            },
          }),
        });

        if (!adminEmailResponse.ok) {
          const errText = await adminEmailResponse.text();
          console.error("EmailJS Notification failed:", errText);
        }

        // Send auto-reply to visitor if configured
        if (autoreplyTemplateId) {
          const autoReplyResponse = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              service_id: serviceId,
              template_id: autoreplyTemplateId,
              user_id: publicKey,
              template_params: {
                name: sanitizedName,
                email: sanitizedEmail,
              },
            }),
          });

          if (!autoReplyResponse.ok) {
            const errText = await autoReplyResponse.text();
            console.error("EmailJS Auto-Reply failed:", errText);
          }
        }
      } catch (emailError) {
        console.error("Error triggering EmailJS REST API:", emailError);
      }
    } else {
      console.warn("EmailJS credentials not fully configured in environment variables. Skipped sending email.");
    }

    return NextResponse.json(
      { success: true, message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in POST /api/contact:", error);
    return NextResponse.json(
      { success: false, message: "An internal server error occurred. Please try again." },
      { status: 500 }
    );
  }
}
