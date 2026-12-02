# MOVEXA AI

A responsive creative workspace with local media preview and an optional server-side image-generation integration.

## Available in the browser
- Dashboard, image studio, media studio, and plans navigation.
- Mobile navigation.
- Local image/video preview (files remain in the browser).
- Prompt preparation and copying.
- No active checkout, no wallet address, and no fake free credits.

## Enable real image generation
The site must be deployed to a serverless host that runs Netlify Functions. GitHub Pages only serves static files and cannot run this function.

1. Import this repository into Netlify and deploy it.
2. In Netlify, open **Site configuration → Environment variables**.
3. Add `OPENAI_API_KEY` as a secret. Never paste the key into HTML, JavaScript, or GitHub.
4. Optionally set `MOVEXA_IMAGE_MODEL` (defaults to `gpt-image-1`).
5. Set `MOVEXA_ALLOWED_ORIGIN` to your deployed site's origin.
6. Redeploy after changing environment variables.

The function is available at `/api/generate-image`. A valid provider account is required and generation may incur provider charges. No API key or paid account is included.

## Not connected yet
- Video generation and image-to-video editing (requires a separate video provider and credentials).
- User accounts, cloud project storage, subscriptions, and payment processing.
- Production abuse protection/rate limiting. Add hosting-level rate limiting and provider usage limits before making this a public service.

## Local preview
Open `index.html` in a browser. Upload preview works without a backend; image generation reports a clear setup error until deployed and configured.
