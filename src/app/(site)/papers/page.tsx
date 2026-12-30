import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/page-title";
import { investigations, longDate, papers } from "@/lib/content";

export const metadata: Metadata = { title: "Papers", description: "Papers from ETERNITY investigations." };

/** Stays a 404, and out of the menu and sitemap, until content/papers has a real paper. */
export default function Papers() {
  const items = papers();
  if (!items.length) notFound();
  const projects = investigations();
  return (
    <div className="mx-3.5 pb-20 md:mx-5 md:pb-32">
      <PageTitle title="Papers">The finished write-ups, as PDFs.</PageTitle>
      <ol>
        {items.map((paper) => {
          const project = projects.find(({ number }) => number === paper.investigation);
          return (
          <li key={paper.slug} className="border-t border-line py-10">
            <p className="text-soft">
              {project && <>Project {project.number}, </>}
              <time dateTime={paper.date}>{longDate(paper.date)}</time>
            </p>
            <h2 className="mt-2 font-serif text-[1.5rem] leading-tight md:text-[2rem]">{paper.title}</h2>
            <div className="prose" dangerouslySetInnerHTML={{ __html: paper.html }} />
            {paper.doi && (
              <p className="mt-6">
                DOI: <a href={`https://doi.org/${paper.doi}`} className="inline-flex min-h-11 items-center text-plum underline underline-offset-4">{paper.doi}</a>
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={paper.pdf} download className="inline-flex min-h-12 items-center bg-ink px-6 text-paper hover:bg-plum max-sm:w-full max-sm:justify-center">
                Download paper PDF<span className="sr-only">: {paper.title}</span>
              </a>
              {project && (
                <Link href={`/projects/${project.slug}`} className="inline-flex min-h-12 items-center border border-ink px-6 hover:bg-ink hover:text-paper max-sm:w-full max-sm:justify-center">
                  Read it from zero<span className="sr-only">: {project.title}</span>
                </Link>
              )}
            </div>
          </li>
          );
        })}
      </ol>
    </div>
  );
}
