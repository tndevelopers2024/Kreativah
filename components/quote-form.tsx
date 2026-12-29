"use client";

import { useState } from "react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { PillButton } from "./button";

const field = "mt-1.5 block w-full rounded-xl border border-ink/20 bg-paper px-4 py-3 text-base";

/**
 * Sends the enquiry through the visitor's own WhatsApp or email app, so no server is needed.
 * `contact` is the phone number or email already typed above, `service` the name of a service to tick beforehand.
 */
export function QuoteForm({ contact = "", service }: { contact?: string; service?: string }) {
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const needs = data.getAll("service").join(", ");
    const summary = [
      `Name: ${get("name")}`,
      get("business") && `Business: ${get("business")}`,
      `Phone or email: ${get("contact")}`,
      needs && `Interested in: ${needs}`,
    ].filter(Boolean);
    const text = `${summary.join("\n")}\n\n${get("details")}`;
    setMessage(text);
    setCopied(false);
    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(text)}`;
    }
  }

  const channel = site.whatsapp ? "WhatsApp" : site.email ? "your email app" : null;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label>
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label>
          Business name (optional)
          <input name="business" autoComplete="organization" className={field} />
        </label>
      </div>
      <label>
        Phone number or email
        <input name="contact" required defaultValue={contact} className={field} />
      </label>
      <fieldset>
        <legend>What do you need? Choose any that apply.</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {services.map((s) => (
            <label key={s.slug} className="cursor-pointer rounded-full border border-ink/20 px-4 py-2 text-base max-sm:px-3 max-sm:text-[0.8125rem] has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-red">
              <input type="checkbox" name="service" value={s.name} defaultChecked={s.name === service} className="sr-only" />
              {s.name}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        About the project
        <textarea name="details" required rows={5} aria-describedby="details-hint" className={field} />
        <span id="details-hint" className="mt-1.5 block text-sm text-ash">
          What you sell, who buys it, and any deadline or budget you have in mind.
        </span>
      </label>
      <div>
        <PillButton>{channel ? `Continue in ${channel}` : "Prepare my request"}</PillButton>
      </div>
      <div role="status">
        {message && (
          <div className="rounded-lg bg-mist p-6">
            <p>
              {channel
                ? `Your request is ready in ${channel}. Press send there to finish. If it did not open, copy the text below.`
                : "Your request has not been sent. Online requests are not connected yet, so copy the text below to keep it."}
            </p>
            <pre className="mt-4 font-sans text-base break-words whitespace-pre-wrap">{message}</pre>
            <button
              type="button"
              className="link mt-4"
              onClick={() => navigator.clipboard.writeText(message).then(() => setCopied(true), () => setCopied(false))}
            >
              {copied ? "Copied" : "Copy text"}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
