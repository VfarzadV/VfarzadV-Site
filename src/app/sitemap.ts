import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      priority: 1,
    },
    {
      url: `${SITE_URL}/about/`,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/skills/`,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects/`,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/collaboration/`,
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/en/`,
      priority: 1,
    },
    {
      url: `${SITE_URL}/en/about/`,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/en/skills/`,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/en/projects/`,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/en/collaboration/`,
      priority: 0.7,
    },
  ];
}
