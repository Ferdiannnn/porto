"use client";

import { useState, type FormEvent } from "react";
import type { PortfolioCopy } from "./copy";
import { Icon } from "./icons";

export function ContactForm({ email, text }: { email?: string; text: PortfolioCopy["form"] }) {
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState("");

  function prepareBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const type = String(fields.get("type") ?? "");
    const description = String(fields.get("description") ?? "").trim();

    if (!name || !text.options.includes(type) || !description) {
      setStatus(text.required);
      return;
    }

    setBrief(`${text.greeting}\n\n${text.name}: ${name}\n${text.type}: ${type}\n\n${description}\n\n${text.signOff}\n${name}`);
    setStatus(email ? text.readyToEmail : text.readyToCopy);
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus(text.copied);
    } catch {
      setStatus(text.copyManually);
    }
  }

  return (
    <div className="contact-panel">
      <form
        className="contact-form"
        onSubmit={prepareBrief}
        onChange={() => {
          setBrief("");
          setStatus("");
        }}
      >
        <div className="form-row">
          <label htmlFor="contact-name">{text.name}
            <input id="contact-name" name="name" autoComplete="name" placeholder={text.namePlaceholder} maxLength={100} required />
          </label>
          <label htmlFor="contact-type">{text.type}
            <select id="contact-type" name="type" defaultValue="" required>
              <option value="" disabled>{text.typePlaceholder}</option>
              {text.options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
        </div>
        <label htmlFor="contact-description">{text.summary}
          <textarea id="contact-description" name="description" placeholder={text.summaryPlaceholder} rows={4} maxLength={1200} required />
        </label>
        <button className="button button-primary" type="submit">{text.prepare} <Icon name="right" size={19} /></button>
      </form>
      <p className="form-feedback" role="status">{status}</p>
      {brief && (
        <div className="brief-result">
          <label htmlFor="brief-preview">{text.preview}</label>
          <textarea id="brief-preview" readOnly value={brief} rows={6} />
          <div className="brief-actions">
            {email && (
              <a className="button button-primary" href={`mailto:${email}?subject=${encodeURIComponent(text.emailSubject)}&body=${encodeURIComponent(brief)}`}>
                {text.openEmail} <Icon name="mail" size={18} />
              </a>
            )}
            <button className="button button-secondary" type="button" onClick={copyBrief}>
              {text.copyBrief} <Icon name="copy" size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
