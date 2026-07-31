import { z } from "zod";

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const projectSchema = z.object({
  slug,
  title: z.string().min(2),
  summary: z.string().min(10),
  contentStatus: z.enum(["demo", "verified"]),
});

const serviceSchema = z.object({
  slug,
  title: z.string().min(2),
  summary: z.string().min(10),
});

export type Project = z.infer<typeof projectSchema>;
export type Service = z.infer<typeof serviceSchema>;

export function parseProjects(input: unknown): Project[] {
  return z.array(projectSchema).parse(input);
}

export function parseServices(input: unknown): Service[] {
  return z.array(serviceSchema).parse(input);
}
