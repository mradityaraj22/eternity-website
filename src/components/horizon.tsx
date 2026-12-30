import Image from "next/image";
import drift from "@/images/drift.jpg";
import eclipse from "@/images/eclipse.jpg";
import ocean from "@/images/ocean.jpg";

const VIEWS = ["6% 58%", "80% 58%", "44% 36%", "96% 40%", "24% 92%"];

/** Projects with a picture of their own. */
const OWN: Record<string, { src: typeof ocean; alt: string; at: string }> = {
  "001": { src: drift, at: "60% 40%", alt: "Drawing of a small bright point of light above a sea, calm on the left and rolling on the right" },
  "002": { src: eclipse, at: "58% 46%", alt: "Drawing of the Sun almost covered by the Moon, with a thin bright edge" },
};

/** A project shows its own picture, or else a different part of the same sea. */
export function Horizon({ number, sizes, preload = false, className = "" }: { number: string; sizes: string; preload?: boolean; className?: string }) {
  const own = OWN[number];
  return (
    <div className={`relative overflow-hidden bg-[#3c2647] text-white ${className}`}>
      <div className={`absolute inset-0 transition-transform duration-[1400ms] ease-out motion-reduce:transition-none ${own ? "group-hover:scale-[1.05]" : "scale-[1.9] group-hover:scale-[2.02]"}`} style={{ transformOrigin: own?.at ?? VIEWS[Number(number) % VIEWS.length] }}>
        <Image src={own?.src ?? ocean} alt={own?.alt ?? ""} fill preload={preload} quality={50} sizes={sizes} className="object-cover" style={{ objectPosition: own?.at }} />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(28_14_34/0.6),transparent_60%)]" />
      <p aria-hidden className="absolute bottom-3 left-4 font-serif text-[4rem] leading-none tracking-[-0.03em] md:bottom-4 md:left-6 md:text-[5.5rem]">{number}</p>
    </div>
  );
}
