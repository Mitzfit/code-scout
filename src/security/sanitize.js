export function sanitize(req, _res, next) {
  const trimDeep = (obj) => {
    if (Array.isArray(obj)) return obj.map(trimDeep);
    if (obj && typeof obj === 'object') {
      for (const k of Object.keys(obj)) obj[k] = trimDeep(obj[k]);
      return obj;
    }
    return typeof obj === 'string' ? obj.replace(/[\u0000-\u001F]/g, '').trim() : obj;
  };
  if (req.body) req.body = trimDeep(req.body);
  if (req.query) req.query = trimDeep(req.query);
  next();
}
