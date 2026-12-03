import type { Metadata } from "next";
import { Header, Footer } from "@/components/site";
import { profile } from "@/data/profile";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(profile.canonicalBaseUrl),
  title: { default: "Punnya Bhatnagar — AI/ML Engineer", template: "%s | Punnya Bhatnagar" },
  description: "Punnya Bhatnagar is an AI/ML Engineer building machine learning solutions, cloud data workflows and applied generative AI systems.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: "Punnya Bhatnagar — AI/ML Engineer", description: "Machine learning, data systems and applied AI.", images: [{ url: "/opengraph-image.svg", width: 1200, height: 630, alt: "Punnya Bhatnagar, AI/ML Engineer" }] },
  twitter: { card: "summary_large_image", title: "Punnya Bhatnagar — AI/ML Engineer", description: "Machine learning, data systems and applied AI.", images: ["/opengraph-image.svg"] },
  keywords: ["AI/ML Engineer", "Machine Learning Engineer", "Data Scientist", "Python Developer", "Generative AI Engineer", "NLP Engineer", "LLM Engineer", "Data Science Portfolio"],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = { "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.role, email: profile.email, address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" }, sameAs: [profile.github, profile.linkedin], url: profile.canonicalBaseUrl };
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}/><Header/>{children}<Footer/></body></html>;
}
