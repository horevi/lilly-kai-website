"use client";

import { useState } from "react";

export default function ShopEmailCapture() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="text-center py-4">
        <p
          className="font-heading italic"
          style={{ fontSize: "20px", fontWeight: 300, color: "var(--color-primary)" }}
        >
          Thank you — we&apos;ll be in touch! 🌺
        </p>
      </div>
    );
  }

  return (
    <form
      className="flex gap-0 w-full max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <input
        type="email"
        required
        placeholder="Your email address"
        className="flex-1 px-5 py-4 outline-none"
        style={{
          border: "1px solid var(--color-accent)",
          borderRight: "none",
          background: "transparent",
          fontFamily: "'Jost', sans-serif",
          fontSize: "15px",
          color: "var(--color-dark)",
        }}
      />
      <button
        type="submit"
        className="btn-primary flex-shrink-0"
        style={{ padding: "14px 24px" }}
      >
        Notify Me
      </button>
    </form>
  );
}
