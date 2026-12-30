"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Loader2 } from "lucide-react";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 5000;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const startedAtRef = useRef<number | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  function clearFeedback() {
    if (status === "error" || status === "success") {
      setStatus("idle");
      setErrorMessage("");
    }
  }

  function validate(): string | null {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) return "Please enter your name.";
    if (trimmedName.length > MAX_NAME_LENGTH) {
      return `Name must be ${MAX_NAME_LENGTH} characters or fewer.`;
    }
    if (
      !trimmedEmail ||
      trimmedEmail.length > MAX_EMAIL_LENGTH ||
      !EMAIL_REGEX.test(trimmedEmail)
    ) {
      return "Please enter a valid email address.";
    }
    if (!trimmedMessage) return "Please enter a message.";
    if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
      return `Message must be at least ${MIN_MESSAGE_LENGTH} characters.`;
    }
    if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      return `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
    }
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    const validationError = validate();
    if (validationError) {
      setStatus("error");
      setErrorMessage(validationError);
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
          startedAt: startedAtRef.current,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          data?.error ?? "Something went wrong. Please try again."
        );
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error. Please check your connection and try again."
      );
    }
  }

  const isSubmitting = status === "submitting";

  const inputClasses =
    "w-full rounded-md border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors duration-200 focus-visible:border-emerald-500/70 focus-visible:ring-2 focus-visible:ring-emerald-500/70 disabled:opacity-60";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block font-mono text-xs tracking-wider text-zinc-500"
        >
          NAME
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={MAX_NAME_LENGTH}
          autoComplete="name"
          disabled={isSubmitting}
          value={name}
          onChange={(e) => {
            clearFeedback();
            setName(e.target.value);
          }}
          placeholder="Your name"
          className={inputClasses}
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block font-mono text-xs tracking-wider text-zinc-500"
        >
          EMAIL
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={MAX_EMAIL_LENGTH}
          autoComplete="email"
          disabled={isSubmitting}
          value={email}
          onChange={(e) => {
            clearFeedback();
            setEmail(e.target.value);
          }}
          placeholder="you@example.com"
          className={inputClasses}
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block font-mono text-xs tracking-wider text-zinc-500"
        >
          MESSAGE
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          minLength={MIN_MESSAGE_LENGTH}
          maxLength={MAX_MESSAGE_LENGTH}
          disabled={isSubmitting}
          value={message}
          onChange={(e) => {
            clearFeedback();
            setMessage(e.target.value);
          }}
          placeholder="Tell me what you'd like to build or fix, plus any rough timeline."
          className={`${inputClasses} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-1.5 rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send className="h-3.5 w-3.5" />
          </>
        )}
      </button>

      <div aria-live="polite">
        {status === "success" && (
          <p
            className="font-mono text-xs tracking-wider text-emerald-400"
            role="status"
          >
            Message sent — I&apos;ll get back to you soon.
          </p>
        )}

        {status === "error" && errorMessage && (
          <p
            className="font-mono text-xs tracking-wider text-red-400"
            role="alert"
          >
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
}
