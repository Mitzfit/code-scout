export function applySecurityHeaders(app) {
  app.disable('x-powered-by');
}
