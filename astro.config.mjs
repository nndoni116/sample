import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import cloudflare from "@astrojs/cloudflare";

const isDev = process.env.NODE_ENV === "development";

export default defineConfig({
  integrations: [tailwind()],

  devToolbar: { enabled: false },

  output: isDev ? "static" : "server",

  ...(isDev
    ? {}
    : {
        // Keep image delivery self-contained. The Cloudflare image service emits
        // /cdn-cgi/image URLs, which require Image Transformations to be enabled
        // separately and otherwise return 404 on Pages deployments.
        adapter: cloudflare({ imageService: "passthrough" }),
      }),
});
