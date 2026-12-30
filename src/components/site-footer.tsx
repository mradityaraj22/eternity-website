import Link from "next/link";
import { papers } from "@/lib/content";
import { GITHUB, INSTAGRAM, LINKEDIN } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#20121f] text-[#f8f4ee]">
      <div className="mx-3.5 grid gap-x-10 gap-y-8 py-12 md:mx-5 md:grid-cols-[4fr_8fr] md:py-16">
        <p className="font-serif text-[1.75rem] leading-none tracking-[-0.02em]">Eternity.</p>
        <div>
          <nav aria-label="Footer" className="-ml-2 flex flex-wrap text-[0.875rem] font-medium">
            {[["/", "Home"], ["/projects", "Projects"], ...(papers().length ? [["/papers", "Papers"]] : []), ["/about", "About"], [INSTAGRAM, "Instagram"], [LINKEDIN, "LinkedIn"], [GITHUB, "GitHub"]].map(([href, name]) => (
              <Link key={href} href={href} className="px-2 py-3 underline-offset-[6px] hover:underline">{name}</Link>
            ))}
          </nav>
          <p className="mt-6 max-w-[52ch] text-[0.875rem] text-[#cfc2cb]">
            © 2026 Aditya Raj. All rights reserved.{" "}
            <Link className="underline underline-offset-4" href="/about#copyright">Using my work</Link>. An independent student project, not affiliated with any university. Sea photo by{" "}
            <a className="underline underline-offset-4" href="https://unsplash.com/@mikeenerio">Mike Enerio</a> on{" "}
            <a className="underline underline-offset-4" href="https://unsplash.com/photos/ocean-during-golden-hour-yPbBYE1pkHo">Unsplash</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
