//frontend/src/components/contact.tsx

"use client";

import { useState } from "react";
import { site } from "@/content/site";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              Contact
            </p>
            <h2 className="mb-6 text-3xl font-bold text-navy-900 md:text-4xl">
              Request a Quote
            </h2>
            <p className="mb-8 text-gray-600">
              Tell us about your facility and cleaning requirements. We will
              get back to you within one business day.
            </p>
            <div className="space-y-3 text-gray-700">
              <p>
                <span className="font-semibold">Email:</span> {site.email}
              </p>
              <p>
                <span className="font-semibold">Phone:</span> {site.phone}
              </p>
              <p>
                <span className="font-semibold">Address:</span>{" "}
                {site.address.street}, {site.address.zip} {site.address.city}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-accent focus:outline-none"
              />
              <input
                name="company"
                placeholder="Company"
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-accent focus:outline-none"
              />
            </div>
            <input
              name="email"
              type="email"
              required
              placeholder="Email address"
              className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-accent focus:outline-none"
            />
            <input
              name="phone"
              placeholder="Phone number"
              className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-accent focus:outline-none"
            />
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Describe your facility and cleaning needs"
              className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-md bg-navy-900 px-6 py-3 font-semibold text-white transition hover:bg-navy-800 disabled:opacity-50"
            >
              {status === "sending" ? "Sending..." : "Send Request"}
            </button>
            {status === "sent" && (
              <p className="text-sm text-green-600">
                Thank you. We will contact you shortly.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-600">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}