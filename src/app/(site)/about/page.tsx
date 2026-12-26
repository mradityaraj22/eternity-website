import type { Metadata } from "next";
import { PageTitle } from "@/components/page-title";
import { GITHUB, INSTAGRAM, LINKEDIN } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "Who I am and why ETERNITY exists." };

export default function About() {
  return (
    <div className="mx-3.5 pb-20 md:mx-5 md:pb-32">
      <PageTitle title="About">I&rsquo;m Aditya Raj, from Patna. I study AI and Computer Science at The University of Edinburgh.</PageTitle>
      <div className="prose border-t border-ink pt-8 md:ml-[calc((100%-2.5rem)/3+2.5rem)] md:pt-10">
        <h2>Why ETERNITY exists</h2>
        <p>It is easy to have an idea and leave it there. ETERNITY is my rule against that. Every question gets a number, an experiment and a public record of what happened.</p>
        <p>If something fails, the failure stays on the site.</p>
        <h2>Find me</h2>
        <p>I am on <a href={INSTAGRAM}>Instagram</a> and <a href={LINKEDIN}>LinkedIn</a>.</p>
        <h2>Independence</h2>
        <p>This is my own student project. The University of Edinburgh does not run it, fund it or endorse it.</p>
        <h2 id="copyright" className="scroll-mt-24">Using my work</h2>
        <p>The writing, code, results and papers here are mine, © 2026 Aditya Raj, unless a page says otherwise. You are welcome to read them, link to them, and quote short parts with credit.</p>
        <p>Please ask me before copying or republishing anything more.</p>
        <h2>The code</h2>
        <p>The code for this website is public. <a href={GITHUB}>Read the code on GitHub</a>.</p>
      </div>
    </div>
  );
}
