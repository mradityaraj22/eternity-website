import Link from "next/link";
import { InstagramIcon, LinkedInIcon } from "@/components/icons";
import { papers } from "@/lib/content";
import { INSTAGRAM, LINKEDIN } from "@/lib/site";

export function SiteHeader() {
  const links = [
    ["/", "Home"],
    ["/projects", "Projects"],
    ...(papers().length ? [["/papers", "Papers"]] : []),
    ["/about", "About"],
  ];
  return (
    <header className="sticky top-0 z-20 bg-paper/90 backdrop-blur-lg">
      <div className="mx-3.5 flex h-14 items-center justify-between md:mx-5 md:grid md:h-16 md:grid-cols-[4fr_8fr] md:gap-x-10">
        <Link href="/" className="py-2 font-serif text-[1.5rem] leading-none tracking-[-0.02em] md:text-[1.75rem]">Eternity.</Link>
        <nav aria-label="Main" className="-mr-2 flex items-center text-[0.875rem] font-medium max-[359px]:text-[0.8125rem] md:-ml-3 md:gap-3">
          {links.map(([href, name]) => (
            <Link key={href} href={href} className={`px-1.5 py-3 max-[359px]:px-1 underline-offset-[6px] hover:underline md:px-3 ${href === "/" ? "max-[409px]:hidden" : ""}`}>{name}</Link>
          ))}
          <a href={INSTAGRAM} aria-label="Aditya Raj on Instagram" className="flex h-11 w-9 max-[359px]:w-8 items-center justify-center hover:text-plum"><InstagramIcon /></a>
          <a href={LINKEDIN} aria-label="Aditya Raj on LinkedIn" className="flex h-11 w-9 max-[359px]:w-8 items-center justify-center hover:text-plum"><LinkedInIcon /></a>
        </nav>
      </div>
    </header>
  );
}
