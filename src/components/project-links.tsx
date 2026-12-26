import { DownloadIcon, GitHubIcon, InstagramIcon } from "@/components/icons";
import type { Investigation } from "@/lib/content";

/** Three fixed places per project. A place without a real target says so and is not a link. */
export function ProjectLinks({ item }: { item: Investigation }) {
  const places = [
    { icon: <GitHubIcon />, href: item.code, name: "Open GitHub", none: "No code yet", look: "bg-ink text-paper hover:bg-plum" },
    { icon: <DownloadIcon />, href: item.paper, name: "Download paper PDF", none: "No paper yet", look: "border border-ink hover:bg-ink hover:text-paper", download: true },
    { icon: <InstagramIcon />, href: item.video, name: "Watch on Instagram", none: "No video yet", look: "border border-ink hover:bg-ink hover:text-paper" },
  ];
  return (
    <ul aria-label={`${item.title}: code, paper and video`} className="grid gap-2 sm:grid-cols-3">
      {places.map(({ icon, href, name, none, look, download }) => (
        <li key={name}>
          {href ? (
            <a href={href} download={download && href.startsWith("/") ? true : undefined} className={`flex min-h-12 items-center gap-2.5 px-4 text-[0.875rem] font-medium transition-colors duration-300 ${look}`}>
              {icon}
              {name}
              <span className="sr-only"> for {item.title}</span>
            </a>
          ) : (
            <span className="flex min-h-12 items-center gap-2.5 border border-dashed border-line px-4 text-[0.875rem] text-soft">
              {icon}
              {none}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
