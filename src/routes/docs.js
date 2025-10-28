import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import YAML from 'yaml';
import swaggerUi from 'swagger-ui-express';

const router = Router();
const specPath = path.resolve(process.cwd(), 'openapi.yaml');
const spec = YAML.parse(fs.readFileSync(specPath, 'utf8'));

router.use('/', swaggerUi.serve, swaggerUi.setup(spec, {
  swaggerOptions: { docExpansion: 'list', displayRequestDuration: true }
}));

export default router;
