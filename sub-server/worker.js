export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (!env.TOKEN || path !== `/sub/${env.TOKEN}`) {
      return new Response("Not found", { status: 404 });
    }

    const res = await fetch(env.SOURCE_URL, { cf: { cacheTtl: 300 } });
    if (!res.ok) return new Response("Source error", { status: 502 });

    let text = (await res.text())
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .join("\n");

    // Plain-text lists are Base64 encoded; Base64 files pass through
    if (text.includes("://")) {
      const bytes = new TextEncoder().encode(text);
      let binary = "";
      for (const b of bytes) binary += String.fromCharCode(b);
      text = btoa(binary);
    }

    return new Response(text, {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
