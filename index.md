---
# https://vitepress.dev/reference/default-theme-home-page
layout: home
sidebar: true

hero:
  name: optimizer<span class="duck-text">Duck</span>
  text: "Windows optimization tool"
  tagline: "A simple and powerful multilingual open-source system optimizer for Windows, built by and for the community, helping you clean, tweak, and optimize your PC more easily than ever."
  image:
    src: /icon.webp
    alt: optimizerDuck
  actions:
    - theme: brand
      text: Download for Windows
      link: /docs/download
    - theme: alt
      text: Get Started
      link: /docs/guides/getting-started
    - theme: alt
      text: Why Optimize Windows?
      link: /docs/guides/why-optimize-windows
features:
  - icon: github
    link: https://github.com/itsfatduck/optimizerDuck
    linkText: View on GitHub
    title: Open Source & Community
    details: Proudly developed on GitHub with 5k+ stars. optimizerDuck is built by and for the community to help everyone clean and tweak their PC.

  - icon: globe
    title: Multi-Language Support
    link: /docs/guides/getting-started#changing-language
    linkText: View supported languages
    details: Available in 14+ languages with community-driven translations. Choose from English, Vietnamese, Chinese, Russian, French, German, Hebrew, Korean, Spanish, Japanese, Polish, Portuguese (Brazil), Turkish, and more.

  - icon: screwdriver-wrench
    link: /docs/features/optimize
    linkText: View available features
    title: Windows Optimization Suite
    details: Optimize your PC with essential Windows tweaks, gaming enhancements, and privacy controls. Includes built-in utilities for startup management, scheduled tasks, and system customization.
---

<div class="home-section home-section--notice">
  <div class="site-notice">
    <span class="site-notice__icon"><Icon name="shield-exclamation" :size="18" /></span>
    <p class="site-notice__text">
      <strong>optimizerduck.app is the only official website.</strong>
      Every other domain is a fake copy, not built or maintained by me. Download from this site or the official GitHub repository <a href="https://github.com/itsfatduck/optimizerDuck" target="_blank" rel="noopener">itsfatduck/optimizerDuck</a>.
    </p>
  </div>
</div>

<div class="home-section">
  <h2 class="home-section__title">Thanks to all contributors</h2>
  <ContributorMarquee :repo="'itsfatduck/optimizerDuck'" />
</div>

<div class="home-section home-section--donation">
  <h2 class="home-section__title">Support the project</h2>
  <p class="home-section__desc">optimizerDuck is 100% free and open-source. If you find it helpful, consider supporting continued development!</p>
  
  <div class="donation-grid">
    <SupportCard
      title="Buy me a coffee"
      description="Support ongoing development with card or PayPal via Ko-fi."
      icon="kofi"
      url="https://ko-fi.com/itsfatduck"
      ctaText="Donate on Ko-fi"
    />
    <SupportCard
      title="Crypto Donation"
      description="Donate directly with Bitcoin, Ethereum, USDT (TRC-20), or Litecoin."
      icon="crypto"
      url="/docs/contribute/support-me#crypto-donations"
      ctaText="View crypto addresses"
    />
  </div>

  <p class="other-support-cta">
    Looking for other ways to contribute?
    <a href="/docs/contribute/support-me" class="supporters-link">View other ways to support &rarr;</a>
  </p>
</div>

<div class="home-section home-section--thanks">
  <h2 class="home-section__title">Special Thanks</h2>
  <p class="home-section__desc">A heartfelt thank you to everyone who has supported the project!</p>
  <div class="supporters-grid">
    <SupporterCard name="Stefan Monov" />
    <SupporterCard name="Laymond" />
    <SupporterCard name="Germdemonizer" />
    <SupporterCard name="ElderGeek" />
    <SupporterCard name="EvaColli" />
    <SupporterCard name="Hello" />
    <SupporterCard name="winuser" />
    <SupporterCard name="Brad" />
  </div>
  <p class="supporters-cta">
    Want to be featured here?
    <a href="/docs/thanks" class="supporters-link">View all supporters</a>
  </p>
</div>

<style>
.home-section {
  max-width: 1152px;
  margin: 4rem auto 2rem;
  padding: 0 1.5rem;
  text-align: center;
}
.home-section__title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: var(--vp-c-text-1);
}
.home-section__desc {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  margin-bottom: 1.5rem;
}
.home-section--donation .home-section__desc {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  margin-bottom: 1.5rem;
}

/* ── Official site notice ── */
.home-section--notice {
  margin-bottom: 0;
  max-width: 1152px;
}

.site-notice {
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
  padding: 1.05rem 1.2rem;
  text-align: left;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
}

.site-notice__icon {
  flex: none;
  display: flex;
  color: var(--vp-c-text-3);
  margin-top: 2px;
}

.site-notice__text {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.site-notice__text strong {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.site-notice__text a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.2s;
}

.site-notice__text a:hover {
  color: var(--vp-c-brand-2);
}

/* ── Donation Grid ── */
.donation-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  max-width: 860px;
  margin: 0 auto;
  text-align: left;
}

@media (min-width: 640px) {
  .donation-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.donation-grid :deep(.support-card) {
  margin-bottom: 0;
  height: 100%;
}

.other-support-cta {
  font-size: 0.88rem;
  color: var(--vp-c-text-3);
  margin-top: 1.5rem;
}

/* ── Special Thanks ── */
.home-section--thanks {
  margin-top: 3rem;
}

.supporters-grid {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin: 1.5rem 0;
}

.supporters-cta {
  font-size: 0.82rem;
  color: var(--vp-c-text-3);
  margin-top: 1rem;
}

.supporters-link {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.2s;
}

.supporters-link:hover {
  color: var(--vp-c-brand-2);
}
</style>
