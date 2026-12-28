"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import type { Dictionary } from "@/content/ui";
import { parseQuote, validateQuote, type QuoteField, type QuoteRequest } from "@/lib/contact";
import { contact, mailLink } from "@/lib/site";
import { buttonStyles, cx } from "@/components/ui";

type State =
  | { status: "idle" }
  | { status: "invalid"; fields: QuoteField[] }
  | { status: "opened"; subject: string; text: string };

type Props = { form: Dictionary["form"]; services: { key: string; name: string }[] };

const control =
  "w-full rounded-lg border bg-panel px-4 py-3 text-base text-fg transition-colors placeholder:text-muted hover:border-muted";

export function ContactForm({ form, services }: Props) {
  const id = useId();
  const [state, setState] = useState<State>({ status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);
  const invalid = state.status === "invalid" ? state.fields : [];

  useEffect(() => {
    if (state.status === "invalid") {
      const field = formRef.current?.elements.namedItem(state.fields[0]);
      if (field instanceof HTMLElement) field.focus();
    } else if (state.status === "opened") {
      noticeRef.current?.focus();
    }
  }, [state]);

  /** The site has no server, so the request is handed to the visitor's own mail app. */
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const quote = parseQuote(Object.fromEntries(new FormData(event.currentTarget)));
    const fields = validateQuote(quote);
    if (fields.length) return setState({ status: "invalid", fields });

    const mail = composeMail(form, services, quote);
    setState({ status: "opened", ...mail });
    window.location.href = mailLink(mail.subject, mail.text);
  }

  const field = (name: QuoteField | "company") => {
    const hasError = invalid.some((f) => f === name);
    return {
      id: `${id}-${name}`,
      name,
      "aria-invalid": hasError || undefined,
      "aria-describedby": hasError ? `${id}-${name}-error` : undefined,
      className: cx(control, hasError ? "border-danger" : "border-line"),
    };
  };
  const row = (name: QuoteField | "company", children: ReactNode, optional = false) => (
    <div>
      <label htmlFor={`${id}-${name}`} className="mb-2 block text-[0.95rem] font-medium">
        {form[name]}
        {optional && <span className="font-normal text-muted"> ({form.optional})</span>}
      </label>
      {children}
      {name !== "company" && invalid.includes(name) && (
        <p id={`${id}-${name}-error`} className="mt-2 text-sm text-danger">
          {form.errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="space-y-6">
      <Suspense>
        <PreselectService formRef={formRef} services={services} />
      </Suspense>
      <div className="grid gap-6 sm:grid-cols-2">
        {row("name", <input {...field("name")} type="text" autoComplete="name" maxLength={100} required />)}
        {row("company", <input {...field("company")} type="text" autoComplete="organization" maxLength={120} />, true)}
        {row("email", <input {...field("email")} type="email" autoComplete="email" maxLength={200} required />)}
        {row("phone", <input {...field("phone")} type="tel" autoComplete="tel" maxLength={30} />, true)}
      </div>
      {row(
        "service",
        <select {...field("service")} defaultValue="" required>
          <option value="" disabled>
            {form.servicePlaceholder}
          </option>
          {services.map((service) => (
            <option key={service.key} value={service.key}>
              {service.name}
            </option>
          ))}
          <option value="other">{form.serviceOther}</option>
        </select>,
      )}
      {row(
        "message",
        <textarea {...field("message")} rows={5} maxLength={1500} placeholder={form.messageHint} required />,
      )}

      {state.status === "invalid" && (
        <p role="alert" className="text-danger">
          {form.errors.summary}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className={cx(buttonStyles.primary, "shrink-0")}>
          <Mail aria-hidden size={18} />
          {form.submit}
        </button>
        <p className="text-sm text-muted">{form.privacy}</p>
      </div>

      {state.status === "opened" && (
        <div
          ref={noticeRef}
          tabIndex={-1}
          role="status"
          className="rounded-xl border border-line bg-raised p-5 outline-none"
        >
          <p className="heading text-lg">{form.opened}</p>
          <p className="mt-2">
            {form.openedText} <strong className="font-semibold break-words">{contact.email}</strong>
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <CopyButton form={form} text={`${state.subject}\n\n${state.text}`} />
            <a href={mailLink(state.subject, state.text)} className={buttonStyles.secondary}>
              <Mail aria-hidden size={18} />
              {form.openAgain}
            </a>
          </div>
        </div>
      )}
    </form>
  );
}

/** Service pages link here with ?service=key. Kept apart so the form itself stays prerendered. */
function PreselectService({
  formRef,
  services,
}: {
  formRef: RefObject<HTMLFormElement | null>;
  services: Props["services"];
}) {
  const requested = useSearchParams().get("service");
  useEffect(() => {
    const select = formRef.current?.elements.namedItem("service");
    if (requested && select instanceof HTMLSelectElement && services.some((s) => s.key === requested)) {
      select.value = requested;
    }
  }, [requested, services, formRef]);
  return null;
}

function composeMail(form: Props["form"], services: Props["services"], quote: QuoteRequest) {
  const service = services.find((s) => s.key === quote.service)?.name ?? form.serviceOther;
  const details = [
    `${form.name}: ${quote.name}`,
    quote.company && `${form.company}: ${quote.company}`,
    `${form.email}: ${quote.email}`,
    quote.phone && `${form.phone}: ${quote.phone}`,
    `${form.service}: ${service}`,
  ].filter(Boolean);
  return { subject: `${form.subject}: ${service}`, text: `${details.join("\n")}\n\n${quote.message}` };
}

function CopyButton({ form, text }: { form: Props["form"]; text: string }) {
  const [copied, setCopied] = useState(false);
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true), () => setCopied(false))}
      className={buttonStyles.secondary}
    >
      <Icon aria-hidden size={18} />
      <span aria-live="polite">{copied ? form.copied : form.copy}</span>
    </button>
  );
}
