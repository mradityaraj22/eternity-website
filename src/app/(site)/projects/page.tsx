import type { Metadata } from "next";
import { PageTitle } from "@/components/page-title";
import { ProjectList } from "@/components/project-list";
import { investigations } from "@/lib/content";

export const metadata: Metadata = { title: "Projects", description: "Every ETERNITY project, with its number, its stage, its code, paper and video." };

export default function Projects() {
  return (
    <div className="mx-3.5 pb-20 md:mx-5 md:pb-32">
      <PageTitle title="Projects">Every question I have taken on, and where it really stands.</PageTitle>
      <ProjectList items={investigations()} heading="h2" />
    </div>
  );
}
