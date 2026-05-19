"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }

      setStatus(data.message || "Sent successfully");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setStatus(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="text-sm text-white/70">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="mt-2 w-full px-4 py-3 rounded-2xl border border-white/10 bg-white/5 outline-none focus:border-white/30"
          placeholder="Your name"
        />
      </div>

      <div>
        <label className="text-sm text-white/70">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mt-2 w-full px-4 py-3 rounded-2xl border border-white/10 bg-white/5 outline-none focus:border-white/30"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="text-sm text-white/70">Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={5}
          className="mt-2 w-full px-4 py-3 rounded-2xl border border-white/10 bg-white/5 outline-none focus:border-white/30 resize-none"
          placeholder="Tell me about your project..."
        />
      </div>

      <button
        disabled={loading}
        className="w-full bg-white text-black font-semibold py-3 rounded-2xl hover:opacity-90 transition-opacity disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>

      {status ? (
        <p className="text-sm text-white/70" aria-live="polite">
          {status}
        </p>
      ) : null}
    </form>
  );
}


