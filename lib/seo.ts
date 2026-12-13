import type { Metadata } from "next";
import { absoluteUrl, site } from "@/lib/site";
import type { Project } from "@/lib/projects";

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
};

export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  image,
}: MetadataInput): Metadata {
  const ogTitle = title.includes(site.name) ? title : `${title} - ${site.name}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: absoluteUrl(path),
      siteName: site.name,
      locale: "en_US",
      type,
      images: image
        ? [{ url: absoluteUrl(image), width: 1200, height: 630, alt: ogTitle }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: image ? [absoluteUrl(image)] : undefined,
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    url: absoluteUrl("/"),
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Management and Technology, Lahore",
    },
    sameAs: [site.github, site.linkedin],
    knowsAbout: [
      "Machine learning",
      "Generative AI",
      "Retrieval-augmented generation",
      "FastAPI",
      "PostgreSQL",
      "Python",
    ],
  };
}

export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.problem,
    url: absoluteUrl(`/projects/${project.slug}`),
    author: {
      "@type": "Person",
      name: site.name,
      url: absoluteUrl("/"),
    },
    codeRepository: project.links.code,
    keywords: project.tech.join(", "),
  };
}
