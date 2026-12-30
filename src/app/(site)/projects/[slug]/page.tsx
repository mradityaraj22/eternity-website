import type { Metadata } from "next";
import { notFound } from "next/navigation";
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

  return (
    <article className="mx-3.5 pb-20 md:mx-5 md:pb-32">
      <Horizon number={item.number} preload sizes="190vw" className="h-[38svh] min-h-60 md:h-[52svh]" />
      <header className="grid gap-x-10 pt-6 md:grid-cols-[4fr_8fr] md:pt-10">
        <div>
          <h1 className="font-serif text-[2.125rem] leading-[1.05] tracking-[-0.025em] md:text-[2.75rem]">
            <span className="sr-only">{item.number}: </span>
            {item.title}
          </h1>
          <div className="mt-5 max-w-[20rem] md:mt-8"><StatusTrack status={item.status} /></div>
        </div>
        <div className="mt-8 md:mt-1.5">
          <p className="max-w-[24em] font-serif text-[1.4375rem] leading-[1.22] tracking-[-0.015em] md:text-[2rem]">{item.question}</p>
          <p className="mt-4 mb-8 max-w-[56ch] text-soft">{item.summary}</p>
          <ProjectLinks item={item} />
        </div>
      </header>
      <div className="mt-14 gap-x-10 md:mt-24 md:grid md:grid-cols-[4fr_8fr]">
        {item.contents.length > 5 && (
          <nav aria-label="Contents" className="contents-list mb-12 border-t border-ink pt-4 md:sticky md:top-20 md:mb-0 md:max-h-[calc(100svh-6rem)] md:self-start md:overflow-y-auto md:pb-4">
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
        <div className="prose border-t border-ink pt-8 md:pt-10" dangerouslySetInnerHTML={{ __html: item.html }} />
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
        </div>
      </div>
    </article>
  );
}
