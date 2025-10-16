"use client";

import { FormEvent, useState } from "react";

type FormStatus = "idle" | "loading" | "success" | "error";

const initialFormState = {
  name: "",
  email: "",
  message: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string | null>(null);

  const isDisabled = status === "loading";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Impossibile inviare il messaggio in questo momento.");
      }

      const result = (await response.json()) as { message: string };
      setStatus("success");
      setFeedback(result.message ?? "Grazie per il messaggio!");
      setFormData(initialFormState);
    } catch (error) {
      console.error(error);
      setStatus("error");
      setFeedback(
        "Qualcosa e' andato storto. Puoi riprovare o scrivermi direttamente via mail."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-white/15 bg-slate-900/80 p-6 text-slate-100 shadow-[0_30px_90px_-60px_rgba(59,130,246,0.55)] backdrop-blur sm:gap-6 sm:p-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_70%)]" />
      <div className="pointer-events-none absolute -top-24 right-[-60px] h-56 w-56 rounded-full bg-[conic-gradient(from_140deg,_rgba(45,212,191,0.3),_transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-[-40px] h-60 w-60 rounded-full bg-[radial-gradient(circle,_rgba(14,165,233,0.25),_transparent_70%)] blur-3xl" />

      <div>
        <label
          htmlFor="name"
          className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300"
        >
          Nome
        </label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={(event) =>
            setFormData((current) => ({
              ...current,
              name: event.target.value,
            }))
          }
          placeholder="Come posso chiamarti?"
          required
          className="mt-2 w-full rounded-2xl border border-white/15 bg-slate-900/40 px-4 py-3 text-sm text-slate-100 shadow-inner transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-teal-300/60 focus:ring-offset-2 focus:ring-offset-slate-900 placeholder:text-slate-500"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={(event) =>
            setFormData((current) => ({
              ...current,
              email: event.target.value,
            }))
          }
          placeholder="La tua email di riferimento"
          required
          className="mt-2 w-full rounded-2xl border border-white/15 bg-slate-900/40 px-4 py-3 text-sm text-slate-100 shadow-inner transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-teal-300/60 focus:ring-offset-2 focus:ring-offset-slate-900 placeholder:text-slate-500"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300"
        >
          Messaggio
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={(event) =>
            setFormData((current) => ({
              ...current,
              message: event.target.value,
            }))
          }
          placeholder="Raccontami dove posso essere utile."
          required
          rows={5}
          className="mt-2 w-full resize-none rounded-2xl border border-white/15 bg-slate-900/40 px-4 py-3 text-sm text-slate-100 shadow-inner transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-teal-300/60 focus:ring-offset-2 focus:ring-offset-slate-900 placeholder:text-slate-500"
        />
      </div>

      <button
        type="submit"
        disabled={isDisabled}
        className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-teal-500 via-sky-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? "Invio in corso..." : "Invia il messaggio"}
      </button>

      {feedback && (
        <p className={`text-sm ${status === "success" ? "text-teal-200" : "text-rose-300"}`}>
          {feedback}
        </p>
      )}
    </form>
  );
}
