"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">🌺</div>
        <h3 className="font-heading mb-3" style={{ fontSize: "28px", fontWeight: 400, color: "var(--color-dark)" }}>
          Message Received
        </h3>
        <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text-light)" }}>
          Thank you for reaching out. We will respond within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {[
        { key: "name", label: "Your Name", type: "text", required: true },
        { key: "email", label: "Email Address", type: "email", required: true },
        { key: "whatsapp", label: "WhatsApp Number (optional)", type: "tel", required: false },
      ].map((field) => (
        <div key={field.key}>
          <label className="section-label block mb-2" style={{ fontSize: "10px" }}>
            {field.label}
          </label>
          <input
            type={field.type}
            required={field.required}
            value={form[field.key as keyof typeof form]}
            onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
            className="w-full px-4 py-3 outline-none"
            style={{
              border: "1px solid var(--color-accent)",
              background: "transparent",
              fontFamily: "'Jost', sans-serif",
              fontSize: "15px",
              color: "var(--color-dark)",
            }}
          />
        </div>
      ))}
      <div>
        <label className="section-label block mb-2" style={{ fontSize: "10px" }}>
          Message *
        </label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 outline-none resize-none"
          style={{
            border: "1px solid var(--color-accent)",
            background: "transparent",
            fontFamily: "'Jost', sans-serif",
            fontSize: "15px",
            color: "var(--color-dark)",
          }}
          placeholder="How can we help you? Tell us about your healing goals or ask any questions..."
        />
      </div>
      <button type="submit" className="btn-primary w-full justify-center" style={{ padding: "16px" }}>
        Send Message
      </button>
    </form>
  );
}
