import type { Design } from "@/components/site/GiftCard";

/**
 * Sample gift cards for the owner demo. They hold no value and nothing is stored on a server:
 * a shared card travels inside the part of the link after "#", which browsers don't send.
 */
export type DemoCard = {
  id: string;
  design: Design;
  amount: number;
  to: string;
  from: string;
  note: string;
  spent: { what: string; paid: number }[];
};

export const MIN = 5;
export const MAX = 500;
const LOOKS: Design[] = ["rosso", "tovaglia", "pasta", "dolce"];

export const left = (c: DemoCard) => Math.max(0, c.amount - c.spent.reduce((n, s) => n + s.paid, 0));

function b64url(bytes: Uint8Array) {
  let s = "";
  bytes.forEach((b) => { s += String.fromCharCode(b); });
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** 128 random bits: nobody guesses a card's link. */
export const newId = () => b64url(crypto.getRandomValues(new Uint8Array(16)));

export const encode = (c: DemoCard) =>
  b64url(new TextEncoder().encode(JSON.stringify([c.id, c.design, c.amount, c.to, c.from, c.note, c.spent.map((s) => [s.what, s.paid])])));

const text = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

/** Anyone can write a link, so everything read from one is checked and trimmed. */
export function decode(raw: string): DemoCard | null {
  try {
    const bin = atob(raw.replace(/-/g, "+").replace(/_/g, "/"));
    const v: unknown = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0))));
    if (!Array.isArray(v)) return null;
    const [id, design, amount, to, from, note, spent] = v as unknown[];
    if (!LOOKS.includes(design as Design) || typeof amount !== "number" || !Number.isInteger(amount) || amount < MIN || amount > MAX) return null;
    const list = Array.isArray(spent) ? spent.slice(0, 12) : [];
    return {
      id: text(id, 32),
      design: design as Design,
      amount,
      to: text(to, 24),
      from: text(from, 24),
      note: text(note, 140),
      spent: list.flatMap((s) =>
        Array.isArray(s) && typeof s[1] === "number" && s[1] > 0 ? [{ what: text(s[0], 40), paid: Math.min(s[1], amount) }] : [],
      ),
    };
  } catch {
    return null;
  }
}
