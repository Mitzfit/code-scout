import { startServer } from './server.js';
import { loadEnv } from './utils/env.js';

loadEnv();
startServer().catch((err) => {
  console.error('Fatal error starting server:', err);
  process.exit(1);
});
