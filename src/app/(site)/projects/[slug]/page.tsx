import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Article } from "@/components/article";
import { Horizon } from "@/components/horizon";
import { ProjectLinks } from "@/components/project-links";
import { StatusTrack } from "@/components/status-track";
import { investigations, longDate } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return investigations().map(({ slug }) => ({ slug }));
}

const find = (slug: string) => investigations().find((item) => item.slug === slug);

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const item = find((await params).slug);
  return item ? { title: `${item.number} ${item.title}`, description: item.question } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const item = find((await params).slug);
  if (!item) notFound();
  const all = investigations();
  const next = all[(all.indexOf(all.find(({ slug }) => slug === item.slug)!) + 1) % all.length];

  return (
    <article className="mx-3.5 pb-20 md:mx-5 md:pb-32">
      <Horizon number={item.number} preload sizes="190vw" className="h-[30svh] min-h-48 md:h-[52svh]" />
      <header className="grid gap-x-10 pt-6 md:grid-cols-[4fr_8fr] md:pt-10">
        <div>
          <h1 className="font-serif text-[2.125rem] leading-[1.05] tracking-[-0.025em] md:text-[2.75rem]">
            <span className="sr-only">{item.number}: </span>
            {item.title}
          </h1>
          <div className="hidden max-w-[20rem] md:mt-8 md:block"><StatusTrack status={item.status} /></div>
        </div>
        <div className="mt-3 md:mt-1.5">
          <p className="max-w-[24em] font-serif text-[1.3125rem] leading-[1.25] tracking-[-0.015em] md:text-[2rem]">{item.question}</p>
          {item.contents.length > 5 && (
            <a href={`#${item.contents[0].id}`} className="mt-5 mb-2 flex min-h-14 items-center justify-between bg-ink px-4 font-medium text-paper md:hidden">
              <span>Start reading, from zero</span>
              <span aria-hidden>↓</span>
            </a>
          )}
          <p className={`mt-4 mb-8 max-w-[56ch] text-soft ${item.contents.length > 5 ? "max-md:hidden" : ""}`}>{item.summary}</p>
          <ProjectLinks item={item} />
        </div>
      </header>
      <div className="mt-8 gap-x-10 md:mt-24 md:grid md:grid-cols-[4fr_8fr]">
        {item.contents.length > 5 && (
          <nav aria-label="Contents" className="contents-list hidden border-t border-ink pt-4 md:sticky md:top-20 md:block md:max-h-[calc(100svh-6rem)] md:self-start md:overflow-y-auto md:pb-4">
            <h2 className="font-serif text-[1.1875rem]">In this article.</h2>
            <p className="mt-1 text-[0.875rem] text-soft">From zero, about {item.minutes} minutes.</p>
            <ol className="mt-4 text-[0.9375rem]">
              {item.contents.map(({ id, text }) => (
                <li key={id}><a href={`#${id}`} className="block py-1.5 text-soft underline-offset-4 hover:text-ink hover:underline" dangerouslySetInnerHTML={{ __html: text }} /></li>
              ))}
            </ol>
          </nav>
        )}
        <div className="min-w-0 md:col-start-2">
        <Article html={item.html} className="prose border-t border-ink pt-6 md:pt-10" />
        {item.timeline.length > 0 && (
          <section className="mt-12">
            <h2 className="font-serif text-[1.5rem] tracking-[-0.015em] md:text-[1.75rem]">Timeline</h2>
            <ol className="mt-4 border-b border-line">
              {item.timeline.map((step) => (
                <li key={step.date + step.text} className="border-t border-line py-3.5 sm:grid sm:grid-cols-[11rem_1fr]">
                  <time dateTime={step.date} className="text-[0.875rem] text-soft">{longDate(step.date)}</time>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
        {next.slug !== item.slug && (
          <Link href={`/projects/${next.slug}`} className="arrow mt-14 flex min-h-16 items-center justify-between gap-4 border-y border-ink py-3">
            <span>
              <span className="block text-[0.875rem] text-soft">Next project</span>
              <span className="font-serif text-[1.375rem] leading-tight tracking-[-0.015em]">{next.title}</span>
            </span>
            <span aria-hidden>→</span>
          </Link>
        )}
        </div>
      </div>
    </article>
  );
}
