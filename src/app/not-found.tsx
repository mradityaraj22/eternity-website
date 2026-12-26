import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-3.5 flex flex-1 flex-col justify-center pb-24 md:mx-5">
        <h1 className="font-serif text-[2.25rem] leading-none tracking-[-0.025em] md:text-[3rem]">Nothing here.</h1>
        <p className="mt-4 text-soft">The page moved, or it never existed.</p>
        <p className="mt-8"><Link href="/projects" className="inline-flex min-h-12 items-center bg-ink px-5 font-medium text-paper hover:bg-plum">See the projects</Link></p>
      </main>
    </>
  );
}
