"use client";

import { useState, type FormEvent } from "react";

const GHL_WEBHOOK_URL = process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL ?? "";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(false);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch(GHL_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Webhook request failed");
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="bg-surface">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left column - Info */}
          <div className="flex flex-col gap-10">
            <div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-deep-navy mb-6">
                Let&apos;s Build Your Dream Landscape
              </h1>
              <p className="text-lg text-slate-600 max-w-lg">
                Whether it&apos;s a premium hardscape project or meticulous lawn
                maintenance, our team is ready to bring excellence to your
                outdoor space.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm border border-slate-100">
                  <span className="material-symbols-outlined">phone</span>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    Call Us
                  </p>
                  <a
                    className="text-xl font-bold text-deep-navy hover:text-primary transition-colors"
                    href="tel:+12083536622"
                  >
                    (208) 353-6622
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm border border-slate-100">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    Email Us
                  </p>
                  <a
                    className="text-xl font-bold text-deep-navy hover:text-primary transition-colors"
                    href="mailto:allin1enterprises@deanshupe.com"
                  >
                    allin1enterprises@deanshupe.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm border border-slate-100">
                  <span className="material-symbols-outlined">
                    location_on
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    Service Area
                  </p>
                  <p className="text-xl font-bold text-deep-navy">
                    Boise, Eagle, &amp; Meridian, ID
                  </p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-200 border-4 border-white shadow-lg">
              <div
                className="absolute inset-0 grayscale opacity-50"
                style={{
                  backgroundImage: `url("/images/landscape-design.jpg")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="absolute inset-0 bg-deep-navy/10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span
                  className="material-symbols-outlined text-primary text-5xl drop-shadow-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  location_on
                </span>
                <div className="bg-white px-3 py-1 rounded-full shadow-md mt-1">
                  <p className="text-xs font-bold text-deep-navy whitespace-nowrap">
                    Treasure Valley Experts
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Form */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
              <h3 className="font-display text-2xl font-bold text-deep-navy mb-8">
                Tell us about your project
              </h3>

              {submitted ? (
                <div className="text-center py-12">
                  <span className="material-symbols-outlined text-primary text-6xl mb-4">
                    check_circle
                  </span>
                  <h4 className="font-display text-2xl font-bold text-deep-navy mb-2">
                    Thank You!
                  </h4>
                  <p className="text-slate-600">
                    We&apos;ll be in touch within 24 hours to discuss your
                    project.
                  </p>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">
                        Name
                      </label>
                      <input
                        name="name"
                        className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary h-12 px-4 transition-all"
                        placeholder="John Doe"
                        type="text"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">
                        Phone
                      </label>
                      <input
                        name="phone"
                        className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary h-12 px-4 transition-all"
                        placeholder="(208) 555-0123"
                        type="tel"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">
                      Email Address
                    </label>
                    <input
                      name="email"
                      className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary h-12 px-4 transition-all"
                      placeholder="john@example.com"
                      type="email"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary p-4 transition-all"
                      placeholder="Briefly describe what you're looking for (e.g., custom deck, lawn care, landscape design)..."
                      rows={4}
                      required
                    />
                  </div>

                  {error && (
                    <p className="text-red-600 text-sm font-medium text-center">
                      Something went wrong. Please try again or call us directly.
                    </p>
                  )}

                  <button
                    className="w-full rounded-lg h-14 bg-primary text-white text-lg font-bold hover:bg-primary-hover transition-all shadow-lg hover:shadow-xl mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
                    type="submit"
                    disabled={submitting}
                  >
                    {submitting ? "Sending..." : "Submit Inquiry"}
                  </button>
                </form>
              )}
            </div>

            <div className="bg-royal-blue rounded-xl py-3 px-6 flex items-center justify-center gap-4 text-white shadow-md">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-sm text-yellow-400"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-sm font-medium">
                Rated 5.0 on Google &amp; Nextdoor
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
