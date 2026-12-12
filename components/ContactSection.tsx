import React, { useState } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { PERSONAL_INFO } from "../data";

// Set VITE_CONTACT_API_URL in .env (Azure Function URL including its function key).
const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL as string;

type FormStatus = "idle" | "submitting" | "success" | "error";

const labelClass = "text-sm font-semibold text-night-ink";
const inputClass =
  "w-full bg-night border border-night-line rounded-md px-4 py-3 text-night-ink placeholder:text-night-muted/70 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 disabled:opacity-60";

const ContactSection: React.FC = () => {
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [formErrorMessage, setFormErrorMessage] = useState<string | null>(null);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!CONTACT_API_URL) {
      setFormStatus("error");
      setFormErrorMessage(
        "The contact form is not configured. Please email me directly instead.",
      );
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: (formData.get("from_name") as string) ?? "",
      email: (formData.get("from_email") as string) ?? "",
      subject: (formData.get("subject") as string) ?? "",
      message: (formData.get("message") as string) ?? "",
    };

    setFormStatus("submitting");
    setFormErrorMessage(null);

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const text = await response.text().catch(() => "");
        throw new Error(text || `Request failed with status ${response.status}`);
      }
      setFormStatus("success");
      form.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setFormStatus("error");
      setFormErrorMessage(
        "Something went wrong sending your message. Please try again or email me directly.",
      );
    }
  };

  const submitting = formStatus === "submitting";

  return (
    <section id="contact" className="bg-night text-night-ink">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 py-24 flex flex-wrap gap-12 items-start">
        <div className="flex-[999_1_480px] min-w-0 flex flex-col gap-5">
          <h2 className="font-serif font-medium text-4xl sm:text-[44px] leading-tight">
            Hiring an engineering leader?
          </h2>
          <p className="text-lg leading-relaxed text-night-muted max-w-[600px]">
            I reply to recruiters and hiring managers within one business day.
            A short note with the role and team size is all I need.
          </p>
          <div className="flex flex-col gap-3 mt-2">
            {PERSONAL_INFO.bookingUrl && (
              <a
                href={PERSONAL_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start bg-gold text-gold-ink font-bold px-6 py-4 rounded-md hover:brightness-110"
              >
                Schedule a 30-minute call
              </a>
            )}
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="self-start py-2 text-lg underline underline-offset-4 hover:text-gold"
            >
              {PERSONAL_INFO.email}
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start py-2 underline underline-offset-4 hover:text-gold"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="flex-[1_1_380px] border border-night-line rounded-lg p-6 sm:p-8">
          {formStatus === "success" ? (
            <div className="flex flex-col items-start gap-4 py-6" role="status">
              <CheckCircle2 size={28} className="text-gold" aria-hidden="true" />
              <h3 className="text-xl font-semibold">Message sent</h3>
              <p className="text-night-muted">
                Thank you. I'll reply within one business day.
              </p>
              <button
                type="button"
                onClick={() => setFormStatus("idle")}
                className="py-2 font-semibold underline underline-offset-4 hover:text-gold"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="flex flex-col gap-5" onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="from_name" className={labelClass}>
                    Name
                  </label>
                  <input id="from_name" name="from_name" type="text" autoComplete="name" className={inputClass} required disabled={submitting} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="from_email" className={labelClass}>
                    Work email
                  </label>
                  <input id="from_email" name="from_email" type="email" autoComplete="email" className={inputClass} required disabled={submitting} />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className={labelClass}>
                  Role and company
                </label>
                <input id="subject" name="subject" type="text" placeholder="Director of Engineering, Acme Financial" className={inputClass} required disabled={submitting} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea id="message" name="message" rows={4} className={`${inputClass} resize-y`} required disabled={submitting} />
              </div>

              {formStatus === "error" && (
                <div role="alert" className="flex items-start gap-3 p-3 rounded-md bg-critical/20 border border-critical/60 text-sm font-semibold">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{formErrorMessage ?? "Something went wrong. Please try again."}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="bg-gold text-gold-ink font-bold py-4 rounded-md hover:brightness-110 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  "Send message"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
