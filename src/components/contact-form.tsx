"use client";

import { useActionState } from "react";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import { sendContact } from "@/app/actions";
import { initialContactState } from "@/lib/contact";
import { frequencies, serviceOptions, site } from "@/lib/site";

const field =
  "mt-1.5 block w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-base text-ink-950 placeholder:text-ink-500/70 focus:border-glass-600 focus:ring-2 focus:ring-glass-200 focus:outline-none aria-invalid:border-red-500";
const labelCls = "block text-sm font-medium text-ink-800";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initialContactState);
  const v = state.values;
  const e = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div role="status" className="flex h-full min-h-80 flex-col items-center justify-center rounded-3xl bg-white p-8 text-center ring-1 ring-ink-100">
        <CircleCheck className="size-12 text-glass-600" aria-hidden />
        <h3 className="h-display mt-5 text-3xl text-ink-950">Thanks — message received.</h3>
        <p className="mt-3 max-w-sm text-ink-600">
          {state.message ?? `Trenton will get back to you soon. If it's urgent, call ${site.phone}.`}
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="rounded-3xl bg-white p-6 ring-1 ring-ink-100 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>Name</label>
          <input id="name" name="name" type="text" autoComplete="name" required defaultValue={v?.name}
            aria-invalid={!!e.name} aria-describedby={e.name ? "name-err" : undefined} className={field} />
          {e.name && <p id="name-err" className="mt-1.5 text-sm text-red-700">{e.name}</p>}
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>Phone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required defaultValue={v?.phone}
            aria-invalid={!!e.phone} aria-describedby={e.phone ? "phone-err" : undefined} className={field} />
          {e.phone && <p id="phone-err" className="mt-1.5 text-sm text-red-700">{e.phone}</p>}
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            Email <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v?.email}
            aria-invalid={!!e.email} aria-describedby={e.email ? "email-err" : undefined} className={field} />
          {e.email && <p id="email-err" className="mt-1.5 text-sm text-red-700">{e.email}</p>}
        </div>
        <div>
          <label htmlFor="address" className={labelCls}>
            Address or neighborhood <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <input id="address" name="address" type="text" autoComplete="street-address" defaultValue={v?.address} className={field} />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={labelCls}>What can we help with?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {serviceOptions.map((s) => (
            <label
              key={s}
              className="cursor-pointer rounded-full border border-ink-200 px-3.5 py-2 text-sm text-ink-800 transition-colors hover:border-ink-300 has-checked:border-ink-900 has-checked:bg-ink-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-glass-600"
            >
              <input type="checkbox" name="services" value={s} defaultChecked={v?.services.includes(s)} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="frequency" className={labelCls}>How often?</label>
        <select id="frequency" name="frequency" defaultValue={v?.frequency ?? ""} className={field}>
          <option value="">Not sure yet</option>
          {frequencies.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <label htmlFor="message" className={labelCls}>
          Anything we should know? <span className="font-normal text-ink-500">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={4} defaultValue={v?.message}
          placeholder="Roughly how many windows, number of stories, anything that needs special attention…"
          aria-invalid={!!e.message} className={field} />
        {e.message && <p className="mt-1.5 text-sm text-red-700">{e.message}</p>}
      </div>

      {/* Honeypot — hidden from people, tempting to bots */}
      <div className="hidden" aria-hidden>
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-base font-semibold whitespace-nowrap text-white transition-colors hover:bg-ink-800 disabled:opacity-70"
        >
          {pending ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Send request <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </button>
        <p className="text-sm text-ink-500">Price and expectations are agreed before any work begins.</p>
      </div>

      <p aria-live="polite" className={state.status === "error" ? "mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" : "sr-only"}>
        {state.status === "error" ? state.message : ""}
      </p>
    </form>
  );
}
