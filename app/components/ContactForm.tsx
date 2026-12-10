"use client";

import { useRef, useState } from "react";

type State = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ russian: ru, email }: { russian: boolean; email: string }) {
  const t = (en: string, rus: string) => (ru ? rus : en);
  const [state, setState] = useState<State>("idle");
  const started = useRef(Date.now());

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, started: started.current, site: location.hostname }),
      });
      if (!response.ok) throw new Error();
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  const field = "mt-2 block w-full rounded-lg border border-charcoal-600/50 bg-charcoal-800/60 px-4 py-3 text-warm-50 placeholder:text-warm-200/40 focus:border-gold-500/60 focus:outline-none";
  const label = "block text-sm text-warm-200";

  if (state === "sent") {
    return <div role="status" className="mt-10 max-w-3xl rounded-lg border border-gold-500/30 p-6">
      <p className="text-warm-50">{t("Thank you! Your message has been sent. I'll reply to the email you gave.", "Спасибо! Сообщение отправлено. Я отвечу на указанный адрес.")}</p>
      <button type="button" className="mt-4 accent hover:underline" onClick={() => { started.current = Date.now(); setState("idle"); }}>
        {t("Send another message", "Написать ещё")}
      </button>
    </div>;
  }

  return <form onSubmit={submit} className="mt-10 max-w-3xl space-y-5" noValidate={false}>
    <h3 className="font-serif text-2xl text-warm-50">{t("Write to me", "Написать мне")}</h3>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className={label}>{t("Name", "Имя")}
        <input name="name" required maxLength={120} autoComplete="name" className={field} />
      </label>
      <label className={label}>{t("Email", "Почта")}
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </label>
    </div>
    <label className={label}>{t("Subject", "Тема")} <span className="text-warm-200/50">{t("(optional)", "(необязательно)")}</span>
      <input name="subject" maxLength={200} className={field} />
    </label>
    <label className={label}>{t("Message", "Сообщение")}
      <textarea name="message" required rows={6} maxLength={5000} className={field} />
    </label>
    <div aria-hidden="true" className="hidden">
      <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
    <div className="flex flex-wrap items-center gap-4">
      <button type="submit" disabled={state === "sending"}
        className="rounded-lg border border-gold-500/50 px-6 py-3 text-gold-400 hover:bg-gold-500/10 disabled:opacity-50">
        {state === "sending" ? t("Sending…", "Отправка…") : t("Send message", "Отправить")}
      </button>
      {state === "error" && <p role="alert" className="text-sm text-warm-200">
        {t("Sorry, the message could not be sent. Please write to ", "Не удалось отправить сообщение. Пожалуйста, напишите на ")}
        <a className="accent underline" href={"mailto:" + email}>{email}</a>.
      </p>}
    </div>
  </form>;
}
