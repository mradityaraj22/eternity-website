import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Horizon } from "@/components/horizon";
import { LogList } from "@/components/log-list";
import { ProjectLinks } from "@/components/project-links";
import { StatusTrack } from "@/components/status-track";
import { investigations, logEntries, longDate } from "@/lib/content";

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
  const log = logEntries().filter((entry) => entry.investigation === item.number);

  return (
    <article className="mx-3.5 pb-20 md:mx-5 md:pb-32">
      <Horizon number={item.number} sizes="190vw" className="h-[38svh] min-h-60 md:h-[52svh]" />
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
      <div className="mt-14 md:mt-24 md:ml-[calc((100%-2.5rem)/3+2.5rem)]">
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
      {log.length > 0 && (
        <section className="mt-16 md:mt-28">
          <h2 className="mb-6 font-serif text-[1.75rem] tracking-[-0.02em] md:mb-8 md:text-[2.25rem]">From the log.</h2>
          <LogList entries={log} heading="h3" />
        </section>
      )}
    </article>
  );
}
