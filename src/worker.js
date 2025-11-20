export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const accept = request.headers.get('accept') || ''

    // Try to serve the asset
    let res = await env.ASSETS.fetch(request)

    // If the asset is not found and it's a navigation request, serve index.html (SPA fallback)
    if (res.status === 404 && accept.includes('text/html')) {
      const indexRequest = new Request(new URL('/index.html', url), request)
      res = await env.ASSETS.fetch(indexRequest)
    }

    return res
  },
}
