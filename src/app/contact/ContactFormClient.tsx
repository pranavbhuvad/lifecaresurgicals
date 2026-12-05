"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappService } from "@/features/whatsapp/whatsapp.service";
import styles from "./contact.module.css";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError("Please fill in your name, phone number, and enquiry message.");
      return;
    }
    setError("");
    const text = [
      "LIFECARE SURGICALS — GENERAL ENQUIRY",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Message: ${message.trim()}`,
    ].join("\n");

    const url = whatsappService.buildChatUrl(text);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <h2 className={styles.formTitle}>Send a Quick Enquiry</h2>
      <p className={styles.formSub}>
        Your message opens directly in WhatsApp so our team can assist you.
      </p>

      <div className={styles.field}>
        <label htmlFor="contact-name" className={styles.label}>
          Full Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-phone" className={styles.label}>
          Mobile Number
        </label>
        <input
          id="contact-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="10-digit mobile number"
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-msg" className={styles.label}>
          Enquiry Message
        </label>
        <textarea
          id="contact-msg"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which surgical, orthopedic, or patient-care product you need..."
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
          WhatsApp has been opened with your enquiry. Please press Send in
          WhatsApp.
        </p>
      ) : null}

      <button type="submit" className={styles.submitBtn}>
        <MessageCircle size={18} aria-hidden="true" />
        <span>Send Enquiry on WhatsApp</span>
      </button>
    </form>
  );
}
