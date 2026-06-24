"use client";

import { useState } from "react";

const timeSlots = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

function generateCalendarDays() {
  const today = new Date();
  const days = [];
  for (let i = 1; i <= 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", whatsapp: "", requests: "", agreed: false });
  const [submitted, setSubmitted] = useState(false);

  const days = generateCalendarDays();

  const bookingCategories = [
    {
      category: "Treatments",
      items: [
        { id: "anti-aging-skin", name: "Anti Aging & Skin Rejuvenation", duration: "90 min", price: "3,500 THB" },
        { id: "pigmentation", name: "Pigmentation & Uneven Skin Tone", duration: "90 min", price: "3,500 THB" },
        { id: "acne-scars", name: "Acne & Acne Scars", duration: "90 min", price: "3,500 THB" },
        { id: "rosacea-sensitive", name: "Rosacea & Sensitive Skin", duration: "90 min", price: "3,500 THB" },
      ],
    },
    {
      category: "Beauty Circles",
      items: [
        { id: "tuesday-circle", name: "Tuesday Morning Circle", duration: "120 min", price: "1,000 THB" },
        { id: "thursday-circle", name: "Thursday Evening Circle", duration: "120 min", price: "1,000 THB" },
      ],
    },
    {
      category: "Retreats",
      items: [
        { id: "monthly-retreat", name: "Monthly Signature Retreat", duration: "4 Days", price: "30,000 THB" },
      ],
    },
  ];

  const allItems = bookingCategories.flatMap((c) => c.items);
  const selectedTreatmentData = allItems.find((t) => t.id === selectedTreatment);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[500px] flex items-center justify-center px-6 py-20 text-center">
        <div className="max-w-lg">
          <h2
            className="font-heading mb-5"
            style={{ fontSize: "42px", fontWeight: 400, color: "var(--color-dark)" }}
          >
            Thank You, {form.firstName}
          </h2>
          <p
            className="mb-6"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "17px",
              color: "var(--color-text)",
              lineHeight: "1.85",
            }}
          >
            Your booking request has been received. We will contact you on WhatsApp within
            2 hours to confirm your appointment and arrange your deposit.
          </p>
          <p
            className="font-heading italic"
            style={{ fontSize: "22px", fontWeight: 300, color: "var(--color-primary)" }}
          >
            &ldquo;We look forward to welcoming you.&rdquo;
          </p>
          <div
            className="mx-auto mt-4 mb-8"
            style={{ width: "60px", height: "1px", background: "var(--color-primary)" }}
          />
          <a
            href="https://wa.me/66638036384"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Message Us on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 mb-16">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-400"
              style={{
                background: step >= s ? "var(--color-primary)" : "transparent",
                border: `1px solid ${step >= s ? "var(--color-primary)" : "var(--color-accent)"}`,
                fontFamily: "'Jost', sans-serif",
                fontSize: "13px",
                color: step >= s ? "var(--color-dark)" : "var(--color-text-light)",
              }}
            >
              {s}
            </div>
            <span
              className="hidden sm:block section-label"
              style={{
                fontSize: "10px",
                color: step === s ? "var(--color-primary)" : "var(--color-text-light)",
              }}
            >
              {s === 1 ? "Choose Treatment" : s === 2 ? "Date & Time" : "Your Details"}
            </span>
            {s < 3 && (
              <div
                className="hidden sm:block"
                style={{ width: "40px", height: "1px", background: "var(--color-accent)", margin: "0 4px" }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Choose treatment */}
      {step === 1 && (
        <div>
          <h2
            className="font-heading mb-3"
            style={{ fontSize: "36px", fontWeight: 400, color: "var(--color-dark)" }}
          >
            Choose Your Treatment
          </h2>
          <p
            className="mb-10"
            style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text-light)" }}
          >
            Select the treatment you&apos;d like to experience at Lilly Kai Wellness Center.
          </p>
          <div className="space-y-10">
            {bookingCategories.map((cat, catIndex) => (
              <div key={cat.category}>
                {catIndex > 0 && (
                  <div style={{ height: "1px", background: "var(--color-accent)", marginBottom: "32px" }} />
                )}
                <p
                  className="section-label mb-5"
                  style={{ fontSize: "11px", color: "var(--color-primary-dark)" }}
                >
                  {cat.category}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cat.items.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTreatment(t.id)}
                      className="text-left p-5 transition-all duration-300"
                      style={{
                        border: selectedTreatment === t.id
                          ? "1px solid var(--color-primary)"
                          : "1px solid var(--color-accent)",
                        background: selectedTreatment === t.id
                          ? "rgba(172,235,163,0.1)"
                          : "transparent",
                        borderRadius: "20px",
                        cursor: "pointer",
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div
                            style={{
                              fontFamily: "'Cormorant Garamond', serif",
                              fontSize: "20px",
                              fontWeight: 400,
                              color: "var(--color-dark)",
                              marginBottom: "4px",
                              lineHeight: "1.2",
                            }}
                          >
                            {t.name}
                          </div>
                          <div
                            style={{
                              fontFamily: "'Jost', sans-serif",
                              fontSize: "12px",
                              color: "var(--color-text-light)",
                              marginBottom: "8px",
                              letterSpacing: "0.04em",
                            }}
                          >
                            {t.duration}
                          </div>
                        </div>
                        <div
                          style={{
                            fontFamily: "'Jost', sans-serif",
                            fontSize: "14px",
                            fontWeight: 600,
                            color: "var(--color-primary-dark)",
                            flexShrink: 0,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {t.price}
                        </div>
                      </div>
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          border: `1px solid ${selectedTreatment === t.id ? "var(--color-primary)" : "var(--color-accent)"}`,
                          borderRadius: "50%",
                          background: selectedTreatment === t.id ? "var(--color-primary)" : "transparent",
                          marginTop: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {selectedTreatment === t.id && (
                          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke="var(--color-dark)" strokeWidth="1.5" strokeLinecap="round"/>
                          </svg>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-end">
            <button
              onClick={() => selectedTreatment && setStep(2)}
              className="btn-primary"
              style={{ opacity: selectedTreatment ? 1 : 0.4 }}
              disabled={!selectedTreatment}
            >
              Continue →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Date & Time */}
      {step === 2 && (
        <div>
          <button
            onClick={() => setStep(1)}
            className="section-label mb-6 flex items-center gap-2"
            style={{ color: "var(--color-text-light)", background: "none", border: "none", cursor: "pointer", fontSize: "11px" }}
          >
            ← Back
          </button>
          <h2 className="font-heading mb-3" style={{ fontSize: "36px", fontWeight: 400, color: "var(--color-dark)" }}>
            Choose Date &amp; Time
          </h2>
          {selectedTreatmentData && (
            <p className="mb-8" style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--color-primary)" }}>
              {selectedTreatmentData.name} — {selectedTreatmentData.price}
            </p>
          )}

          {/* Date grid */}
          <div className="mb-10">
            <p className="section-label mb-5" style={{ fontSize: "11px" }}>Select a Date</p>
            <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-2">
              {days.map((day) => {
                const isSelected = selectedDate?.toDateString() === day.toDateString();
                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => setSelectedDate(day)}
                    className="flex flex-col items-center py-3 px-2 transition-all duration-200"
                    style={{
                      border: isSelected ? "1px solid var(--color-primary)" : "1px solid var(--color-accent)",
                      background: isSelected ? "var(--color-primary)" : "transparent",
                      borderRadius: "10px",
                      cursor: "pointer",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "9px",
                        color: isSelected ? "var(--color-dark)" : "var(--color-text-light)",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {day.toLocaleDateString("en", { weekday: "short" })}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "20px",
                        fontWeight: 400,
                        color: isSelected ? "var(--color-dark)" : "var(--color-dark)",
                      }}
                    >
                      {day.getDate()}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "9px",
                        color: isSelected ? "var(--color-dark)" : "var(--color-text-light)",
                      }}
                    >
                      {day.toLocaleDateString("en", { month: "short" })}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time slots */}
          <div className="mb-10">
            <p className="section-label mb-5" style={{ fontSize: "11px" }}>Select a Time</p>
            <div className="flex flex-wrap gap-3">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setSelectedTime(slot)}
                  className="px-6 py-3 transition-all duration-200"
                  style={{
                    border: selectedTime === slot ? "1px solid var(--color-primary)" : "1px solid var(--color-accent)",
                    background: selectedTime === slot ? "var(--color-primary)" : "transparent",
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "14px",
                    color: selectedTime === slot ? "var(--color-dark)" : "var(--color-text)",
                    borderRadius: "50px",
                    cursor: "pointer",
                  }}
                >
                  {slot}
                </button>
              ))}
            </div>
            <p className="mt-4" style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "var(--color-text-light)" }}>
              We will confirm your appointment via WhatsApp within 2 hours.
            </p>
          </div>

          <div className="flex justify-between">
            <button onClick={() => setStep(1)} className="btn-outline-dark">← Back</button>
            <button
              onClick={() => selectedDate && selectedTime && setStep(3)}
              className="btn-primary"
              style={{ opacity: selectedDate && selectedTime ? 1 : 0.4 }}
              disabled={!selectedDate || !selectedTime}
            >
              Continue →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Your Details */}
      {step === 3 && (
        <form onSubmit={handleSubmit}>
          <button
            type="button"
            onClick={() => setStep(2)}
            className="section-label mb-6 flex items-center gap-2"
            style={{ color: "var(--color-text-light)", background: "none", border: "none", cursor: "pointer", fontSize: "11px" }}
          >
            ← Back
          </button>
          <h2 className="font-heading mb-3" style={{ fontSize: "36px", fontWeight: 400, color: "var(--color-dark)" }}>
            Your Details
          </h2>
          {selectedTreatmentData && selectedDate && (
            <div
              className="mb-8 p-5"
              style={{ background: "rgba(172,235,163,0.1)", border: "1px solid var(--color-primary)", borderRadius: "20px" }}
            >
              <div className="section-label mb-1" style={{ fontSize: "10px" }}>Your Booking Summary</div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 400, color: "var(--color-dark)" }}>
                {selectedTreatmentData.name}
              </p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--color-text-light)" }}>
                {selectedDate.toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long" })} at {selectedTime}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
            {[
              { key: "firstName", label: "First Name", type: "text", required: true },
              { key: "lastName", label: "Last Name", type: "text", required: true },
              { key: "email", label: "Email Address", type: "email", required: true },
              { key: "whatsapp", label: "WhatsApp Number", type: "tel", required: true },
            ].map((field) => (
              <div key={field.key}>
                <label
                  className="section-label block mb-2"
                  style={{ fontSize: "10px" }}
                >
                  {field.label} {field.required && "*"}
                </label>
                <input
                  type={field.type}
                  required={field.required}
                  value={form[field.key as keyof typeof form] as string}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full px-4 py-3 outline-none transition-all duration-200 focus:ring-1"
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
          </div>

          <div className="mb-6">
            <label className="section-label block mb-2" style={{ fontSize: "10px" }}>
              Special Requests or Health Notes (Optional)
            </label>
            <textarea
              value={form.requests}
              onChange={(e) => setForm({ ...form, requests: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 outline-none resize-none"
              style={{
                border: "1px solid var(--color-accent)",
                background: "transparent",
                fontFamily: "'Jost', sans-serif",
                fontSize: "15px",
                color: "var(--color-dark)",
              }}
              placeholder="Any health conditions, allergies, or preferences we should know about..."
            />
          </div>

          <div className="mb-8 p-5" style={{ background: "#F7FBF5", border: "1px solid var(--color-accent)", borderRadius: "20px" }}>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--color-text-light)", lineHeight: "1.75" }}>
              <strong style={{ color: "var(--color-dark)" }}>Deposit:</strong> A 500 THB deposit is required to confirm your booking.
              You will receive payment instructions via WhatsApp within 2 hours of your request.
            </p>
          </div>

          <label className="flex items-start gap-3 mb-8 cursor-pointer">
            <input
              type="checkbox"
              checked={form.agreed}
              onChange={(e) => setForm({ ...form, agreed: e.target.checked })}
              required
              className="mt-1 flex-shrink-0"
              style={{ accentColor: "var(--color-primary)", width: "16px", height: "16px" }}
            />
            <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--color-text-light)", lineHeight: "1.6" }}>
              I agree to the 24-hour cancellation policy. Cancellations with less than 24 hours notice
              may forfeit the deposit. I understand my booking will be confirmed via WhatsApp.
            </span>
          </label>

          <button
            type="submit"
            className="btn-primary w-full justify-center"
            style={{ padding: "18px", fontSize: "14px" }}
          >
            Request Booking
          </button>
        </form>
      )}
    </div>
  );
}
