// default open-next.config.ts file created by @opennextjs/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
// import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

const config = defineCloudflareConfig({
	// For best results consider enabling R2 caching
	// See https://opennext.js.org/cloudflare/caching for more details
	// incrementalCache: r2IncrementalCache
});

export default {
	...config,
	// `pnpm run build` runs the OpenNext build, so OpenNext must call Next.js
	// directly here. Its default (the build script) would call itself forever.
	buildCommand: "pnpm run content && pnpm exec next build",
};
