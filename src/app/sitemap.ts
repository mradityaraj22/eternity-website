import type { MetadataRoute } from "next";
import { investigations, papers } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projects", ...investigations().map((item) => `/projects/${item.slug}`), "/log", "/about"];
  if (papers().length) paths.push("/papers");
  return paths.map((path) => ({ url: SITE_URL + path }));
}
