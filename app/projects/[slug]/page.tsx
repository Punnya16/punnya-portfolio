import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/site";
import { getProject, projects } from "@/data/projects";
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const project = getProject(slug); return project ? { title: project.title, description: project.summary, alternates: { canonical: `/projects/${slug}` }, openGraph: { title: `${project.title} | Punnya Bhatnagar`, description: project.summary, images: [{ url: "/opengraph-image.svg" }] } } : {}; }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const project = getProject(slug); if (!project) notFound(); return <CaseStudy project={project}/>; }
