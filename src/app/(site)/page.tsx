import Link from "next/link";
import { LogList } from "@/components/log-list";
import { Ocean } from "@/components/ocean";
import { ProjectList } from "@/components/project-list";
import { investigations, logEntries } from "@/lib/content";

const INTRO = "I’m Aditya Raj. I take big questions, turn them into experiments a computer can run, and publish what happens, even when it fails.";
const STEPS = [
  ["Ask", "One clear question, written down before I start."],
  ["Build", "Code that can test it, open for anyone to read."],
  ["Test", "Run it, compare it with what is known, find where it breaks."],
  ["Publish", "The code, a paper and a short video, with the mistakes left in."],
];

export default function Home() {
  const items = investigations();
  const newest = items.at(-1)!;
  const words = INTRO.split(" ");
  return (
    <>
      <section className="hero relative h-[calc(100svh-12.25rem)] min-h-[23rem] overflow-hidden text-white md:h-[calc(100svh-13.25rem)] md:min-h-[27rem]">
        <Ocean />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(28_14_34/0.66),transparent_50%)]" />
        <div className="absolute inset-x-7 bottom-5 md:inset-x-11 md:bottom-7 md:grid md:grid-cols-[8fr_4fr] md:items-end md:gap-x-10">
          <div>
            <h1 className="font-serif text-[2.125rem] leading-[1.1] tracking-[-0.025em] md:text-[2.875rem]">
              <span className="line"><span>Ideas deserve </span></span>
              <span className="line"><span>experiments.</span></span>
            </h1>
            <Link href="#projects" className="arrow mt-4 flex min-h-11 items-center justify-between border-t border-white/75 text-[0.875rem] md:mt-6 md:w-[17rem]">
              See the projects <span aria-hidden>↓</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <p className="text-[0.875rem]">{newest.number}, {newest.status}</p>
            <p className="mt-1 font-serif text-[1.25rem] tracking-[-0.01em]">{newest.title}.</p>
            <Link href={`/projects/${newest.slug}`} className="arrow mt-4 flex min-h-11 items-center justify-between border-t border-white/75 text-[0.875rem]">
              Open project <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-3.5 md:mx-5">
        <section className="grid gap-x-10 pt-6 pb-20 md:grid-cols-[4fr_8fr] md:pt-12 md:pb-32">
          <h2 className="font-serif text-[1.0625rem] md:text-[1.1875rem]">What is Eternity.</h2>
          <div>
            <p className="intro mt-2 max-w-[23em] font-serif text-[1.4375rem] leading-[1.2] tracking-[-0.015em] md:mt-0 md:text-[2.125rem]">
              {words.map((word, index) => (
                <span key={index} style={{ "--i": index / words.length } as React.CSSProperties}>{word} </span>
              ))}
            </p>
            <p className="mt-5 max-w-[56ch] text-soft">It is one student&rsquo;s independent project, not a company or a team. A failed test stays on the page, because it still tells you something.</p>
            <ol className="mt-12 grid gap-x-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
              {STEPS.map(([name, text]) => (
                <li key={name} className="border-t border-ink pt-3 pb-7">
                  <h3 className="font-serif text-[1.25rem]">{name}.</h3>
                  <p className="mt-1.5 max-w-[30ch] text-[0.9375rem] text-soft">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projects" className="scroll-mt-20 pb-20 md:pb-32">
          <h2 className="mb-6 font-serif text-[2rem] leading-none tracking-[-0.025em] md:mb-9 md:text-[2.625rem]">Projects.</h2>
          <ProjectList items={items} heading="h3" />
        </section>

        <section className="pb-20 md:pb-32">
          <div className="mb-6 flex items-baseline justify-between md:mb-9">
            <h2 className="font-serif text-[2rem] leading-none tracking-[-0.025em] md:text-[2.625rem]">Log.</h2>
            <Link href="/log" className="py-3 text-[0.875rem] font-medium underline-offset-[6px] hover:underline">Read it all <span aria-hidden>→</span></Link>
          </div>
          <LogList entries={logEntries().slice(0, 3)} heading="h3" />
        </section>
      </div>
    </>
  );
}
