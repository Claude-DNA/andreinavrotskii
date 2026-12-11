"use client";

import { useEffect, useRef, useState } from "react";

type Item = { src: string; width: number; height: number; alt: string; caption?: string };

export default function Gallery({ items, label, ru = false, wide = false }: { items: Item[]; label: string; ru?: boolean; wide?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const t = (en: string, rus: string) => (ru ? rus : en);
  const step = (d: number) => setOpen(i => (i === null ? i : (i + d + items.length) % items.length));

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [open]);

  const current = open === null ? null : items[open];
  return <>
    <ul aria-label={label} className={"mt-6 grid gap-4 " + (wide ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2 md:grid-cols-3")}>
      {items.map((item, i) => (
        <li key={item.src}>
          <figure>
            <a href={item.src} className="block overflow-hidden rounded-lg"
              onClick={e => { e.preventDefault(); setOpen(i); }}>
              <img src={item.src} width={item.width} height={item.height} alt={item.alt} loading="lazy"
                className={(wide ? "aspect-video" : "aspect-square") + " w-full object-cover transition-transform duration-300 hover:scale-105"} />
            </a>
            {item.caption && <figcaption className="mt-2 text-sm leading-snug text-warm-200/80">{item.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
    {current && <div role="dialog" aria-modal="true" aria-label={current.alt}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4"
      onClick={() => setOpen(null)}>
      <img src={current.src} alt={current.alt} className="max-h-[80vh] max-w-full rounded-lg object-contain"
        onClick={e => e.stopPropagation()} />
      <p className="mt-3 max-w-2xl text-center text-sm text-warm-200">{current.caption ?? ""} <span className="text-warm-200/50">· {(open ?? 0) + 1} / {items.length}</span></p>
      <div className="mt-3 flex gap-3" onClick={e => e.stopPropagation()}>
        <button type="button" className="rounded-lg border border-warm-200/30 px-4 py-2 text-warm-50 hover:border-gold-500/60" onClick={() => step(-1)}>← {t("Previous", "Назад")}</button>
        <button type="button" ref={closeRef} className="rounded-lg border border-warm-200/30 px-4 py-2 text-warm-50 hover:border-gold-500/60" onClick={() => setOpen(null)}>{t("Close", "Закрыть")}</button>
        <button type="button" className="rounded-lg border border-warm-200/30 px-4 py-2 text-warm-50 hover:border-gold-500/60" onClick={() => step(1)}>{t("Next", "Вперёд")} →</button>
      </div>
    </div>}
  </>;
}
