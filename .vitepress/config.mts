import { defineConfig } from "vitepress";
import { fileURLToPath, URL } from "node:url";
import { config as enConfig, searchLocale as searchLocaleEn } from "./config/en";
import { PROD_URL, SITE_DESCRIPTION, SITE_NAME } from "./config/site";
import { HEAD_TAGS, applyPageSeo, notFoundHead } from "./config/seo";

export default defineConfig({
  title: SITE_NAME,
  titleTemplate: false,
  ignoreDeadLinks: true,
  // Repo meta files are not website pages: keep them out of the build and sitemap
  srcExclude: ["README.md", "AGENTS.md"],
  lastUpdated: true,
  cleanUrls: true,
  metaChunk: true,
  description: SITE_DESCRIPTION,
  lang: "en-US",

  head: HEAD_TAGS,

  sitemap: {
    hostname: PROD_URL,
    lastModified: true,
    changefreq: "weekly",
    priority: 0.7,
  },

  transformPageData: applyPageSeo,
  transformHead: notFoundHead,

  themeConfig: {
    logo: "/icon.webp",
    siteTitle: 'optimizer<span class="duck-text">Duck</span>',

    socialLinks: [
      { icon: "discord", link: "https://discord.gg/tDUBDCYw9Q" },
      {
        icon: "github",
        link: "https://github.com/itsfatduck/optimizerDuck",
      },
    ],

    search: {
      provider: "local",
      options: {
        locales: {
          ...searchLocaleEn,
        },
      },
    },
  },

  locales: {
    ...enConfig,
  },

  markdown: {
    image: {
      lazyLoading: true,
    },
  },

  vite: {
    build: {
      // Skip gzip size reporting during build; Cloudflare compresses at the edge
      reportCompressedSize: false,
    },
    resolve: {
      alias: ["VPNavBarMenu", "VPNavScreenMenu", "VPFooter", "VPFeature"].map(
        (componentName) => ({
          find: new RegExp(`^.*/${componentName}\\.vue$`),
          replacement: fileURLToPath(
            new URL(
              `./theme/components/${componentName.replace(/^VP/, "")}.vue`,
              import.meta.url,
            ),
          ),
        }),
      ),
    },
  },
});