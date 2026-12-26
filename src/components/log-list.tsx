import Link from "next/link";
import { investigations, longDate, type LogEntry } from "@/lib/content";

export function LogList({ entries, heading: Heading }: { entries: LogEntry[]; heading: "h2" | "h3" }) {
  const projects = investigations();
  return (
    <ol className="border-b border-line">
      {entries.map((entry) => {
        const project = projects.find((item) => item.number === entry.investigation);
        return (
          <li key={entry.slug} id={entry.slug} className="grid gap-x-10 border-t border-line py-6 md:grid-cols-[4fr_8fr] md:py-8">
            <p className="flex gap-3 text-[0.875rem] md:block">
              <time dateTime={entry.date}>{longDate(entry.date)}</time>
              <span className="text-plum md:mt-1 md:block">{entry.kind}</span>
            </p>
            <div className="mt-2 md:mt-0">
              <Heading className="font-serif text-[1.375rem] leading-tight tracking-[-0.015em] md:text-[1.625rem]">{entry.title}</Heading>
              <div className="prose" dangerouslySetInnerHTML={{ __html: entry.html }} />
              {project && (
                <Link href={`/projects/${project.slug}`} className="mt-1 inline-block py-2 text-[0.875rem] underline underline-offset-4 hover:text-plum">
                  {project.number} {project.title}
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
