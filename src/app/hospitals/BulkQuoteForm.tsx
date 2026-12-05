"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappService } from "@/features/whatsapp/whatsapp.service";
import styles from "./hospitals.module.css";

export function BulkQuoteForm() {
  const [organization, setOrganization] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [requirements, setRequirements] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!organization.trim() || !contactPerson.trim() || !phone.trim() || !requirements.trim()) {
      setError("Please complete all required bulk quote fields.");
      return;
    }
    setError("");

    const message = [
      "LIFECARE SURGICALS — HOSPITAL & BULK QUOTE ENQUIRY",
      "",
      `Organization: ${organization.trim()}`,
      `Contact Person: ${contactPerson.trim()}`,
      `Phone: ${phone.trim()}`,
      "",
      "Required Items & Quantities:",
      requirements.trim(),
    ].join("\n");

    window.open(
      whatsappService.buildChatUrl(message),
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <h2 className={styles.formTitle}>Request a Bulk Quote</h2>

      <div className={styles.field}>
        <label htmlFor="bulk-org" className={styles.label}>
          Hospital / Clinic / Distributor Name
        </label>
        <input
          id="bulk-org"
          type="text"
          value={organization}
          onChange={(e) => setOrganization(e.target.value)}
          placeholder="Organization name"
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="bulk-person" className={styles.label}>
          Contact Person
        </label>
        <input
          id="bulk-person"
          type="text"
          value={contactPerson}
          onChange={(e) => setContactPerson(e.target.value)}
          placeholder="Your full name"
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="bulk-phone" className={styles.label}>
          Mobile Number
        </label>
        <input
          id="bulk-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="10-digit mobile number"
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="bulk-req" className={styles.label}>
          Products &amp; Approximate Quantities
        </label>
        <textarea
          id="bulk-req"
          rows={4}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="List required surgical, orthopedic, or hygiene items and quantities..."
          className={styles.textarea}
        />
      </div>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      {sent ? (
        <p className={styles.status} role="status">
          WhatsApp has been opened with your bulk quote enquiry. Please press
          Send in WhatsApp.
        </p>
      ) : null}

      <button type="submit" className={styles.submitBtn}>
        <MessageCircle size={18} aria-hidden="true" />
        <span>Send Bulk Quote via WhatsApp</span>
      </button>
    </form>
  );
}
