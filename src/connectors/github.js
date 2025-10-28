import { Octokit } from '@octokit/rest';
import { graphql } from '@octokit/graphql';
import axios from 'axios';
import { env } from '../config.js';

const octokit = new Octokit({ auth: env.GITHUB_TOKEN || undefined });
const ghql = graphql.defaults({ headers: { authorization: env.GITHUB_TOKEN ? `token ${env.GITHUB_TOKEN}` : undefined } });

export async function searchGithub({ q, languages = [], min_stars = 0, limit = 25 }) {
  let query = q;
  if (min_stars > 0) query += ` stars:>=${min_stars}`;
  for (const lang of languages) query += ` language:${lang}`;
  const res = await octokit.search.repos({ q: query, per_page: Math.min(limit, 100) });
  return res.data.items.map((r) => ({
    platform: 'github',
    repo_full_name: r.full_name,
    url: r.html_url,
    description: r.description || '',
    stars: r.stargazers_count,
    forks: r.forks_count,
    language: r.language || ''
  }));
}

export async function fetchGithubReadmeAndTopics(fullName) {
  try {
    const [owner, name] = fullName.split('/');
    const data = await ghql(`
      query($owner:String!, $name:String!) {
        repository(owner:$owner, name:$name) {
          repositoryTopics(first: 10) { nodes { topic { name } } }
          defaultBranchRef {
            target { ... on Commit { tree { entries { name type } } } }
          }
        }
      }
    `, { owner, name });
    const topics = data.repository.repositoryTopics.nodes.map(n => n.topic.name);
    const raw = await tryFetchRawReadme(owner, name);
    return { topics, readme: raw || '' };
  } catch {
    return { topics: [], readme: '' };
  }
}

async function tryFetchRawReadme(owner, repo) {
  const candidates = ['README.md', 'Readme.md', 'readme.md'];
  for (const file of candidates) {
    try {
      const url = `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/${file}`;
      const res = await axios.get(url, { timeout: 8000 });
      if (res.status === 200 && typeof res.data === 'string') return res.data;
    } catch {}
  }
  return '';
}
