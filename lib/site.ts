export const site = {
  name: "Muhammad Umair",
  role: "AI/ML Developer",
  email: "malik21131918@gmail.com",
  location: "Johar Town, Lahore, Pakistan",
  github: "https://github.com/malikumair-ai",
  linkedin: "https://www.linkedin.com/in/muhammad-umair-90621b329",
  description:
    "AI/ML developer building end-to-end machine learning and generative AI systems, from data and evaluation to an API people can use.",
  availability:
    "Open to AI/ML roles, AI training and evaluation work, and freelance projects.",
  resume: "/Muhammad_Umair_Resume.pdf",
  monogram: "MU",
} as const;

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export const socials = [
  { href: site.github, label: "GitHub" },
  { href: site.linkedin, label: "LinkedIn" },
] as const;

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ??
    process.env.VERCEL_URL?.trim();

  if (vercel) {
    return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${getSiteUrl()}/`).toString();
}
