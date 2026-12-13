import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { z } from "zod";

const categoryEnum = z.enum(["machine-learning", "generative-ai", "data-sql"]);
const statusEnum = z.enum(["live", "source"]);

const screenshotSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  caption: z.string().optional(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const metricSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
  note: z.string().optional(),
});

const frontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  tagline: z.string().min(1),
  problem: z.string().min(1),
  role: z.string().min(1),
  timeframe: z.string().min(1),
  status: statusEnum,
  category: categoryEnum,
  tech: z.array(z.string().min(1)).min(1),
  metrics: z.array(metricSchema).min(1),
  links: z.object({
    live: z.string().url().optional(),
    code: z.string().url(),
    writeup: z.string().url().optional(),
  }),
  featured: z.boolean().optional(),
  order: z.number().int().nonnegative(),
  screenshots: z.array(screenshotSchema).optional(),
});

export type ProjectCategory = z.infer<typeof categoryEnum>;
export type ProjectStatus = z.infer<typeof statusEnum>;
export type ProjectMetric = z.infer<typeof metricSchema>;
export type ProjectScreenshot = z.infer<typeof screenshotSchema>;
export type Project = z.infer<typeof frontmatterSchema> & {
  content: string;
};
export type ProjectSummary = Omit<Project, "content">;

const contentDir = path.join(process.cwd(), "content", "projects");

export const getAllProjects = cache((): Project[] => {
  if (!fs.existsSync(contentDir)) {
    return [];
  }

  return fs
    .readdirSync(contentDir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const fullPath = path.join(contentDir, file);
      const raw = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(raw);
      const parsed = frontmatterSchema.safeParse(data);

      if (!parsed.success) {
        throw new Error(
          `Invalid project frontmatter in ${file}: ${parsed.error.message}`,
        );
      }

      return {
        ...parsed.data,
        content,
      };
    })
    .sort((a, b) => a.order - b.order);
});

export const getProject = cache((slug: string): Project | undefined => {
  return getAllProjects().find((project) => project.slug === slug);
});

export const getProjectSummaries = cache((): ProjectSummary[] => {
  return getAllProjects().map(({ content, ...summary }) => {
    void content;
    return summary;
  });
});

export const getFeaturedProjects = cache((): ProjectSummary[] => {
  return getProjectSummaries().filter((project) => project.featured);
});

export const getProjectSlugs = cache((): string[] => {
  return getAllProjects().map((project) => project.slug);
});

export function getAdjacentProjects(slug: string) {
  const projects = getProjectSummaries();
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}



