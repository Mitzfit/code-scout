import { v4 as uuid } from 'uuid';
import { BotKinds } from './registry.js';
import { runSearchBot } from './bots/searchBot.js';
import { runCrawlBot } from './bots/crawlBot.js';

const bots = new Map();

export function createBot({ kind, config = {} }) {
  if (!Object.values(BotKinds).includes(kind)) throw new Error('Unsupported bot kind');
  const id = uuid();
  const token = uuid();
  const bot = { id, kind, token, createdAt: new Date().toISOString(), config, tasks: [] };
  bots.set(id, bot);
  return { id, token, kind, createdAt: bot.createdAt };
}

export function getBot(id) {
  const b = bots.get(id);
  if (!b) throw new Error('Bot not found');
  return b;
}

export function authBot(id, token) {
  const b = getBot(id);
  if (b.token !== token) throw new Error('Invalid bot token');
  return b;
}

export async function runTask(bot, input) {
  const id = uuid();
  const task = { id, status: 'running', input, createdAt: new Date().toISOString() };
  bot.tasks.unshift(task);

  try {
    let output;
    if (bot.kind === BotKinds.SEARCH) {
      output = await runSearchBot(input);
    } else if (bot.kind === BotKinds.CRAWL) {
      output = await runCrawlBot(input);
    } else {
      throw new Error('Unknown bot kind');
    }
    task.status = 'done';
    task.output = output;
    return task;
  } catch (e) {
    task.status = 'error';
    task.error = e.message;
    return task;
  }
}
