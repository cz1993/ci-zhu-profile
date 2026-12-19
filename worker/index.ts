import { feedbackRequest } from "./feedback";
/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";

const PRIMARY_HOSTNAME = "ci-zhu.com";
const REDIRECT_HOSTNAMES = new Set([
  "www.ci-zhu.com",
  "cz1993.com",
  "www.cz1993.com",
]);

interface Env {
  ASSETS: Fetcher;
  DB?: D1Database;
  FEEDBACK_REVIEW_KEY?: string;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (REDIRECT_HOSTNAMES.has(url.hostname) || (url.hostname === PRIMARY_HOSTNAME && url.protocol === "http:")) {
      url.protocol = "https:";
      url.host = PRIMARY_HOSTNAME;

      return new Response(null, {
        status: 308,
        headers: {
          "Cache-Control": "public, max-age=3600",
          Location: url.toString(),
        },
      });
    }

    // VibeRoll saves are origin-specific. Redirect aliases before serving its static entry point.
    if (url.pathname === "/viberoll" || url.pathname === "/viberoll/") return env.ASSETS.fetch(request);

    if (url.pathname.startsWith("/api/feedback/")) return feedbackRequest(request, env);

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
