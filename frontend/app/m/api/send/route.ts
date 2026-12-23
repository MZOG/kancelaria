// First-party proxy for Umami events, so blockers that block cloud.umami.is
// do not hide visits. Umami Cloud would otherwise see Vercel's address for
// every visitor and merge them into one session, so the visitor's own IP is
// passed on in True-Client-IP (the header Umami Cloud honours; tested).

const umamiEndpoint = "https://gateway.umami.is/api/send";
const websiteId = "7e21c825-ce9d-4d49-9e8e-f2ee6a9487c7";
const maxBody = 64 * 1024;

function clientIp(headers: Headers) {
  // On Vercel both headers are set by the platform, not by the browser.
  return headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0]?.trim();
}

export async function POST(request: Request) {
  const body = await request.text();
  if (body.length > maxBody) return new Response(null, { status: 413 });

  // Forward only events for this website: the proxy must not serve anyone else.
  try {
    if (JSON.parse(body)?.payload?.website !== websiteId) return new Response(null, { status: 400 });
  } catch {
    return new Response(null, { status: 400 });
  }

  const forward = new Headers({ "Content-Type": "application/json" });
  const ip = clientIp(request.headers);
  if (ip) forward.set("True-Client-IP", ip);
  for (const name of [
    "user-agent",
    "accept-language",
    "x-umami-cache",
    "x-umami-website-id",
    "x-umami-hostname",
    "x-vercel-ip-country",
    "x-vercel-ip-country-region",
    "x-vercel-ip-city",
  ]) {
    const value = request.headers.get(name);
    if (value) forward.set(name, value);
  }

  try {
    const response = await fetch(umamiEndpoint, { method: "POST", headers: forward, body });
    return new Response(await response.text(), {
      status: response.status,
      headers: { "Content-Type": response.headers.get("content-type") ?? "application/json" },
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
