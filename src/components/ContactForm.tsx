"use client";

import { useState } from "react";
import { Send, Loader2 } from "lucide-react";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function validate(): string | null {
    if (!name.trim()) return "Please enter your name.";
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      return "Please enter a valid email address.";
    }
    if (!message.trim()) return "Please enter a message.";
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
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data?.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  const isSubmitting = status === "submitting";

  const inputClasses =
    "w-full rounded-md border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors duration-200 focus:border-emerald-500/60 disabled:opacity-60";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block font-mono text-xs tracking-wider text-zinc-500">
          NAME
        </label>
        <input
          id="name"
          type="text"
          required
          disabled={isSubmitting}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jane Doe"
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block font-mono text-xs tracking-wider text-zinc-500">
          EMAIL
        </label>
        <input
          id="email"
          type="email"
          required
          disabled={isSubmitting}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="jane@example.com"
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block font-mono text-xs tracking-wider text-zinc-500">
          MESSAGE
        </label>
        <textarea
          id="message"
          required
          rows={4}
          disabled={isSubmitting}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Let's build something."
          className={`${inputClasses} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-1.5 rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition-colors duration-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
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

      {status === "success" && (
        <p className="font-mono text-xs tracking-wider text-emerald-400" role="status">
          Message sent — I&apos;ll get back to you soon.
        </p>
      )}

      {status === "error" && errorMessage && (
        <p className="font-mono text-xs tracking-wider text-red-400" role="alert">
          {errorMessage}
        </p>
      )}
    </form>
  );
}