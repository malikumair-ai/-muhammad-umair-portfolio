"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type FormStatus = "idle" | "submitting" | "success" | "error";

const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("company") ?? "").length > 0) {
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`Form submission failed with ${response.status}`);
        }

        setStatus("success");
        setMessage("Message sent. I’ll reply to the email you provided.");
      } else {
        const name = String(data.get("name") ?? "");
        const email = String(data.get("email") ?? "");
        const projectType = String(data.get("projectType") ?? "");
        const body = String(data.get("message") ?? "");
        const subject = encodeURIComponent(`Portfolio enquiry: ${projectType}`);
        const content = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nProject type: ${projectType}\n\n${body}`,
        );

        window.location.href = `mailto:${site.email}?subject=${subject}&body=${content}`;
        setStatus("success");
        setMessage("Your email app should open with the message ready to send.");
      }

      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        `Something went wrong. You can email me directly at ${site.email}.`,
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" autoComplete="name" required />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="projectType">What do you need?</label>
        <select id="projectType" name="projectType" defaultValue="AI/ML role" required>
          <option>AI/ML role</option>
          <option>AI training or evaluation work</option>
          <option>Freelance project</option>
          <option>Collaboration</option>
          <option>Something else</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="A short note about the role, project or problem."
          required
        />
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-foot">
        <button className="btn btn-primary" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>
        <p className="form-note">
          Or email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>

      <p
        className={`form-status ${status === "success" ? "is-success" : ""} ${
          status === "error" ? "is-error" : ""
        }`}
        role={status === "error" ? "alert" : "status"}
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}
