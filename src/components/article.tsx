"use client";

import { useLayoutEffect, useRef } from "react";

const PHONE = "(max-width: 767px)";

/**
 * The full article is always in the page. On a phone its parts fold into a list,
 * so a reader sees what comes next instead of one endless scroll.
 */
export function Article({ html, className }: { html: string; className: string }) {
  const box = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const parts = [...box.current!.querySelectorAll<HTMLElement>(":scope > .part")];
    const phone = matchMedia(PHONE);
    if (parts.length < 6) return;

    const body = (part: HTMLElement) => part.querySelector<HTMLElement>(":scope > .part-body")!;
    const set = (part: HTMLElement, open: boolean) => {
      part.dataset.open = String(open);
      part.querySelector("h2 > button")?.setAttribute("aria-expanded", String(open));
      if (open) body(part).removeAttribute("hidden");
      else body(part).setAttribute("hidden", "until-found");
    };

    const fold = () => {
      // Someone who is already reading keeps the same line in the same place.
      const reading = parts.findLast((part) => part.getBoundingClientRect().top < 100);
      const before = reading?.getBoundingClientRect().top ?? 0;
      for (const part of parts) {
        const heading = part.querySelector("h2")!;
        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("aria-controls", body(part).id);
        const title = document.createElement("span");
        title.append(...heading.childNodes);
        const time = document.createElement("small");
        time.textContent = `${part.dataset.minutes} min`;
        button.append(title, time);
        heading.append(button);
        set(part, part === parts[0] || part === reading);
      }
      if (reading) scrollBy({ top: reading.getBoundingClientRect().top - before, behavior: "instant" });
    };
    const unfold = () => {
      for (const part of parts) {
        const heading = part.querySelector("h2")!;
        const title = heading.querySelector(":scope > button > span");
        if (title) heading.replaceChildren(...title.childNodes);
        body(part).removeAttribute("hidden");
        delete part.dataset.open;
      }
    };

    const reveal = (hash: string) => {
      const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      const part = target?.closest<HTMLElement>(".part");
      if (!target || !part || !phone.matches) return;
      set(part, true);
      target.scrollIntoView();
    };
    const click = (event: MouseEvent) => {
      const from = event.target as Element;
      const button = from.closest(".part > h2 > button");
      if (button && box.current?.contains(button)) {
        const part = button.closest<HTMLElement>(".part")!;
        set(part, part.dataset.open !== "true");
        return;
      }
      const link = from.closest<HTMLAnchorElement>('a[href^="#"]');
      if (link) reveal(link.hash);
    };
    const found = (event: Event) => {
      const part = (event.target as Element).closest<HTMLElement>(".part");
      if (part) set(part, true);
    };
    const onHash = () => reveal(location.hash);
    const change = () => (phone.matches ? fold() : unfold());

    if (phone.matches) fold();
    reveal(location.hash);
    const root = box.current!;
    phone.addEventListener("change", change);
    document.addEventListener("click", click);
    root.addEventListener("beforematch", found);
    addEventListener("hashchange", onHash);
    return () => {
      phone.removeEventListener("change", change);
      document.removeEventListener("click", click);
      root.removeEventListener("beforematch", found);
      removeEventListener("hashchange", onHash);
      unfold();
    };
  }, [html]);

  return <div ref={box} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
