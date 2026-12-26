"use client";

import { FormEvent, useState } from "react";

export default function BookingSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="book" className="booking-split compact-section">
      <article id="request-assessment">
        <p className="eyebrow">New Patients</p>
        <h2>Request an Assessment</h2>
        {submitted ? (
          <p className="booking-success" role="status">Thank you. Your request is ready for follow-up. We will contact you to confirm the next step.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>Full Name<input name="name" placeholder="Enter your full name" required /></label>
            <label>Mobile / WhatsApp<input name="phone" placeholder="+91 98200 12345" required /></label>
            <label>Primary Concern<textarea name="concern" placeholder="Briefly describe your symptoms or goal" required /></label>
            <button className="button primary" type="submit">Submit Request</button>
          </form>
        )}
      </article>
      <article>
        <p className="eyebrow">Existing Patients</p>
        <h2>Book a Follow-up</h2>
        <p>Log in to review your plan, see prescribed exercises and schedule the next session.</p>
        <a className="button secondary" href="/patient-login">Patient Login then Book Follow-up</a>
      </article>
    </section>
  );
}
