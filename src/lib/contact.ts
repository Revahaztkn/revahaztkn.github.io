import { serviceKeys, type ServiceKey } from "./routes";

export type QuoteService = ServiceKey | "other";

export type QuoteRequest = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: QuoteService | "";
  message: string;
};

export type QuoteField = "name" | "email" | "phone" | "service" | "message";

const limits = { name: 100, company: 120, email: 200, phone: 30, service: 20, message: 1500 };

/** Reads form values into a request; anything that is not a string becomes empty. */
export function parseQuote(input: unknown): QuoteRequest {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const read = (key: keyof typeof limits) => {
    const value = source[key];
    return typeof value === "string" ? value.trim().slice(0, limits[key]) : "";
  };
  return {
    name: read("name").replace(/\s+/g, " "),
    company: read("company").replace(/\s+/g, " "),
    email: read("email"),
    phone: read("phone"),
    service: read("service") as QuoteRequest["service"],
    message: read("message"),
  };
}

export function validateQuote(quote: QuoteRequest): QuoteField[] {
  const invalid: QuoteField[] = [];
  if (quote.name.length < 2) invalid.push("name");
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(quote.email)) invalid.push("email");
  if (quote.phone && !/^\+?[\d\s().-]{7,}$/.test(quote.phone)) invalid.push("phone");
  if (quote.service !== "other" && !serviceKeys.some((key) => key === quote.service)) invalid.push("service");
  if (quote.message.length < 10) invalid.push("message");
  return invalid;
}
