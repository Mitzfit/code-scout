import { z } from 'zod';

export const searchQuerySchema = z.object({
  q: z.string().min(1).max(200),
  platforms: z.array(z.enum(['github', 'gitlab', 'bitbucket'])).default(['github']),
  languages: z.array(z.string()).default([]),
  min_stars: z.number().int().min(0).default(0),
  limit: z.number().int().min(1).max(100).default(25),
  use_scraper: z.boolean().default(false),
  ai: z.boolean().default(true)
});

export const crawlBodySchema = z.object({
  repo_url: z.string().url(),
  platform: z.enum(['github', 'gitlab', 'bitbucket']),
  use_scraper: z.boolean().default(false)
});
