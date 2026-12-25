"use client";

import { useState, type FormEvent } from "react";
import { links } from "./content";

type State = "idle" | "sending" | "sent" | "failed";

export default function Contact() {
  const [state, setState] = useState<State>("idle");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setState("sending");
    try {
      // Same EmailJS service as the previous site. These ids are public by design.
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_q5amvka",
          template_id: "template_p9cnh8c",
          user_id: "TF-tECVX1YmMHFdG8",
          template_params: Object.fromEntries(new FormData(form)),
        }),
      });
      if (!response.ok) throw new Error(`EmailJS returned ${response.status}`);
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  return (
    <form onSubmit={send} data-reveal>
      <label>Your name<input name="user_name" autoComplete="name" required /></label>
      <label>Your email<input name="user_email" type="email" autoComplete="email" required /></label>
      <label>Message<textarea name="user_project" rows={3} required /></label>
      <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status">
        {state === "sent" && "Sent. Thank you, I'll reply by email."}
        {state === "failed" && <>That didn&apos;t send. Please email me at {links.email}.</>}
      </p>
    </form>
  );
}
