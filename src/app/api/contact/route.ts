import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  EMAIL_REGEX,
  getContactEmail,
  getResendFromAddress,
} from "@/config/site";

// Rate limit: 5 requests per IP every 15 minutes.
// Note: This store lives in process memory, so it resets on serverless cold
// starts and is scoped per running instance.
const RATE_LIMIT = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

// Spam protection: minimum elapsed time before submitting (2.5 seconds).
const MIN_FILL_TIME_MS = 2500;
const MAX_FUTURE_SKEW_MS = 5000;

const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 5000;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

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

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function pruneExpiredRateLimits(now: number): void {
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now >= entry.resetAt) {
      rateLimitStore.delete(key);
    }
  }
}

function checkRateLimit(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  pruneExpiredRateLimits(now);

  const record = rateLimitStore.get(ip);

  if (!record) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return { limited: false, retryAfterSec: 0 };
  }

  if (record.count >= RATE_LIMIT) {
    const retryAfterSec = Math.max(1, Math.ceil((record.resetAt - now) / 1000));
    return { limited: true, retryAfterSec };
  }

  record.count += 1;
  return { limited: false, retryAfterSec: 0 };
}

function validate(body: ContactRequestBody): ValidationResult {
  const rawName = typeof body.name === "string" ? body.name.trim() : "";
  const safeName = rawName.replace(/[\r\n]+/g, " ").trim();
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!safeName) {
    return { error: "Name is required." };
  }

  if (safeName.length > MAX_NAME_LENGTH) {
    return { error: "Name is too long." };
  }

  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(email)) {
    return { error: "A valid email is required." };
  }

  if (!message) {
    return { error: "Message is required." };
  }

  if (message.length < MIN_MESSAGE_LENGTH) {
    return { error: `Message must be at least ${MIN_MESSAGE_LENGTH} characters.` };
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return { error: "Message is too long." };
  }

  return { name: safeName, email, message };
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const contactEmail = getContactEmail();

  if (!apiKey || !contactEmail.isConfigured) {
    console.error(
      "Contact form misconfigured: missing RESEND_API_KEY or valid CONTACT_EMAIL."
    );

    return NextResponse.json(
      { error: "The contact form isn't set up yet. Please try again later." },
      { status: 503 }
    );
  }

  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(ip);

  if (rateLimit.limited) {
    return NextResponse.json(
      {
        error:
          "Too many messages. Please wait a few minutes before trying again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSec) },
      }
    );
  }

  let body: ContactRequestBody;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently succeed without sending if bots fill the hidden field.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ success: true });
  }

  // Minimum fill-time check against instant automated submissions.
  const now = Date.now();
  const startedAt =
    typeof body.startedAt === "number" && Number.isFinite(body.startedAt)
      ? body.startedAt
      : null;

  if (
    startedAt === null ||
    now - startedAt < MIN_FILL_TIME_MS ||
    startedAt > now + MAX_FUTURE_SKEW_MS
  ) {
    return NextResponse.json(
      { error: "Please take a moment to complete the form before sending." },
      { status: 400 }
    );
  }

  const validated = validate(body);

  if ("error" in validated) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const { name, email, message } = validated;
  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: getResendFromAddress(),
      to: contactEmail.email,
      replyTo: email,
      subject: `Project inquiry from ${name}`,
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
