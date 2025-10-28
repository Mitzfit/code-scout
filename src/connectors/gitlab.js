import axios from 'axios';
import { env } from '../config.js';

export async function searchGitlab({ q, limit = 25 }) {
  const url = 'https://gitlab.com/api/v4/projects';
  const res = await axios.get(url, {
    params: { search: q, per_page: Math.min(limit, 100) },
    headers: env.GITLAB_TOKEN ? { 'PRIVATE-TOKEN': env.GITLAB_TOKEN } : {}
  });
  return res.data.map(p => ({
    platform: 'gitlab',
    repo_full_name: p.path_with_namespace,
    url: p.web_url,
    description: p.description || '',
    stars: p.star_count || 0,
    forks: p.forks_count || 0,
  }));
}
