"use client";

import type { FormEvent } from "react";
import { whatsappUrl } from "@/app/content";

export default function ContactForm() {
  // There is no enquiry inbox yet, so the details open as a WhatsApp message.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const help = String(data.get("message")).trim();
    const message = [
      "Hello, I would like to request a call.",
      `Name: ${data.get("name")}`,
      `Mobile: ${data.get("phone")}`,
      help && `Help needed: ${help}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Full name
        <input autoComplete="name" name="name" required />
      </label>
      <label>
        Mobile number
        <input autoComplete="tel" name="phone" required type="tel" />
      </label>
      <label className="span-all">
        What would you like help with?
        <textarea name="message" rows={3} />
      </label>
      <button className="button button-yellow span-all" type="submit">
        Request a call
      </button>
      <p className="fine-print span-all">
        This opens WhatsApp with your details filled in, ready for you to send.
      </p>
    </form>
  );
}
