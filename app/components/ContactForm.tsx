"use client";

import { useState } from "react";
import { business } from "../content";

// No backend needed: the form opens the visitor's email app with the
// request pre-filled and addressed to the business.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const subject = `Quote request: ${get("service")} (${get("name")})`;
    const body = [
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Address / City: ${get("address")}`,
      `Service needed: ${get("service")}`,
      "",
      get("message"),
    ].join("\n");

    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label>
          Name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
      </div>
      <label>
        Address or city
        <input name="address" autoComplete="street-address" />
      </label>
      <label>
        What do you need?
        <select name="service" defaultValue="Weekly Pool Service">
          <option>Weekly Pool Service</option>
          <option>Pool + Spa Service</option>
          <option>Equipment Repair</option>
          <option>Green Pool Rescue</option>
          <option>Filter Cleaning</option>
          <option>One-Time Cleanup</option>
          <option>Something else</option>
        </select>
      </label>
      <label>
        Tell us about your pool
        <textarea
          name="message"
          rows={4}
          placeholder="Pool size, spa, equipment issues, best time to reach you…"
        />
      </label>
      <button type="submit" className="btn btn-primary btn-block">
        Request my free quote
      </button>
      {sent && (
        <p className="form-note" role="status">
          Your email app should open with your request filled in. If it doesn&apos;t, call
          or text us at <a href={business.phoneHref}>{business.phoneDisplay}</a>.
        </p>
      )}
    </form>
  );
}
