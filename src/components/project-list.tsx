import Link from "next/link";
import { Horizon } from "@/components/horizon";
import { ProjectLinks } from "@/components/project-links";
import { StatusTrack } from "@/components/status-track";
import type { Investigation } from "@/lib/content";

export function ProjectList({ items, heading: Heading }: { items: Investigation[]; heading: "h2" | "h3" }) {
  return (
    <ul className="space-y-14 md:space-y-24">
      {items.map((item) => (
        <li key={item.slug} className="group grid gap-x-10 border-t border-ink pt-4 md:grid-cols-[5fr_7fr] md:pt-5">
          <Link href={`/projects/${item.slug}`} tabIndex={-1} aria-hidden className="reveal block">
            <Horizon number={item.number} sizes="(max-width: 767px) 190vw, 80vw" className="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[27rem]" />
          </Link>
          <div className="mt-5 flex flex-col md:mt-0">
            <StatusTrack status={item.status} />
            <Heading className="mt-6 font-serif text-[1.75rem] leading-tight tracking-[-0.02em] md:mt-8 md:text-[2.25rem]">
              <span className="sr-only">{item.number}: </span>
              {item.title}
            </Heading>
            <p className="mt-3 max-w-[34ch] font-serif text-[1.1875rem] leading-snug md:text-[1.375rem]">{item.question}</p>
            <p className="mt-4 mb-8 max-w-[56ch] text-soft max-md:hidden">{item.summary}</p>
            <div className="mt-5 flex flex-col-reverse gap-2 md:mt-auto md:block">
              <ProjectLinks item={item} />
              <Link href={`/projects/${item.slug}`} className="arrow flex min-h-14 items-center justify-between font-medium max-md:bg-ink max-md:px-4 max-md:text-paper md:mt-5 md:min-h-12 md:border-t md:border-ink">
                <span>Open project<span className="sr-only">: {item.title}</span></span>
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
