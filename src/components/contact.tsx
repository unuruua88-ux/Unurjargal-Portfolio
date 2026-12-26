"use client";

import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contactInfo, emailConfig, personalInfo } from "@config/portfolio-config";

const field = "mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-white placeholder:text-gray-500";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Public Key байхгүй үед хэрэглэгчийн имэйл програмыг нээнэ
  const openMailApp = (form: HTMLFormElement) => {
    const data = new FormData(form);
    const subject = encodeURIComponent(String(data.get("subject")));
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  // EmailJS ашиглан имэйл илгээх / Send email using EmailJS
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!emailConfig.publicKey) return openMailApp(form);

    setStatus("sending");
    try {
      await emailjs.sendForm(emailConfig.serviceId, emailConfig.templateId, form, {
        publicKey: emailConfig.publicKey,
      });
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("EmailJS:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="px-5 py-24">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
        <div className="min-w-0">
          <h2 className="text-3xl font-black">Get In Touch</h2>
          <p className="mt-3 text-gray-400">Let&apos;s discuss your next project or collaboration opportunity.</p>
          <ul className="mt-8 space-y-4">
            {contactInfo.map(({ label, value, icon: Icon, href }) => (
              <li key={label} className="flex items-center gap-4 rounded-xl border border-white/15 p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10 text-cyan-400">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-purple-300">{label}</p>
                  {href ? <a href={href} className="break-words hover:text-cyan-400">{value}</a> : <p>{value}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-white/15 bg-slate-900/60 p-6">
          <h3 className="text-xl font-bold">Send Message</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm">Name<input name="name" required autoComplete="name" placeholder="John Doe" className={field} /></label>
            <label className="text-sm">Email<input name="email" type="email" required autoComplete="email" placeholder="john@example.com" className={field} /></label>
          </div>
          <label className="block text-sm">Subject<input name="subject" required placeholder="Project Inquiry" className={field} /></label>
          <label className="block text-sm">Message<textarea name="message" required rows={5} placeholder="I'd like to discuss a project..." className={field} /></label>
          <button type="submit" disabled={status === "sending"} className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-3 font-semibold text-black transition hover:bg-gray-200 disabled:opacity-60">
            {status === "sending" ? "Sending..." : "Send Message"} <Send className="size-4" aria-hidden />
          </button>
          <p role="status" className="text-sm">
            {status === "sent" && <span className="text-green-400">Message sent. Thank you, I&apos;ll get back to you soon.</span>}
            {status === "error" && (
              <span className="text-red-400">Your message was not sent. Please email me at {personalInfo.email}.</span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
