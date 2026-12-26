import Image from "next/image";
import photo from "@/images/ocean.jpg";

const VIEWS = ["6% 58%", "80% 58%", "44% 36%", "96% 40%", "24% 92%"];

/** Each project looks at a different part of the same sea. */
export function Horizon({ number, sizes, className = "" }: { number: string; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#3c2647] text-white ${className}`}>
      <div className="absolute inset-0 scale-[1.9] transition-transform duration-[1400ms] ease-out group-hover:scale-[2.02] motion-reduce:transition-none" style={{ transformOrigin: VIEWS[Number(number) % VIEWS.length] }}>
        <Image src={photo} alt="" fill quality={50} sizes={sizes} className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(28_14_34/0.6),transparent_60%)]" />
      <p aria-hidden className="absolute bottom-3 left-4 font-serif text-[4rem] leading-none tracking-[-0.03em] md:bottom-4 md:left-6 md:text-[5.5rem]">{number}</p>
    </div>
  );
}
