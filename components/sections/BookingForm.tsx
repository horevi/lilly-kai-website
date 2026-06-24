"use client";

import { useState } from "react";

type CategoryType = "treatment" | "circle" | "retreat";

interface BookingItem {
  id: string;
  name: string;
  duration: string;
  price: string;
  fixedTime?: string;
}

interface BookingCategory {
  category: string;
  categoryType: CategoryType;
  items: BookingItem[];
}

const bookingCategories: BookingCategory[] = [
  {
    category: "Treatments",
    categoryType: "treatment",
    items: [
      { id: "anti-aging-skin", name: "Anti Aging & Skin Rejuvenation", duration: "90 min", price: "3,500 THB" },
      { id: "pigmentation", name: "Pigmentation & Uneven Skin Tone", duration: "90 min", price: "3,500 THB" },
      { id: "acne-scars", name: "Acne & Acne Scars", duration: "90 min", price: "3,500 THB" },
      { id: "rosacea-sensitive", name: "Rosacea & Sensitive Skin", duration: "90 min", price: "3,500 THB" },
    ],
  },
  {
    category: "Beauty Circles",
    categoryType: "circle",
    items: [
      { id: "tuesday-circle", name: "Tuesday Morning Circle", duration: "120 min", price: "1,000 THB", fixedTime: "10:00 AM" },
      { id: "thursday-circle", name: "Thursday Evening Circle", duration: "120 min", price: "1,000 THB", fixedTime: "18:00" },
    ],
  },
  {
    category: "Retreats",
    categoryType: "retreat",
    items: [
      { id: "monthly-retreat", name: "Monthly Signature Retreat", duration: "4 Days", price: "30,000 THB" },
    ],
  },
];

const retreatSlots = [
  { id: "july-2026",   month: "July 2026",      days: "8 · 9 · 10 · 11" },
  { id: "aug-2026",    month: "August 2026",     days: "5 · 6 · 7 · 8"   },
  { id: "sep-2026",    month: "September 2026",  days: "2 · 3 · 4 · 5"   },
  { id: "oct-2026",    month: "October 2026",    days: "7 · 8 · 9 · 10"  },
  { id: "nov-2026",    month: "November 2026",   days: "4 · 5 · 6 · 7"   },
  { id: "dec-2026",    month: "December 2026",   days: "2 · 3 · 4 · 5"   },
];

const timeSlots = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

function getCategoryType(id: string): CategoryType | null {
  for (const cat of bookingCategories) {
    if (cat.items.some((i) => i.id === id)) return cat.categoryType;
  }
  return null;
}

function getItem(id: string): BookingItem | null {
  for (const cat of bookingCategories) {
    const found = cat.items.find((i) => i.id === id);
    if (found) return found;
  }
  return null;
}

function getUpcomingDaysOfWeek(targetDay: number, count: number): Date[] {
  const dates: Date[] = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (dates.length < count) {
    if (d.getDay() === targetDay) dates.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return dates;
}

function generateNextDays(count: number): Date[] {
  const today = new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    return d;
  });
}

export default function BookingForm({ initialId }: { initialId?: string }) {
  const [step, setStep] = useState(initialId ? 2 : 1);
  const [selectedId, setSelectedId] = useState(initialId || "");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedRetreatSlot, setSelectedRetreatSlot] = useState("");
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", whatsapp: "", requests: "", agreed: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const categoryType = getCategoryType(selectedId);
  const selectedItem = getItem(selectedId);

  const circleFixedTime = selectedId === "tuesday-circle" ? "10:00 AM" : selectedId === "thursday-circle" ? "18:00" : "";
  const circleDayOfWeek  = selectedId === "tuesday-circle" ? 2 : selectedId === "thursday-circle" ? 4 : -1;
  const circleDates      = circleDayOfWeek >= 0 ? getUpcomingDaysOfWeek(circleDayOfWeek, 10) : [];
  const treatmentDays    = generateNextDays(30);

  const canProceedStep2 =
    (categoryType === "treatment" && selectedDate !== null && selectedTime !== "") ||
    (categoryType === "circle"    && selectedDate !== null) ||
    (categoryType === "retreat"   && selectedRetreatSlot !== "");

  const step2Label =
    categoryType === "retreat" ? "Choose Month" :
    categoryType === "circle"  ? "Choose Date"  : "Date & Time";

  const summaryLine = (() => {
    if (categoryType === "treatment" && selectedDate && selectedTime)
      return `${selectedDate.toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long" })} at ${selectedTime}`;
    if (categoryType === "circle" && selectedDate)
      return `${selectedDate.toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long" })} at ${circleFixedTime}`;
    if (categoryType === "retreat" && selectedRetreatSlot) {
      const slot = retreatSlots.find((s) => s.id === selectedRetreatSlot);
      if (slot) return `${slot.days} ${slot.month}`;
    }
    return "";
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // ── Thank you ──────────────────────────────────────────────────────────────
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
            style={{ fontFamily: "'Jost', sans-serif", fontSize: "17px", color: "var(--color-text)", lineHeight: "1.85" }}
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
          <div className="mx-auto mt-4 mb-8" style={{ width: "60px", height: "1px", background: "var(--color-primary)" }} />
          <a href="https://wa.me/66638036384" target="_blank" rel="noopener noreferrer" className="btn-primary">
            Message Us on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  // ── Step indicator ─────────────────────────────────────────────────────────
  const stepLabels = ["Choose", step2Label, "Your Details"];

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">

      <div className="flex items-center justify-center gap-2 mb-16">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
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
              style={{ fontSize: "10px", color: step === s ? "var(--color-primary)" : "var(--color-text-light)" }}
            >
              {stepLabels[s - 1]}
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

      {/* ── Step 1: Choose ──────────────────────────────────────────────────── */}
      {step === 1 && (
        <div>
          <h2
            className="font-heading mb-3"
            style={{ fontSize: "36px", fontWeight: 400, color: "var(--color-dark)" }}
          >
            Choose Your Experience
          </h2>
          <p
            className="mb-10"
            style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text-light)" }}
          >
            Select from our treatments, beauty circles, or signature retreats.
          </p>

          <div className="space-y-10">
            {bookingCategories.map((cat, catIndex) => (
              <div key={cat.category}>
                {catIndex > 0 && (
                  <div style={{ height: "1px", background: "var(--color-accent)", marginBottom: "32px" }} />
                )}
                <p className="section-label mb-5" style={{ fontSize: "11px", color: "var(--color-primary-dark)" }}>
                  {cat.category}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cat.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      className="text-left p-5 transition-all duration-300"
                      style={{
                        border: selectedId === item.id ? "1px solid var(--color-primary)" : "1px solid var(--color-accent)",
                        background: selectedId === item.id ? "rgba(172,235,163,0.1)" : "transparent",
                        borderRadius: "20px",
                        cursor: "pointer",
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "16px", fontWeight: 400, color: "var(--color-dark)", marginBottom: "4px", lineHeight: "1.3" }}>
                            {item.name}
                          </div>
                          <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "var(--color-text-light)", marginBottom: "8px", letterSpacing: "0.04em" }}>
                            {item.duration}{item.fixedTime ? ` · ${item.fixedTime}` : ""}
                          </div>
                        </div>
                        <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", fontWeight: 600, color: "var(--color-primary-dark)", flexShrink: 0, whiteSpace: "nowrap" }}>
                          {item.price}
                        </div>
                      </div>
                      <div
                        style={{
                          width: "20px", height: "20px",
                          border: `1px solid ${selectedId === item.id ? "var(--color-primary)" : "var(--color-accent)"}`,
                          borderRadius: "50%",
                          background: selectedId === item.id ? "var(--color-primary)" : "transparent",
                          marginTop: "8px",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        {selectedId === item.id && (
                          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke="var(--color-dark)" strokeWidth="1.5" strokeLinecap="round" />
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
              onClick={() => selectedId && setStep(2)}
              className="btn-primary"
              style={{ opacity: selectedId ? 1 : 0.4 }}
              disabled={!selectedId}
            >
              Continue →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 2: Date / Time / Month ─────────────────────────────────────── */}
      {step === 2 && (
        <div>
          <button
            onClick={() => setStep(1)}
            className="section-label mb-8 flex items-center gap-2"
            style={{ color: "var(--color-text-light)", background: "none", border: "none", cursor: "pointer", fontSize: "11px" }}
          >
            ← Back
          </button>

          {/* Selected item summary */}
          {selectedItem && (
            <div className="mb-8 pb-8" style={{ borderBottom: "1px solid var(--color-accent)" }}>
              <div className="section-label mb-1" style={{ fontSize: "10px", color: "var(--color-text-light)" }}>
                Selected
              </div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "30px", fontWeight: 400, color: "var(--color-dark)", lineHeight: 1.15 }}>
                {selectedItem.name}
              </p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--color-primary-dark)", fontWeight: 600, marginTop: "5px", letterSpacing: "0.04em" }}>
                {selectedItem.price} &nbsp;·&nbsp; {selectedItem.duration}
              </p>
            </div>
          )}

          {/* ─── TREATMENTS: any day + time ─── */}
          {categoryType === "treatment" && (
            <>
              <h2 className="font-heading mb-8" style={{ fontSize: "30px", fontWeight: 400, color: "var(--color-dark)" }}>
                Choose Date &amp; Time
              </h2>

              <div className="mb-10">
                <p className="section-label mb-5" style={{ fontSize: "11px" }}>Select a Date</p>
                <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-2">
                  {treatmentDays.map((day) => {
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
                        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: isSelected ? "var(--color-dark)" : "var(--color-text-light)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                          {day.toLocaleDateString("en", { weekday: "short" })}
                        </span>
                        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: 400, color: "var(--color-dark)" }}>
                          {day.getDate()}
                        </span>
                        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: isSelected ? "var(--color-dark)" : "var(--color-text-light)" }}>
                          {day.toLocaleDateString("en", { month: "short" })}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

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
            </>
          )}

          {/* ─── CIRCLES: fixed day-of-week + fixed time ─── */}
          {categoryType === "circle" && (
            <>
              <h2 className="font-heading mb-6" style={{ fontSize: "30px", fontWeight: 400, color: "var(--color-dark)" }}>
                Choose Your Date
              </h2>

              {/* Fixed time badge */}
              <div
                className="inline-flex items-center gap-3 mb-10 px-5 py-3"
                style={{ background: "rgba(172,235,163,0.12)", border: "1px solid var(--color-accent)", borderRadius: "50px" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-dark)" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
                </svg>
                <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--color-primary-dark)", fontWeight: 600 }}>
                  Fixed time: {circleFixedTime}
                </span>
                <span style={{ width: "3px", height: "3px", borderRadius: "50%", background: "var(--color-accent)", display: "inline-block" }} />
                <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--color-text-light)" }}>
                  120 min
                </span>
              </div>

              <div className="mb-10">
                <p className="section-label mb-5" style={{ fontSize: "11px" }}>
                  {selectedId === "tuesday-circle" ? "Available Tuesdays" : "Available Thursdays"}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {circleDates.map((day) => {
                    const isSelected = selectedDate?.toDateString() === day.toDateString();
                    return (
                      <button
                        key={day.toISOString()}
                        onClick={() => setSelectedDate(day)}
                        className="flex flex-col items-center py-5 px-3 transition-all duration-200"
                        style={{
                          border: isSelected ? "1px solid var(--color-primary)" : "1px solid var(--color-accent)",
                          background: isSelected ? "var(--color-primary)" : "transparent",
                          borderRadius: "18px",
                          cursor: "pointer",
                        }}
                      >
                        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", color: isSelected ? "var(--color-dark)" : "var(--color-text-light)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "6px" }}>
                          {day.toLocaleDateString("en", { weekday: "short" })}
                        </span>
                        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "30px", fontWeight: 400, color: "var(--color-dark)", lineHeight: 1 }}>
                          {day.getDate()}
                        </span>
                        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", color: isSelected ? "var(--color-dark)" : "var(--color-text-light)", marginTop: "6px" }}>
                          {day.toLocaleDateString("en", { month: "short" })}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "var(--color-text-light)" }}>
                We will confirm your place via WhatsApp within 2 hours.
              </p>
            </>
          )}

          {/* ─── RETREATS: month slot picker ─── */}
          {categoryType === "retreat" && (
            <>
              <h2 className="font-heading mb-4" style={{ fontSize: "30px", fontWeight: 400, color: "var(--color-dark)" }}>
                Choose Your Month
              </h2>
              <p className="mb-10" style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text-light)", lineHeight: "1.75" }}>
                Each retreat runs for 4 consecutive days. Select the month that works for you.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {retreatSlots.map((slot) => {
                  const isSelected = selectedRetreatSlot === slot.id;
                  const monthName = slot.month.split(" ")[0];
                  return (
                    <button
                      key={slot.id}
                      onClick={() => setSelectedRetreatSlot(slot.id)}
                      className="text-left transition-all duration-300"
                      style={{
                        border: isSelected ? "1px solid var(--color-primary)" : "1px solid var(--color-accent)",
                        background: isSelected ? "rgba(172,235,163,0.1)" : "white",
                        borderRadius: "20px",
                        cursor: "pointer",
                        overflow: "hidden",
                      }}
                    >
                      {/* Card top */}
                      <div className="flex items-start justify-between gap-3 p-6 pb-4">
                        <div>
                          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: 400, color: "var(--color-dark)", lineHeight: 1.1 }}>
                            {slot.month}
                          </div>
                          <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", letterSpacing: "0.08em", marginTop: "6px", color: isSelected ? "var(--color-primary-dark)" : "var(--color-text-light)" }}>
                            {slot.days}&nbsp;&nbsp;{monthName}
                          </div>
                        </div>
                        <div
                          style={{
                            width: "22px", height: "22px", flexShrink: 0,
                            border: `1px solid ${isSelected ? "var(--color-primary)" : "var(--color-accent)"}`,
                            borderRadius: "50%",
                            background: isSelected ? "var(--color-primary)" : "transparent",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            marginTop: "4px",
                          }}
                        >
                          {isSelected && (
                            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                              <path d="M2 6l3 3 5-5" stroke="var(--color-dark)" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                          )}
                        </div>
                      </div>
                      {/* Card footer */}
                      <div
                        className="px-6 py-3"
                        style={{
                          borderTop: `1px solid ${isSelected ? "rgba(172,235,163,0.35)" : "var(--color-accent)"}`,
                          background: isSelected ? "rgba(172,235,163,0.08)" : "#F7FBF5",
                        }}
                      >
                        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", color: "var(--color-text-light)", letterSpacing: "0.08em" }}>
                          4 Days &nbsp;·&nbsp; 30,000 THB
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "var(--color-text-light)" }}>
                Places are limited. We will confirm your retreat via WhatsApp within 2 hours.
              </p>
            </>
          )}

          <div className="flex justify-between mt-10">
            <button onClick={() => setStep(1)} className="btn-outline-dark">← Back</button>
            <button
              onClick={() => canProceedStep2 && setStep(3)}
              className="btn-primary"
              style={{ opacity: canProceedStep2 ? 1 : 0.4 }}
              disabled={!canProceedStep2}
            >
              Continue →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 3: Your Details ─────────────────────────────────────────────── */}
      {step === 3 && (
        <form onSubmit={handleSubmit}>
          <button
            type="button"
            onClick={() => setStep(2)}
            className="section-label mb-8 flex items-center gap-2"
            style={{ color: "var(--color-text-light)", background: "none", border: "none", cursor: "pointer", fontSize: "11px" }}
          >
            ← Back
          </button>
          <h2 className="font-heading mb-3" style={{ fontSize: "36px", fontWeight: 400, color: "var(--color-dark)" }}>
            Your Details
          </h2>

          {/* Booking summary */}
          {selectedItem && summaryLine && (
            <div
              className="mb-8 p-5"
              style={{ background: "rgba(172,235,163,0.1)", border: "1px solid var(--color-primary)", borderRadius: "20px" }}
            >
              <div className="section-label mb-1" style={{ fontSize: "10px" }}>Your Booking Summary</div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 400, color: "var(--color-dark)" }}>
                {selectedItem.name}
              </p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--color-text-light)", marginTop: "3px" }}>
                {summaryLine}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
            {[
              { key: "firstName", label: "First Name",      type: "text",  required: true },
              { key: "lastName",  label: "Last Name",       type: "text",  required: true },
              { key: "email",     label: "Email Address",   type: "email", required: true },
              { key: "whatsapp",  label: "WhatsApp Number", type: "tel",   required: true },
            ].map((field) => (
              <div key={field.key}>
                <label className="section-label block mb-2" style={{ fontSize: "10px" }}>
                  {field.label} {field.required && "*"}
                </label>
                <input
                  type={field.type}
                  required={field.required}
                  value={form[field.key as keyof typeof form] as string}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full px-4 py-3 outline-none transition-all duration-200"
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

          <button type="submit" className="btn-primary w-full justify-center" style={{ padding: "18px", fontSize: "14px" }}>
            Request Booking
          </button>
        </form>
      )}
    </div>
  );
}
