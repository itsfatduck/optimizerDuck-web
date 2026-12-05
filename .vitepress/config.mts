import { defineConfig } from "vitepress";
import { fileURLToPath, URL } from "node:url";
import { config as enConfig, searchLocale as searchLocaleEn } from "./config/en";

const PROD_URL = "https://optimizerduck.app";

// Per-page default descriptions for pages without explicit frontmatter description
const PAGE_DESCRIPTIONS: Record<string, string> = {
  "docs/download":
    "Download optimizerDuck for Windows 10 and 11. Free, portable Windows optimization tool. No installation needed. Get the latest release.",
  "docs/changelog":
    "See all optimizerDuck release notes, version history, bug fixes, and new features. Stay up to date with the latest improvements.",
  "docs/community":
    "Join the optimizerDuck community on Discord and GitHub. Get help, share feedback, report bugs, and connect with other Windows optimization users.",
  "docs/guides/getting-started":
    "Get started with optimizerDuck. Download, launch, change language, and start optimizing your Windows PC for better performance and privacy.",
  "docs/guides/how-it-works":
    "Learn how optimizerDuck works under the hood. Registry edits, Windows Services, Scheduled Tasks, and PowerShell commands explained for safe optimization.",
  "docs/guides/best-practices":
    "Best practices for Windows optimization with optimizerDuck. Safe tweaks for gamers, office users, developers, and daily PC use.",
  "docs/guides/uninstall":
    "How to uninstall optimizerDuck and revert system changes. Step-by-step guide to safely undo all optimizations and remove the portable app.",
  "docs/features/optimize":
    "Optimize Windows performance and privacy with optimizerDuck. Apply tweaks for gaming, network, latency, and system responsiveness.",
  "docs/features/customize":
    "Customize Windows appearance and behavior with optimizerDuck. Tweak desktop icons, taskbar, Explorer, gaming settings, and system features.",
  "docs/features/bloatware":
    "Remove Windows bloatware and pre-installed apps with optimizerDuck. Free up disk space and improve system performance safely.",
  "docs/features/startup-manager":
    "Manage Windows startup programs with optimizerDuck's Startup Manager. Disable unnecessary startup apps to speed up boot time.",
  "docs/features/scheduled-tasks":
    "Manage Windows Scheduled Tasks with optimizerDuck. Disable or remove unnecessary automated processes and improve system performance.",
  "docs/features/disk-cleanup":
    "Free up disk space on Windows with optimizerDuck's Disk Cleanup tool. Remove temporary files, browser caches, and system junk safely.",
  "docs/faq/general":
    "Frequently asked questions about optimizerDuck. Is it safe? Is it free? Does it collect data? Windows 10/11 support, portability, and more.",
  "docs/faq/optimizing":
    "Frequently asked questions about Windows optimization with optimizerDuck. Performance benefits, risks, FPS impact, and how optimizations work.",
  "docs/faq/compatibility":
    "optimizerDuck compatibility guide. Anti-cheat systems, antivirus conflicts, offline use, Windows Server support, and work environment safety.",
  "docs/faq/troubleshooting":
    "Troubleshooting guide for optimizerDuck. Fix SmartScreen warnings, antivirus false positives, download issues, app crashes, and slow performance.",
  "docs/faq/troubleshooting/antivirus":
    "Fix antivirus false positives flagging optimizerDuck. Steps for Windows Defender, Avast, Bitdefender, Malwarebytes, Norton, and others.",
  "docs/faq/troubleshooting/app-wont-open":
    "Fix optimizerDuck not opening or crashing on launch. Check system requirements, run as administrator, verify downloads, and repair system files.",
  "docs/faq/troubleshooting/download":
    "Fix optimizerDuck download issues. Browser blocks, SmartScreen warnings, manual GitHub download, cache clearing, and connectivity checks.",
  "docs/faq/troubleshooting/revert-changes":
    "Revert optimizerDuck system changes. Use System Restore, toggle off optimizations, fix network or audio issues, and restore missing backup files.",
  "docs/faq/troubleshooting/slow-performance":
    "Fix optimizerDuck running slowly or being unresponsive. Close programs, free disk space, manage startup, re-download the app.",
  "docs/faq/troubleshooting/smartscreen":
    "Fix Windows SmartScreen warning for optimizerDuck. Click Run anyway to bypass the Windows protected your PC message safely.",
  "docs/contribute/overview":
    "Contribute to optimizerDuck. Report bugs, suggest features, improve documentation, add translations, or submit code. Open source welcomes you.",
  "docs/contribute/contributors":
    "Meet the optimizerDuck contributors and core maintainers. Learn how to become a contributor and get featured on the contributors page.",
  "docs/contribute/support-me":
    "Support optimizerDuck development. Buy me a coffee, star the GitHub repository, or share the project with friends. Every contribution helps.",
  "docs/contribute/website-development":
    "Guide to developing the optimizerDuck website. VitePress setup, Vue components, Markdown pages, and how to contribute to the documentation.",
  "docs/thanks":
    "Meet the supporters who made optimizerDuck possible. Thank you to everyone who donated, contributed, and supported the project.",
};

// Unique SEO titles per page. No "- optimizerDuck" suffix: the brand is
// already in the title where it matters, and repeating it wastes SERP space.
const SEO_TITLES: Record<string, string> = {
  index: "optimizerDuck: Free Windows Optimization Tool for Windows 10 & 11",
  "docs/download": "Download optimizerDuck for Windows 10 & 11",
  "docs/changelog": "optimizerDuck Changelog & Release History",
  "docs/community": "optimizerDuck Community on Discord & GitHub",
  "docs/thanks": "optimizerDuck Supporters & Contributors",
  "docs/features/optimize": "Windows Optimization Tweaks for Gaming, Privacy & Speed",
  "docs/features/customize": "Windows Customization: Taskbar, Explorer & Desktop Tweaks",
  "docs/features/bloatware": "Remove Windows Bloatware & Pre-installed Apps",
  "docs/features/startup-manager": "Windows Startup Manager: Speed Up Boot Time",
  "docs/features/scheduled-tasks": "Windows Scheduled Tasks: Disable Unneeded Jobs",
  "docs/features/disk-cleanup": "Windows Disk Cleanup: Free Space Safely",
  "docs/guides/getting-started": "Getting Started with optimizerDuck",
  "docs/guides/why-optimize-windows": "Why Optimize Windows? Benefits & Risks",
  "docs/guides/how-it-works": "How optimizerDuck Works",
  "docs/guides/best-practices": "Safe Windows Optimization Best Practices",
  "docs/guides/uninstall": "Uninstall optimizerDuck & Revert Changes",
  "docs/faq/general": "optimizerDuck FAQ: Safety, Privacy & Support",
  "docs/faq/optimizing": "Optimizing Windows FAQ: Performance, FPS & Risks",
  "docs/faq/compatibility": "optimizerDuck Compatibility & Conflicts",
  "docs/faq/troubleshooting": "optimizerDuck Troubleshooting Guide",
  "docs/faq/troubleshooting/smartscreen": "Fix the Windows SmartScreen Warning",
  "docs/faq/troubleshooting/antivirus": "Fix Antivirus False Positives for optimizerDuck",
  "docs/faq/troubleshooting/download": "Fix optimizerDuck Download Problems",
  "docs/faq/troubleshooting/app-wont-open": "Fix optimizerDuck Won't Open or Crashes",
  "docs/faq/troubleshooting/slow-performance": "Fix optimizerDuck Running Slowly",
  "docs/faq/troubleshooting/revert-changes": "Revert optimizerDuck Changes & Restore Windows",
  "docs/contribute/overview": "Contribute to optimizerDuck",
  "docs/contribute/contributors": "optimizerDuck Contributors",
  "docs/contribute/support-me": "Support optimizerDuck Development",
  "docs/contribute/website-development": "optimizerDuck Website Development",
};

export default defineConfig({
  title: "optimizerDuck",
  titleTemplate: false,
  ignoreDeadLinks: true,
  // Repo meta files are not website pages: keep them out of the build and sitemap
  srcExclude: ["README.md", "AGENTS.md"],
  lastUpdated: true,
  cleanUrls: true,
  metaChunk: true,
  description:
    "Free, open-source Windows optimization tool for performance, privacy, and simplicity.",
  lang: "en-US",

  head: [
    // Fonts
    ["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
    [
      "link",
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "anonymous" },
    ],
    // Fonts: single static request, only weights actually used (400/500/600/700), no italics.
    // Non-blocking load via media=print swap + noscript fallback.
    [
      "link",
      {
        rel: "stylesheet",
        href:
          "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap",
        media: "print",
        onload: "this.media='all'",
      },
    ],
    [
      "noscript",
      {},
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap">',
    ],
    ["link", { rel: "icon", href: "/favicon.ico", sizes: "any" }],
    ["link", { rel: "icon", href: "/icon.webp", type: "image/webp" }],
    ["link", { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" }],

    // Meta - Theme & Viewport (Amber-gold brand color for Discord embed sidebar accent)
    ["meta", { name: "theme-color", content: "#d89b1d" }],
    ["meta", { name: "msapplication-TileColor", content: "#0a0a0a" }],
    [
      "meta",
      {
        name: "referrer",
        content: "strict-origin-when-cross-origin",
      },
    ],

    // Meta - SEO
    [
      "meta",
      {
        name: "robots",
        content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
      },
    ],
    [
      "meta",
      { name: "googlebot", content: "index, follow, max-snippet:-1, max-image-preview:large" },
    ],
    ["meta", { name: "mobile-web-app-capable", content: "yes" }],
    [
      "meta",
      {
        name: "format-detection",
        content: "telephone=no, address=no, email=no",
      },
    ],

    // SEO - Keywords
    [
      "meta",
      {
        name: "keywords",
        content: "optimizerDuck, Windows optimization, Windows cleaner, PC optimizer, debloat Windows, privacy tool, free open source, system tweaks, gaming optimization",
      },
    ],
    ["meta", { name: "application-name", content: "optimizerDuck" }],
    ["meta", { name: "apple-mobile-web-app-title", content: "optimizerDuck" }],
    ["meta", { name: "author", content: "fatDuck" }],

    // SEO - Open Graph (1200x630 rich banner for Discord, Twitter/X, Telegram, Facebook)
    ["meta", { property: "og:site_name", content: "optimizerDuck" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:locale", content: "en_US" }],
    ["meta", { property: "og:image", content: `${PROD_URL}/og.png` }],
    ["meta", { property: "og:image:secure_url", content: `${PROD_URL}/og.png` }],
    ["meta", { property: "og:image:type", content: "image/png" }],
    ["meta", { property: "og:image:width", content: "1200" }],
    ["meta", { property: "og:image:height", content: "630" }],
    ["meta", { property: "og:image:alt", content: "optimizerDuck: Free, open-source Windows optimization tool" }],

    // SEO - Twitter Card (summary_large_image with 1200x630 banner)
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:site", content: "@itsfatduck" }],
    ["meta", { name: "twitter:creator", content: "@itsfatduck" }],
    ["meta", { name: "twitter:image", content: `${PROD_URL}/og.png` }],
    ["meta", { name: "twitter:image:alt", content: "optimizerDuck: Free, open-source Windows optimization tool" }],

    // SEO - Structured Data (JSON-LD) - Organization + SoftwareApplication
    [
      "script",
      { type: "application/ld+json" },
      JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${PROD_URL}/#organization`,
            name: "optimizerDuck",
            url: PROD_URL,
            logo: `${PROD_URL}/icon.webp`,
            sameAs: [
              "https://github.com/itsfatduck/optimizerDuck",
              "https://discord.gg/tDUBDCYw9Q",
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": `${PROD_URL}/#softwareapplication`,
            name: "optimizerDuck",
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Windows 10, Windows 11",
            description:
              "Free, open-source Windows optimization tool for performance, privacy, and simplicity.",
            url: PROD_URL,
            image: `${PROD_URL}/og.png`,
            downloadUrl: "https://github.com/itsfatduck/optimizerDuck/releases/latest",
            softwareHelp: {
              "@id": `${PROD_URL}/docs/guides/getting-started`,
            },
            author: {
              "@type": "Person",
              name: "fatDuck",
              url: "https://github.com/itsfatduck",
            },
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            license: "https://github.com/itsfatduck/optimizerDuck/blob/master/LICENSE",
          },
          {
            "@type": "WebSite",
            "@id": `${PROD_URL}/#website`,
            url: PROD_URL,
            name: "optimizerDuck",
            description:
              "Free, open-source Windows optimization tool for performance, privacy, and simplicity.",
            publisher: {
              "@id": `${PROD_URL}/#organization`,
            },
          },
        ],
      }),
    ],
  ],

  // Sitemap for SEO
  sitemap: {
    hostname: PROD_URL,
    lastModified: true,
    changefreq: 'weekly',
    priority: 0.7,
  },

  // Per-page SEO: canonical URLs, dynamic OG/Twitter tags, and rich schema
  transformPageData(pageData) {
    const pageId = pageData.relativePath.replace(/\.md$/, "");
    const canonicalUrl = `${PROD_URL}/${pageId === "index" ? "" : pageId}`;
    const rawTitle = pageData.frontmatter.title || pageData.title || "optimizerDuck";
    const formattedTitle = SEO_TITLES[pageId] ?? rawTitle;
    pageData.title = formattedTitle;
    const pageDesc =
      pageData.frontmatter.description ||
      PAGE_DESCRIPTIONS[pageId] ||
      "Free, open-source Windows optimization tool for performance, privacy, and simplicity.";

    // Per-page Open Graph image (page-specific screenshot or 1200x630 banner)
    let ogImageUrl = `${PROD_URL}/og.png`;
    let ogImageType = "image/png";
    let ogImageAlt = "optimizerDuck: Free, open-source Windows optimization tool";
    // Only the default banner has known dimensions. Omit width/height for
    // custom images instead of claiming the banner size for every image.
    let ogImageWidth: string | undefined = "1200";
    let ogImageHeight: string | undefined = "630";

    if (pageData.frontmatter.image) {
      const img = pageData.frontmatter.image;
      ogImageUrl = img.startsWith("http") ? img : `${PROD_URL}${img.startsWith("/") ? "" : "/"}${img}`;
      if (ogImageUrl.endsWith(".webp")) ogImageType = "image/webp";
      ogImageAlt = formattedTitle;
      ogImageWidth = undefined;
      ogImageHeight = undefined;
    }

    pageData.frontmatter.head ??= [];

    // Canonical URL
    pageData.frontmatter.head.push([
      "link",
      { rel: "canonical", href: canonicalUrl },
    ]);

    // Per-page OG tags
    pageData.frontmatter.head.push([
      "meta",
      { property: "og:title", content: formattedTitle },
    ]);
    pageData.frontmatter.head.push([
      "meta",
      { property: "og:description", content: pageDesc },
    ]);
    pageData.frontmatter.head.push([
      "meta",
      { property: "og:url", content: canonicalUrl },
    ]);
    pageData.frontmatter.head.push([
      "meta",
      { property: "og:type", content: pageId === "index" ? "website" : "article" },
    ]);
    pageData.frontmatter.head.push([
      "meta",
      { property: "og:image", content: ogImageUrl },
    ]);
    pageData.frontmatter.head.push([
      "meta",
      { property: "og:image:secure_url", content: ogImageUrl },
    ]);
    pageData.frontmatter.head.push([
      "meta",
      { property: "og:image:type", content: ogImageType },
    ]);
    if (ogImageWidth) {
      pageData.frontmatter.head.push([
        "meta",
        { property: "og:image:width", content: ogImageWidth },
      ]);
    }
    if (ogImageHeight) {
      pageData.frontmatter.head.push([
        "meta",
        { property: "og:image:height", content: ogImageHeight },
      ]);
    }
    pageData.frontmatter.head.push([
      "meta",
      { property: "og:image:alt", content: ogImageAlt },
    ]);

    // Per-page Twitter tags
    pageData.frontmatter.head.push([
      "meta",
      { name: "twitter:title", content: formattedTitle },
    ]);
    pageData.frontmatter.head.push([
      "meta",
      { name: "twitter:description", content: pageDesc },
    ]);
    pageData.frontmatter.head.push([
      "meta",
      { name: "twitter:image", content: ogImageUrl },
    ]);
    pageData.frontmatter.head.push([
      "meta",
      { name: "twitter:image:alt", content: formattedTitle },
    ]);

    // Article modified time
    if (pageData.lastUpdated) {
      pageData.frontmatter.head.push([
        "meta",
        { property: "article:modified_time", content: new Date(pageData.lastUpdated).toISOString() },
      ]);
    }

    // Breadcrumb structured data per page
    const breadcrumbItems = [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: PROD_URL,
      },
    ];

    if (pageId !== "index") {
      const parts = pageId.split("/");
      let accumulated = "";
      for (let i = 0; i < parts.length; i++) {
        accumulated += "/" + parts[i];
        breadcrumbItems.push({
          "@type": "ListItem",
          position: i + 2,
          name:
            i === parts.length - 1
              ? rawTitle
              : parts[i].replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
          item: `${PROD_URL}${accumulated}`,
        });
      }
    }

    pageData.frontmatter.head.push([
      "script",
      { type: "application/ld+json" },
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}/#breadcrumb`,
        itemListElement: breadcrumbItems,
      }),
    ]);

    // TechArticle structured data for documentation pages
    if (pageId.startsWith("docs/")) {
      pageData.frontmatter.head.push([
        "script",
        { type: "application/ld+json" },
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TechArticle",
          "@id": `${canonicalUrl}/#article`,
          headline: rawTitle,
          description: pageDesc,
          url: canonicalUrl,
          inLanguage: "en-US",
          mainEntityOfPage: canonicalUrl,
          ...(pageData.lastUpdated ? { dateModified: new Date(pageData.lastUpdated).toISOString() } : {}),
          author: {
            "@type": "Person",
            name: "fatDuck",
            url: "https://github.com/itsfatduck",
          },
          publisher: {
            "@id": `${PROD_URL}/#organization`,
          },
        }),
      ]);
    }
  },

  // The synthetic 404 page bypasses transformPageData, so handle it here.
  transformHead({ pageData }) {
    if (!pageData.isNotFound) return [];
    return [["meta", { name: "robots", content: "noindex, follow" }]];
  },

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
    // Lazy-load images so off-screen screenshots never block first paint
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
