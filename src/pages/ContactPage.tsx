import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { buildWhatsAppLink, STORE_CONFIG } from "../config/storeConfig";

export function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError("Please complete your name, phone number, and message.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[#E5E2DC] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
          Kathmandu, Nepal
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#0F0F0F] sm:text-5xl">
          Contact GKC STORE
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#4A4845]">
          Reach out for sizing advice, Cash on Delivery scheduling inside
          Kathmandu Valley, or studio inquiries in New Baneshwar.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Store Info Cards */}
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-[#E5E2DC] bg-[#F5F1EB] p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0F0F0F]" />
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#6B6966]">
                  Store Location
                </h2>
                <p className="mt-1 text-base font-semibold text-[#0F0F0F]">
                  {STORE_CONFIG.brandName}
                </p>
                <p className="text-sm text-[#4A4845]">
                  {STORE_CONFIG.location.fullAddress}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0F0F0F]" />
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#6B6966]">
                  Direct Phone
                </h2>
                <a
                  href={STORE_CONFIG.contact.telHref}
                  className="mt-1 block font-mono text-base font-semibold text-[#0F0F0F] hover:underline"
                >
                  {STORE_CONFIG.contact.phoneInternational}
                </a>
                <p className="text-xs text-[#6B6966]">
                  Local format: {STORE_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0F0F0F]" />
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#6B6966]">
                  Store Hours
                </h2>
                <p className="mt-1 text-sm text-[#4A4845]">
                  {STORE_CONFIG.location.hours}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppLink(
                  "Hello GKC STORE, I would like to inquire about your products."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-[#0F0F0F] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp ({STORE_CONFIG.contact.phoneInternational})
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-serif text-2xl font-semibold text-[#0F0F0F]">
            Send an Inquiry
          </h2>
          <p className="mt-1 text-xs text-[#6B6966]">
            Frontend contact preview. For immediate response, please use the
            WhatsApp button to reach {STORE_CONFIG.contact.phoneInternational}.
          </p>

          {submitted ? (
            <div className="mt-6 border border-[#E5E2DC] bg-[#F5F1EB] p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0F0F0F]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0F0F0F]">
                    Inquiry Preview Recorded
                  </h3>
                  <p className="mt-1 text-xs text-[#4A4845]">
                    Thank you, {name}. Because this is currently a frontend
                    prototype without a mail server, you can also forward your
                    message directly to our WhatsApp for immediate assistance.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppLink(
                        `Hello GKC STORE, my name is ${name} (${phone}). ${message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#0F0F0F] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setPhone("");
                        setMessage("");
                      }}
                      className="border border-[#0F0F0F] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#0F0F0F]"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full border border-[#E5E2DC] px-3.5 py-2.5 text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98XXXXXXXX"
                    className="mt-1.5 w-full border border-[#E5E2DC] px-3.5 py-2.5 font-mono text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about sizes, Kathmandu Valley delivery, or styling..."
                  className="mt-1.5 w-full border border-[#E5E2DC] px-3.5 py-2.5 text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#991B1B]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#0F0F0F] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
