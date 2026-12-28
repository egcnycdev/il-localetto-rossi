"use client";

import { useEffect, useRef, useState } from "react";

/** Section links that follow the reader down the menu. */
export function MenuNav({ items }: { items: { id: string; title: string }[] }) {
  const [on, setOn] = useState(items[0].id);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const read = () => {
      const line = window.innerHeight * 0.32;
      let cur = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      if (cur) setOn(cur);
    };
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [items]);

  useEffect(() => {
    const ul = list.current;
    const a = ul?.querySelector<HTMLElement>(`[data-id="${on}"]`);
    if (ul && a && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: a.offsetLeft - ul.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
  }, [on]);

  return (
    <nav className="mnav" aria-label="Menu sections">
      <ul ref={list}>
        {items.map((i) => (
          <li key={i.id}><a href={`#${i.id}`} data-id={i.id} aria-current={on === i.id ? "true" : undefined}>{i.title}</a></li>
        ))}
      </ul>
    </nav>
  );
}
