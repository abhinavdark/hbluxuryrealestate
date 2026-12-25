"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { buildMailtoHref, buildWhatsAppHref } from "@/lib/company";
import type { Dictionary } from "@/lib/i18n";

interface EnquiryFormProps {
  dict: Dictionary["form"];
  defaultSubject?: string;
}

export function EnquiryForm({
  dict,
  defaultSubject = "Private Real Estate Enquiry",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [ready, setReady] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) next.name = dict.requiredError;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = dict.emailError;
    if (!message.trim()) next.message = dict.requiredError;

    setErrors(next);
    if (Object.keys(next).length === 0) {
      setReady(true);
    } else {
      setReady(false);
    }
  };

  const fullBody = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "—"}\nSubject: ${subject}\n\n${message}`;
  const mailtoHref = buildMailtoHref(subject, fullBody);
  const whatsappHref = buildWhatsAppHref(fullBody);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="block text-[0.82rem] font-medium text-obsidian">
            {dict.name} *
          </label>
          <input
            id="enq-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enq-name-error" : undefined}
            className="mt-2 w-full border-b border-hairline bg-transparent py-2.5 text-[0.95rem] text-obsidian focus:border-obsidian focus:outline-none"
          />
          {errors.name && (
            <p id="enq-name-error" role="alert" className="mt-1.5 text-[0.8rem] text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-[0.82rem] font-medium text-obsidian">
            {dict.email} *
          </label>
          <input
            id="enq-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enq-email-error" : undefined}
            className="mt-2 w-full border-b border-hairline bg-transparent py-2.5 text-[0.95rem] text-obsidian focus:border-obsidian focus:outline-none"
          />
          {errors.email && (
            <p id="enq-email-error" role="alert" className="mt-1.5 text-[0.8rem] text-red-700">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-phone" className="block text-[0.82rem] font-medium text-obsidian">
            {dict.phone}
          </label>
          <input
            id="enq-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 w-full border-b border-hairline bg-transparent py-2.5 text-[0.95rem] text-obsidian focus:border-obsidian focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enq-subject" className="block text-[0.82rem] font-medium text-obsidian">
            {dict.interest}
          </label>
          <input
            id="enq-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-2 w-full border-b border-hairline bg-transparent py-2.5 text-[0.95rem] text-obsidian focus:border-obsidian focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-[0.82rem] font-medium text-obsidian">
          {dict.message} *
        </label>
        <textarea
          id="enq-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "enq-message-error" : undefined}
          className="mt-2 w-full resize-y border-b border-hairline bg-transparent py-2.5 text-[0.95rem] text-obsidian focus:border-obsidian focus:outline-none"
        />
        {errors.message && (
          <p id="enq-message-error" role="alert" className="mt-1.5 text-[0.8rem] text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="btn-tactile inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-[0.86rem] font-medium text-chalk hover:bg-graphite"
      >
        <span>{dict.submit}</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>

      {ready && (
        <div
          role="status"
          className="border border-hairline bg-travertine p-6 text-obsidian"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-obsidian" aria-hidden="true" />
            <div>
              <h3 className="text-[0.95rem] font-medium">{dict.pendingNoticeTitle}</h3>
              <p className="mt-1.5 max-w-[58ch] text-[0.88rem] leading-relaxed text-pewter">
                {dict.pendingNoticeBody}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={mailtoHref}
                  className="btn-tactile inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-2.5 text-[0.82rem] font-medium text-chalk"
                >
                  <span>{dict.sendViaEmail}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex items-center gap-2 rounded-full border border-obsidian px-5 py-2.5 text-[0.82rem] font-medium text-obsidian"
                >
                  <span>{dict.sendViaWhatsapp}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
