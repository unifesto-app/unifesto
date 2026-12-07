export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Apple and Android fetch the app-link files from the bare domain and don't follow redirects.
    if (url.hostname === "unifesto.app" && !url.pathname.startsWith("/.well-known/")) {
      url.hostname = "www.unifesto.app";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
