import { onRequestPost } from '../functions/api/submit.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/submit') {
      if (request.method !== 'POST') {
        return Response.json({ message: 'Método não permitido.' }, {
          status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' }
        });
      }
      return onRequestPost({ request, env });
    }
    if (pathname.startsWith('/api/')) {
      return Response.json({ message: 'Rota não encontrada.' }, { status: 404 });
    }
    return env.ASSETS.fetch(request);
  }
};
