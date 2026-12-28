"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { decode, encode, left, MAX, MIN, newId, type DemoCard } from "@/lib/gift-demo";
import { DESIGNS, GiftCard, type Design } from "./GiftCard";

type Dish = { name: string; price: number };
type View = "make" | "mine" | "sealed" | "theirs";
const AMOUNTS = [25, 50, 100, 200];
const money = (n: number) => (n % 1 === 0 ? `$${n}` : `$${n.toFixed(2)}`);

function Dialog({ box, label, wallet, children }: { box: RefObject<HTMLDialogElement | null>; label: string; wallet?: boolean; children: ReactNode }) {
  return (
    <dialog ref={box} className={`gd-dlg${wallet ? " is-wallet" : ""}`} aria-label={label} onClick={(e) => { if (e.target === box.current) box.current?.close(); }}>
      <div>{children}</div>
    </dialog>
  );
}

/** A picture of the saved pass. The demo puts nothing on the phone. */
function Pass({ card }: { card: DemoCard }) {
  return (
    <div className="pass">
      <div className="pass-top">
        <p>Il Localetto Rossi</p>
        <p>Balance<b>{money(left(card))}</b></p>
      </div>
      <div className="pass-art"><p>Gift card</p></div>
      <div className="pass-row">
        <span>For<b>{card.to || "You"}</b></span>
        <span style={{ textAlign: "right" }}>From<b>{card.from || "A friend"}</b></span>
      </div>
      <div className="pass-code"><i aria-hidden />Sample, no value</div>
    </div>
  );
}

export function GiftDemo({ dishes }: { dishes: Dish[] }) {
  const [view, setView] = useState<View>("make");
  const [design, setDesign] = useState<Design>("rosso");
  const [amount, setAmount] = useState(50);
  const [own, setOwn] = useState("");
  const [to, setTo] = useState("Nina");
  const [from, setFrom] = useState("Marco");
  const [note, setNote] = useState("Happy birthday. Order the calamari.");
  const [bad, setBad] = useState(false);
  const [card, setCard] = useState<DemoCard | null>(null);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const top = useRef<HTMLElement>(null);
  const pay = useRef<HTMLDialogElement>(null);
  const wallet = useRef<HTMLDialogElement>(null);
  const share = useRef<HTMLDialogElement>(null);

  const go = useCallback((v: View) => {
    setView(v);
    requestAnimationFrame(() => {
      top.current?.scrollIntoView({ block: "start" });
      top.current?.querySelector("h1")?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
    const read = () => {
      const m = /^#card=([\w-]{8,2000})$/.exec(window.location.hash);
      const got = m && decode(m[1]);
      if (got) { setCard(got); setSent(false); setView("sealed"); }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const value = own === "" ? amount : Number(own);
  const ok = Number.isInteger(value) && value >= MIN && value <= MAX;
  const who = card?.to || "your friend";
  const link = card && typeof window !== "undefined" ? `${window.location.origin}/pitch/gift-cards#card=${encode(card)}` : "";

  const buy = () => {
    pay.current?.close();
    setCard({ id: newId(), design, amount: value, to: to.trim(), from: from.trim(), note: note.trim(), spent: [] });
    setSent(false);
    go("mine");
  };
  const spend = (d: Dish) => setCard((c) => {
    if (!c || left(c) <= 0) return c;
    return { ...c, spent: [...c.spent, { what: d.name, paid: Math.min(d.price, left(c)) }] };
  });
  const again = () => {
    if (window.location.hash) window.history.replaceState(null, "", window.location.pathname);
    setCard(null);
    setSent(false);
    go("make");
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setCopied(true); setSent(true); } catch { setCopied(false); }
  };
  const send = async () => {
    try { await navigator.share({ title: "A sample Rossi gift card", text: "A demo card with no value.", url: link }); setSent(true); share.current?.close(); } catch { /* they closed the share sheet */ }
  };
  const openShare = () => { setCopied(false); share.current?.showModal(); };

  if (view === "sealed" && card) {
    return (
      <section ref={top} className="gd wrap">
        <div className="gd-open">
          <h1 tabIndex={-1} className="h-xl">{card.to ? `${card.to}, dinner’s` : "Dinner’s"} on {card.from || "a friend"}.</h1>
          <div className="env gd-deal" aria-hidden><span className="env-seal">Rossi</span></div>
          <button type="button" className="btn-r btn-red" onClick={() => go("theirs")}>Open your card</button>
          <p className="fine">This is what they see when they open the link. Sample card, no value.</p>
        </div>
      </section>
    );
  }

  if ((view === "mine" || view === "theirs") && card) {
    const rest = left(card);
    const gone = view === "mine" && sent;
    return (
      <section ref={top} className="gd wrap">
        <div className="gd-head">
          <h1 tabIndex={-1} className="h-xl gd-h">{gone ? `It’s ${card.to ? `${card.to}’s` : "theirs"} now.` : view === "theirs" ? "Dinner’s waiting." : "Your card is ready."}</h1>
          <p className="gd-lead">
            {gone
              ? "You still see what you gave. The card itself, its number and what’s left on it belong to the person you sent it to."
              : view === "theirs"
                ? "Save it to your phone, and show it when the check comes."
                : `Save it to your own phone, or send it to ${who}.`}
          </p>
        </div>
        <div className="gd-pre">
          <div className="gd-deal"><GiftCard design={card.design} amount={card.amount} sample priority /></div>
          {(card.note || card.from) && (
            <div className="gd-note">
              {card.note && <q>{card.note}</q>}
              {card.from && <span>{card.from}</span>}
            </div>
          )}
        </div>

        {gone ? (
          <div className="gd-panel">
            <div className="gd-left">
              <p>You gave</p>
              <strong>{money(card.amount)}</strong>
              <p>Sent as a link. In the real version you’d see here when it’s opened, and you could take it back until then. After that the link stops working for anyone else.</p>
            </div>
            <div className="gd-act">
              <a className="btn-r btn-red" href={link} target="_blank" rel="noopener noreferrer">See what {who} sees</a>
              <button type="button" className="btn-r btn-line" onClick={() => setSent(false)}>Take it back</button>
            </div>
            <button type="button" className="gd-again" onClick={again}>Make another</button>
          </div>
        ) : (
          <div className="gd-panel">
            <div className="gd-left">
              <p>Left on this card</p>
              <strong aria-live="polite">{money(rest)}</strong>
              <div className="gd-track" role="img" aria-label={`${money(rest)} left of ${money(card.amount)}`}><i style={{ scale: `${rest / card.amount} 1` }} /></div>
              {card.spent.length > 0 && (
                <ul className="gd-log">
                  {card.spent.map((s, i) => <li key={i}><span>{s.what}</span><span>−{money(s.paid)}</span></li>)}
                </ul>
              )}
            </div>
            <div className="gd-act">
              <button type="button" className="btn-r btn-ink" onClick={() => wallet.current?.showModal()}>Save to Apple Wallet</button>
              <button type="button" className="btn-r btn-red" onClick={openShare}>{view === "theirs" ? "Pass it on" : "Send it"}</button>
            </div>
            <div className="gd-spend">
              <p>{rest > 0 ? "Try spending it. Order something:" : "All spent. That was a good dinner."}</p>
              <div>
                {dishes.map((d) => (
                  <button key={d.name} type="button" className="btn-r btn-line" disabled={rest <= 0} onClick={() => spend(d)}>{d.name}, {money(d.price)}</button>
                ))}
              </div>
            </div>
            <button type="button" className="gd-again" onClick={again}>{view === "theirs" ? "Make your own" : "Start over"}</button>
          </div>
        )}

        <Dialog box={wallet} label="In Apple Wallet" wallet>
          <h2>In Apple Wallet</h2>
          <Pass card={card} />
          <p>A picture of the saved card. Spend from the card and the balance here changes by itself. This demo saves nothing to your phone.</p>
          <button type="button" className="btn-r btn-white" onClick={() => wallet.current?.close()}>Done</button>
        </Dialog>

        <Dialog box={share} label="Send the card">
          <h2>{view === "theirs" ? "Pass it on" : `Send it to ${who}`}</h2>
          <p className="gd-warn"><b>Whoever opens this link has the card.</b> Send it only to the person it’s for.</p>
          <p className="gd-link">{link}</p>
          <div className="gd-act">
            {canShare && <button type="button" className="btn-r btn-red" onClick={send}>Share</button>}
            <button type="button" className={`btn-r ${canShare ? "btn-line" : "btn-red"}`} onClick={copy}>{copied ? "Copied" : "Copy the link"}</button>
            <a className="btn-r btn-line" href={link} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)}>See what they see</a>
          </div>
          <p className="fine">The sample link works on any phone. It carries the names and the note you typed.</p>
          <button type="button" className="gd-again" onClick={() => share.current?.close()}>Close</button>
        </Dialog>
      </section>
    );
  }

  return (
    <section ref={top} className="gd wrap">
      <div className="gd-head">
        <h1 tabIndex={-1} className="h-xl gd-h">Make it a present.</h1>
        <p className="gd-lead">Pick an amount and a look, then write them a note. Made-up names are fine.</p>
      </div>
      <div className="gd-pre">
        <GiftCard design={design} amount={ok ? value : undefined} sample priority />
        {(note.trim() || from.trim()) && (
          <div className="gd-note">
            {note.trim() && <q>{note}</q>}
            {from.trim() && <span>{from}</span>}
          </div>
        )}
      </div>
      <form className="gd-form" noValidate onSubmit={(e) => { e.preventDefault(); if (ok) { setBad(false); pay.current?.showModal(); } else setBad(true); }}>
        <fieldset>
          <legend>How much?</legend>
          <div className="gd-amts">
            {AMOUNTS.map((a) => (
              <label key={a}>
                <input type="radio" name="amount" checked={own === "" && amount === a} onChange={() => { setAmount(a); setOwn(""); setBad(false); }} />
                <span>${a}</span>
              </label>
            ))}
          </div>
          <label className="gd-field" style={{ marginTop: 14 }}>
            Another amount
            <input inputMode="numeric" autoComplete="off" placeholder={`$${MIN} to $${MAX}`} value={own} aria-invalid={bad && !ok} aria-describedby={bad && !ok ? "gd-bad" : undefined} onChange={(e) => setOwn(e.target.value.replace(/\D/g, "").slice(0, 4))} />
          </label>
          {bad && !ok && <p id="gd-bad" className="gd-err" role="alert">Choose a whole amount from ${MIN} to ${MAX}.</p>}
        </fieldset>
        <fieldset>
          <legend>Which look?</legend>
          <div className="gd-looks">
            {(Object.keys(DESIGNS) as Design[]).map((d) => (
              <label key={d}>
                <input type="radio" name="design" checked={design === d} onChange={() => setDesign(d)} aria-label={DESIGNS[d]} />
                <GiftCard design={d} />
                <em aria-hidden>{DESIGNS[d]}</em>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <span className="gd-lab">Make it theirs</span>
          <div className="gd-two">
            <label className="gd-field">To<input autoComplete="off" maxLength={24} value={to} onChange={(e) => setTo(e.target.value)} /></label>
            <label className="gd-field">From<input autoComplete="off" maxLength={24} value={from} onChange={(e) => setFrom(e.target.value)} /></label>
          </div>
          <label className="gd-field" style={{ marginTop: 14 }}>
            Your note
            <textarea rows={3} maxLength={140} value={note} onChange={(e) => setNote(e.target.value)} />
            <small>{140 - note.length} letters left</small>
          </label>
        </div>
        <button type="submit" className="btn-r btn-red gd-buy">{ok ? `Buy the ${money(value)} card (demo)` : "Buy the card (demo)"}</button>
      </form>

      <Dialog box={pay} label="Demo checkout">
        <h2>Checkout</h2>
        <p className="slip-total"><span>Rossi gift card{to.trim() ? ` for ${to.trim()}` : ""}</span><strong>{money(value)}</strong></p>
        <p className="gd-warn"><b>This is a demo.</b> It asks for no card details and charges nothing. On the real thing, the guest pays here.</p>
        <button type="button" className="btn-r btn-red" onClick={buy}>Pretend I paid</button>
        <button type="button" className="gd-again" onClick={() => pay.current?.close()}>Go back</button>
      </Dialog>
    </section>
  );
}
