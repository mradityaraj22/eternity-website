import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/page-title";
import { longDate, papers } from "@/lib/content";

export const metadata: Metadata = { title: "Papers", description: "Papers from ETERNITY investigations." };

/** Stays a 404, and out of the menu and sitemap, until content/papers has a real paper. */
export default function Papers() {
  const items = papers();
  if (!items.length) notFound();
  return (
    <div className="mx-3.5 pb-20 md:mx-5 md:pb-32">
      <PageTitle title="Papers">The finished write-ups, as PDFs.</PageTitle>
      <ol>
        {items.map((paper) => (
          <li key={paper.slug} className="border-t border-line py-10">
            <time dateTime={paper.date} className="text-soft">{longDate(paper.date)}</time>
            <h2 className="mt-2 font-serif text-[1.5rem] leading-tight md:text-[2rem]">{paper.title}</h2>
            <div className="prose" dangerouslySetInnerHTML={{ __html: paper.html }} />
            <a href={paper.pdf} download className="mt-6 inline-flex min-h-12 items-center bg-ink px-6 text-paper hover:bg-plum">Download paper PDF</a>
          </li>
        ))}
      </ol>
    </div>
  );
}
