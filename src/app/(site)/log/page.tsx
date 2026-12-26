import type { Metadata } from "next";
import { LogList } from "@/components/log-list";
import { PageTitle } from "@/components/page-title";
import { logEntries } from "@/lib/content";

export const metadata: Metadata = { title: "Log", description: "Dated notes on what I did, what failed and what I changed my mind about." };

export default function Log() {
  return (
    <div className="mx-3.5 pb-20 md:mx-5 md:pb-32">
      <PageTitle title="Log">What I did, what failed, and what I changed my mind about.</PageTitle>
      <LogList entries={logEntries()} heading="h2" />
    </div>
  );
}
