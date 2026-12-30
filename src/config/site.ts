export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CONTACT_EMAIL_PLACEHOLDER = "[PLACEHOLDER: YOUR_EMAIL@EXAMPLE.COM]";

// Resend's onboarding sender only delivers to the Resend account owner's email.
// To send from a custom address or reliably deliver to another inbox, verify a
// domain in Resend and set RESEND_FROM_EMAIL (e.g. "Portfolio <hi@yourdomain.com>").
export const DEFAULT_RESEND_FROM = "Portfolio Contact <onboarding@resend.dev>";

export const SITE_CONFIG = {
  name: "Johnru Bajenting",
  handle: "Enjanurr",
  fullTitle: "Johnru Bajenting | Enjanurr",
  description:
    "Full-stack web developer building booking systems, small business websites, dashboards and admin tools, and bug fixes.",
  socials: [
    { label: "github", href: "https://github.com/Enjanurr" },
    {
      label: "linkedin",
      href: "https://www.linkedin.com/in/johnru-bajenting-57880a342/",
    },
  ],
} as const;

let warnedMissingContactEmail = false;

export function getContactEmail(): { email: string; isConfigured: boolean } {
  const envEmail = process.env.CONTACT_EMAIL?.trim();

  if (envEmail && EMAIL_REGEX.test(envEmail)) {
    return { email: envEmail, isConfigured: true };
  }

  if (!warnedMissingContactEmail) {
    warnedMissingContactEmail = true;
    console.warn(
      "[portfolio] WARNING: CONTACT_EMAIL is not set or invalid. Rendering placeholder fallback instead of a mailto link. Set CONTACT_EMAIL in .env.local and Vercel Environment Variables before deploying."
    );
  }

  return { email: CONTACT_EMAIL_PLACEHOLDER, isConfigured: false };
}

export function getResendFromAddress(): string {
  const customFrom = process.env.RESEND_FROM_EMAIL?.trim();
  return customFrom || DEFAULT_RESEND_FROM;
}

export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (raw) {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return parsed;
      }
    } catch {
      // Fall back to localhost when NEXT_PUBLIC_SITE_URL is invalid.
    }
  }

  return new URL("http://localhost:3000");
}
