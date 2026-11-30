"use client";

import { useState } from "react";
import { site } from "@/content/site";

const projectTypes = [
  "Commission",
  "Editorial",
  "Print enquiry",
  "Film",
  "Something else",
];

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: projectTypes[0],
    message: "",
  });
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `${form.type} enquiry — ${form.name || "new project"}`,
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`,
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  const fieldClass =
    "w-full border-0 border-b border-ink/20 bg-transparent py-3 text-sm text-ink placeholder:text-ink/25 focus:border-ink focus:outline-none focus:ring-0";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="label-sm text-mute">Your name</span>
          <input
            required
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            onChange={(event) =>
              setForm({ ...form, name: event.target.value })
            }
            className={fieldClass}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="label-sm text-mute">Email</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) =>
              setForm({ ...form, email: event.target.value })
            }
            className={fieldClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="label-sm text-mute">What is this about?</span>
        <select
          name="type"
          value={form.type}
          onChange={(event) => setForm({ ...form, type: event.target.value })}
          className={`${fieldClass} appearance-none`}
        >
          {projectTypes.map((type) => (
            <option key={type} value={type} className="bg-paper text-ink">
              {type}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="label-sm text-mute">The project</span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="What are you making, and when does it need to exist?"
          value={form.message}
          onChange={(event) =>
            setForm({ ...form, message: event.target.value })
          }
          className={`${fieldClass} resize-none`}
        />
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex items-center gap-4 border border-ink/30 px-6 py-4 text-[11px] uppercase tracking-[0.24em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
        >
          Send the note
          <span
            aria-hidden
            className="transition-transform duration-500 group-hover:translate-x-1"
          >
            ↗
          </span>
        </button>

        <p className="text-xs leading-relaxed text-ink/65">
          This opens your email app.
          <br />
          No data is sent from this page.
        </p>
      </div>

      {opened ? (
        <p className="border-l border-ember pl-4 text-sm text-ink/60">
          Your email draft should be open. If nothing happened, write to{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-ink underline decoration-ink/30 underline-offset-4"
          >
            {site.email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
