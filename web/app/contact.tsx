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
    const data = new FormData(form);
    // Becomes the subject of the notification email
    data.set("subject", `${String(data.get("name")).trim()} sent you a message from your portfolio`);
    try {
      // Netlify only accepts posts to a static page, so the form is also declared in public/__forms.html.
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!response.ok) throw new Error(`Netlify returned ${response.status}`);
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  return (
    <form name="contact" onSubmit={send} data-reveal>
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="subject" value="New message from your portfolio" />
      {/* Bots fill this in; people never see it */}
      <div hidden><input name="company" tabIndex={-1} autoComplete="off" /></div>
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Your email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Message<textarea name="message" rows={3} required /></label>
      <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status">
        {state === "sent" && "Sent. Thank you, I'll reply by email."}
        {state === "failed" && <>That didn&apos;t send. Please email me at {links.email}.</>}
      </p>
    </form>
  );
}
