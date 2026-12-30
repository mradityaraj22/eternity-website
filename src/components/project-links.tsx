import { DownloadIcon, GitHubIcon, InstagramIcon } from "@/components/icons";
import type { Investigation } from "@/lib/content";

/** Three fixed places per project. A place without a real target says so and is not a link. */
export function ProjectLinks({ item }: { item: Investigation }) {
  const places = [
    { icon: <GitHubIcon />, href: item.code, name: "Open GitHub", short: "GitHub", none: "No code yet", look: "border border-ink hover:bg-ink hover:text-paper md:bg-ink md:text-paper md:hover:bg-plum" },
    { icon: <DownloadIcon />, href: item.paper, name: "Download paper PDF", short: "Paper", none: "No paper yet", look: "border border-ink hover:bg-ink hover:text-paper", download: true },
    { icon: <InstagramIcon />, href: item.video, name: "Watch on Instagram", short: "Video", none: "No video yet", look: "border border-ink hover:bg-ink hover:text-paper" },
  ];
  const published = [
    [item.preprint, "Read the preprint"],
    [item.journal, "Read it in the journal"],
  ].filter(([href]) => href);
  return (
    <ul aria-label={`${item.title}: code, paper and video`} className="grid grid-cols-3 gap-2">
      {places.map(({ icon, href, name, short, none, look, download }) => (
        <li key={name}>
          {href ? (
            <a href={href} download={download && href.startsWith("/") ? true : undefined} className={`flex min-h-12 items-center gap-2.5 max-md:justify-center max-md:gap-1.5 max-md:px-1 px-4 text-[0.875rem] font-medium transition-colors duration-300 ${look}`}>
              {icon}
              <span className="md:hidden" aria-hidden>{short}</span>
              <span className="max-md:sr-only">{name}</span>
              <span className="sr-only"> for {item.title}</span>
            </a>
          ) : (
            <span className="flex min-h-12 items-center gap-2.5 max-md:justify-center max-md:gap-1.5 max-md:px-1 border border-dashed border-line px-4 text-[0.875rem] text-soft">
              {icon}
              <span className="md:hidden" aria-hidden>{none.replace(" yet", "")}</span>
              <span className="max-md:sr-only">{none}</span>
            </span>
          )}
        </li>
      ))}
      {published.map(([href, name]) => (
        <li key={name} className="col-span-3">
          <a href={href} className="arrow flex min-h-12 items-center justify-between border border-plum px-4 text-[0.875rem] font-medium text-plum transition-colors duration-300 hover:bg-plum hover:text-paper">
            <span>{name}<span className="sr-only"> for {item.title}</span></span>
            <span aria-hidden>→</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
