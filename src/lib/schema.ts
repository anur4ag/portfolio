import { z } from "zod";

export const ThemeSchema = z.object({
  default: z.union([z.literal("dark"), z.literal("light")]).default("dark"),
  colors: z
    .object({
      accent: z.string().default("#7c3aed"),
      muted: z.string().default("#94a3b8"),
      bg: z.string().default("#071019"),
    })
    .default({ accent: "#7c3aed", muted: "#94a3b8", bg: "#071019" }),
});

export const MetaSchema = z.object({
  name: z.string(),
  title: z.string(),
  tagline: z.string(),
  email: z.string().email(),
  resumeUrl: z.string(),
  theme: ThemeSchema,
});

export const BioSchema = z.object({
  short: z.string(),
  long: z.string(),
});

export const ProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  stack: z.array(z.string()).default([]),
  repo: z.string().optional(),
  live: z.string().optional(),
  highlight: z.boolean().default(false),
});

export const ExperienceSchema = z.object({
  company: z.string(),
  role: z.string(),
  period: z.string(),
  summary: z.string(),
});

export const CommandsSchema = z.record(z.string(), z.string());

export const SiteSchema = z.object({
  meta: MetaSchema,
  bio: BioSchema,
  projects: z.array(ProjectSchema).default([]),
  experience: z.array(ExperienceSchema).default([]),
  commands: CommandsSchema,
});

export type Theme = z.infer<typeof ThemeSchema>;
export type Meta = z.infer<typeof MetaSchema>;
export type Bio = z.infer<typeof BioSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Commands = z.infer<typeof CommandsSchema>;
export type Site = z.infer<typeof SiteSchema>;
