import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: profile.canonicalBaseUrl, lastModified: new Date() }, ...projects.map(({ slug }) => ({ url: `${profile.canonicalBaseUrl}/projects/${slug}`, lastModified: new Date() }))]; }
