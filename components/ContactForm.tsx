"use client";

import { useState, type FormEvent } from "react";
import { Calendar, CheckCircle2, MessageCircle, Send } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/site-config";

type FormStatus = "idle" | "submitting" | "success" | "fallback";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [whatsappPrefill, setWhatsappPrefill] = useState<string>(
    BUSINESS_INFO.whatsappHref
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const guests = String(formData.get("guests") || "2");
    const date = String(formData.get("date") || "");
    const seating = String(formData.get("seating") || "Outdoor Courtyard");
    const notes = String(formData.get("message") || "").trim();

    const prefilledMsg = encodeURIComponent(
      `Hi Cafe Perch Lucknow! Table / Event Request:\nName: ${name}\nPhone: ${phone}\nGuests: ${guests}\nDate & Time: ${date || "Flexible"}\nSeating: ${seating}\nNotes: ${notes || "N/A"}`
    );
    setWhatsappPrefill(
      `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${prefilledMsg}`
    );

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey || accessKey === "your_web3forms_access_key_here") {
      setStatus("fallback");
      return;
    }

    formData.append("access_key", accessKey);
    formData.append("subject", `Cafe Perch Table Inquiry from ${name}`);
    formData.append("from_name", "Cafe Perch Lucknow Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (result.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("fallback");
        setErrorMessage(
          result.message ||
            "Could not deliver via web form right now. Please confirm directly on WhatsApp."
        );
      }
    } catch {
      setStatus("fallback");
      setErrorMessage(
        "Network interruption while sending. Use the instant WhatsApp button below to confirm your table."
      );
    }
  }

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="flex items-center gap-3.5">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C8A27B]/50 bg-[#120E0B] text-[#C8A27B]">
          <Calendar className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="script-accent text-2xl">Table Concierge</p>
          <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#120E0B]">
            Reserve a Table or Event
          </h2>
          <p className="mt-0.5 text-sm text-[#1C1612]/80">
            Powered by Web3Forms with instant WhatsApp confirmation.
          </p>
        </div>
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-[#C8A27B]/50 bg-[#D9C3B0]/35 p-6 text-[#120E0B]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-[#120E0B]"
              aria-hidden="true"
            />
            <div className="space-y-2">
              <h3 className="font-serif text-xl font-semibold text-[#120E0B]">
                Inquiry Received — See You at Cafe Perch!
              </h3>
              <p className="text-sm leading-relaxed text-[#1C1612]/85">
                Our Aliganj team has received your table or event booking request
                and will confirm shortly. Need urgent seating? Message us
                directly on WhatsApp.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="btn-secondary py-2 px-4 text-xs"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Honeypot spam protection for Web3Forms */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1612]"
              >
                Full Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="Aarav Sharma"
                className="w-full rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]/85 px-4 py-3 text-sm text-[#120E0B] placeholder:text-[#1C1612]/45 transition-colors focus:border-[#C8A27B] focus:outline-none focus:ring-2 focus:ring-[#C8A27B]/35"
              />
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1612]"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                required
                placeholder="078809 31148"
                className="w-full rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]/85 px-4 py-3 text-sm text-[#120E0B] placeholder:text-[#1C1612]/45 transition-colors focus:border-[#C8A27B] focus:outline-none focus:ring-2 focus:ring-[#C8A27B]/35"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1612]"
              >
                Email Address *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]/85 px-4 py-3 text-sm text-[#120E0B] placeholder:text-[#1C1612]/45 transition-colors focus:border-[#C8A27B] focus:outline-none focus:ring-2 focus:ring-[#C8A27B]/35"
              />
            </div>

            <div>
              <label
                htmlFor="contact-guests"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1612]"
              >
                Number of Guests
              </label>
              <select
                id="contact-guests"
                name="guests"
                defaultValue="2 Guests"
                className="w-full rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]/95 px-4 py-3 text-sm text-[#120E0B] transition-colors focus:border-[#C8A27B] focus:outline-none focus:ring-2 focus:ring-[#C8A27B]/35"
              >
                <option value="1 Guest (Solo Work)">1 Guest (Solo Work)</option>
                <option value="2 Guests">2 Guests</option>
                <option value="3-5 Guests">3–5 Guests</option>
                <option value="6-10 Guests (Group Hangout)">
                  6–10 Guests (Group Hangout)
                </option>
                <option value="10+ Guests (Private Event)">
                  10+ Guests (Private Event)
                </option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-date"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1612]"
              >
                Preferred Date &amp; Time
              </label>
              <input
                id="contact-date"
                name="date"
                type="text"
                placeholder="e.g., Saturday, 6:30 PM"
                className="w-full rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]/85 px-4 py-3 text-sm text-[#120E0B] placeholder:text-[#1C1612]/45 transition-colors focus:border-[#C8A27B] focus:outline-none focus:ring-2 focus:ring-[#C8A27B]/35"
              />
            </div>

            <div>
              <label
                htmlFor="contact-seating"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1612]"
              >
                Seating Preference
              </label>
              <select
                id="contact-seating"
                name="seating"
                defaultValue="Outdoor Courtyard (Fairy Lights)"
                className="w-full rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]/95 px-4 py-3 text-sm text-[#120E0B] transition-colors focus:border-[#C8A27B] focus:outline-none focus:ring-2 focus:ring-[#C8A27B]/35"
              >
                <option value="Outdoor Courtyard (Fairy Lights)">
                  Outdoor Courtyard (Fairy Lights)
                </option>
                <option value="Indoor Work-Friendly Lounge">
                  Indoor Work-Friendly Lounge
                </option>
                <option value="Mural Patio Table">Mural Patio Table</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1C1612]"
            >
              Special Requests or Event Notes
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="Birthday setup, vegan/eggless platter request, or quiet power-outlet table..."
              className="w-full rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]/85 px-4 py-3 text-sm text-[#120E0B] placeholder:text-[#1C1612]/45 transition-colors focus:border-[#C8A27B] focus:outline-none focus:ring-2 focus:ring-[#C8A27B]/35"
            />
          </div>

          {status === "fallback" && (
            <div
              role="alert"
              className="rounded-xl border border-[#C8A27B]/50 bg-[#D9C3B0]/35 p-4 text-sm text-[#1C1612]"
            >
              <p className="font-semibold text-[#120E0B]">
                {errorMessage ||
                  "Direct WhatsApp booking is ready for your request!"}
              </p>
              <a
                href={whatsappPrefill}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-3 w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send This Booking on WhatsApp
              </a>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-primary w-full sm:w-auto disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status === "submitting" ? "Sending Inquiry..." : "Send Message"}
            </button>

            <a
              href={whatsappPrefill}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#C8A27B]" aria-hidden="true" />
              Book via WhatsApp
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
