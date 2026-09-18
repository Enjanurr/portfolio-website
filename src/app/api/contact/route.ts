import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FROM_ADDRESS = "Portfolio Contact <onboarding@resend.dev>";

// Rate limit: 5 requests per IP every 15 minutes
const RATE_LIMIT = 5;
const RATE_LIMIT_WINDOW = 15 * 60 * 1000;

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

// IP -> rate limit information
const rateLimitStore = new Map<
  string,
  {
    count: number;
    resetAt: number;
  }
>();

type ValidatedFields = {
  name: string;
  email: string;
  message: string;
};

type ValidationResult = ValidatedFields | { error: string };

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  // First request from this IP
  if (!record) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW,
    });

    return false;
  }

  // Rate-limit window has expired
  if (now >= record.resetAt) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW,
    });

    return false;
  }

  // Too many requests
  if (record.count >= RATE_LIMIT) {
    return true;
  }

  // Count this request
  record.count += 1;

  return false;
}

function validate(body: ContactRequestBody): ValidationResult {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name) {
    return { error: "Name is required." };
  }

  if (name.length > 100) {
    return { error: "Name is too long." };
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return { error: "A valid email is required." };
  }

  if (!message) {
    return { error: "Message is required." };
  }

  if (message.length > 5000) {
    return { error: "Message is too long." };
  }

  return { name, email, message };
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !contactEmail) {
    console.error(
      "Contact form misconfigured: missing RESEND_API_KEY or CONTACT_EMAIL."
    );

    return NextResponse.json(
      {
        error:
          "The contact form isn't set up yet. Please email directly instead.",
      },
      { status: 500 }
    );
  }

  // Get the visitor's IP
  const ip = getClientIp(request);

  // Check rate limit BEFORE contacting Resend
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        error:
          "Too many messages. Please wait a few minutes before trying again.",
      },
      { status: 429 }
    );
  }

  let body: ContactRequestBody;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }

  const validated = validate(body);

  if ("error" in validated) {
    return NextResponse.json(
      { error: validated.error },
      { status: 400 }
    );
  }

  const { name, email, message } = validated;

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: contactEmail,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `${message}\n\n— ${name} (${email})`,
    });

    if (error) {
      console.error("Resend send error:", error);

      return NextResponse.json(
        { error: "Failed to send message. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form send failed:", err);

    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}