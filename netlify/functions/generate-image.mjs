// Netlify Function: server-side image generation proxy.
// Configure OPENAI_API_KEY in Netlify environment variables. Never put it in browser code.
const json = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": process.env.MOVEXA_ALLOWED_ORIGIN || "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  },
  body: JSON.stringify(body)
});

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return json(204, {});
  if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed" });
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return json(503, { error: "Image generation is not configured. Add OPENAI_API_KEY to the hosting environment." });
  let input;
  try { input = JSON.parse(event.body || "{}"); } catch { return json(400, { error: "Invalid JSON body" }); }
  const prompt = typeof input.prompt === "string" ? input.prompt.trim() : "";
  if (!prompt || prompt.length > 4000) return json(400, { error: "Prompt must contain 1–4000 characters." });
  try {
    const upstream = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.MOVEXA_IMAGE_MODEL || "gpt-image-1", prompt, size: "1024x1024", n: 1 })
    });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return json(upstream.status, { error: payload.error?.message || "Image provider request failed." });
    const image = payload.data?.[0]?.b64_json;
    if (!image) return json(502, { error: "The image provider returned no image." });
    return json(200, { image: "data:image/png;base64," + image, revisedPrompt: payload.data[0].revised_prompt || "" });
  } catch {
    return json(502, { error: "Could not reach the image provider. Please try again." });
  }
}
