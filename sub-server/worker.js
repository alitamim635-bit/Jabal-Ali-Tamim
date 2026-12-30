const CHANNELS = ["Mehxray", "V2ray_Alpha", "prrofile_purple", "ProxyMtAlpha"];
const PATTERN = /(?<![a-z])(?:vless|vmess|trojan|ss):\/\/[^\s<>"']+/g;

async function readText(url) {
  try {
    const res = await fetch(url, { cf: { cacheTtl: 300 } });
    return res.ok ? await res.text() : "";
  } catch {
    return "";
  }
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (!env.TOKEN || path !== "/sub/" + env.TOKEN) return new Response("Not found", { status: 404 });

    const manual = (await readText(env.SOURCE_URL))
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("#"));

    const pages = await Promise.all(CHANNELS.map((c) => readText("https://t.me/s/" + c)));
    const collected = pages.flatMap((html) => {
      const text = html
        .replace(/<br\s*\/?>|<\/div>|<\/pre>/g, "\n")
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&");
      return (text.match(PATTERN) || []).slice(-30);
    });

    const list = [...new Set([...manual, ...collected])].join("\n");
    const bytes = new TextEncoder().encode(list);
    let binary = "";
    for (const b of bytes) binary += String.fromCharCode(b);

    return new Response(btoa(binary), {
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  },
};
