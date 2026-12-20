import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, category = "General Inquiry", subject = "", message } = body || {};

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return NextResponse.json(
        { success: false, error: "Please enter a message (at least 5 characters)." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL || "BitcoinCrypto Research <onboarding@resend.dev>";

    if (resendKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendKey}`,
          },
          body: JSON.stringify({
            from: fromEmail,
            to: ["infozeeshan37@gmail.com"],
            reply_to: email.trim(),
            subject: `[BitcoinCrypto.tech Contact] ${category}: ${subject || name.trim()}`,
            text: `Name: ${name.trim()}\nEmail: ${email.trim()}\nCategory: ${category}\nSubject: ${subject}\n\nMessage:\n${message.trim()}`,
          }),
        });
      } catch (mailErr) {
        console.warn("Contact email dispatch warning:", mailErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been received by our editorial & support desk.",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to process your request. Please try again." },
      { status: 500 }
    );
  }
}
