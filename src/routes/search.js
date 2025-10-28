import { Router } from 'express';
import { searchQuerySchema } from '../validation/schemas.js';
import { searchGithub, fetchGithubReadmeAndTopics } from '../connectors/github.js';
import { searchGitlab } from '../connectors/gitlab.js';
import { searchBitbucket } from '../connectors/bitbucket.js';
import { indexRepositories } from '../search/indexer.js';
import { semanticSearch } from '../search/search.js';
import { queue } from '../queue/queue.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const body = searchQuerySchema.parse(req.body);

    const searches = [];
    if (body.platforms.includes('github')) searches.push(searchGithub(body));
    if (body.platforms.includes('gitlab')) searches.push(searchGitlab(body));
    if (body.platforms.includes('bitbucket')) searches.push(searchBitbucket(body));

    const resultsArrays = await Promise.allSettled(searches);
    const repos = resultsArrays
      .flatMap(r => r.status === 'fulfilled' ? r.value : [])
      .slice(0, body.limit * 3);

    const enriched = await indexRepositories(repos, {
      enrichText: async (r) => {
        if (r.platform === 'github') {
          const { readme, topics } = await queue.add(() => fetchGithubReadmeAndTopics(r.repo_full_name));
          return [topics.join(' '), readme].filter(Boolean).join('\n');
        }
        return r.description || '';
      }
    });

    const finalResults = body.ai
      ? await semanticSearch(body.q, body.limit)
      : enriched.slice(0, body.limit);

    res.json({ count: finalResults.length, results: finalResults });
  } catch (e) { next(e); }
});

export default router;
