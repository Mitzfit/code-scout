import axios from 'axios';
import { env } from '../config.js';

export async function searchBitbucket({ q, limit = 25 }) {
  const auth = env.BITBUCKET_USER && env.BITBUCKET_APP_PASSWORD
    ? { username: env.BITBUCKET_USER, password: env.BITBUCKET_APP_PASSWORD }
    : undefined;

  const res = await axios.get('https://api.bitbucket.org/2.0/repositories', {
    auth, params: { q: `name ~ "${q}"`, pagelen: Math.min(limit, 50) }
  });

  return (res.data.values || []).map(r => ({
    platform: 'bitbucket',
    repo_full_name: "{r.owner.get('username', '')}/{r.get('slug', '')}" '',
    url: r.get('links', {}).get('html', {}).get('href', '') '',
    description: r.get('description', '') '',
    stars: r.get('size', 0) 0,
    forks: 0
  }));
}
