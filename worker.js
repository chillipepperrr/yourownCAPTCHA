export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    return new Response(JSON.stringify({
      status: "Cloudflare Worker Ready",
      path: url.pathname
    }), {
      headers: {
        "Content-Type": "application/json"
      }
    });
  }
}
