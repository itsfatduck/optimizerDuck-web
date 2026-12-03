<script setup>
import DefaultTheme from "vitepress/theme";
import { onMounted } from "vue";
import HeroBadges from "./components/HeroBadges.vue";

onMounted(() => {
  // Restore functional transitions when OS-level reduced motion triggers VitePress's base.css universal 0s duration kill.
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let s = 0; s < document.styleSheets.length; s++) {
      const sheet = document.styleSheets[s];
      try {
        const rules = sheet.cssRules || [];
        for (let i = rules.length - 1; i >= 0; i--) {
          const rule = rules[i];
          if (!(rule instanceof CSSMediaRule)) continue;
          const cond = rule.conditionText?.replace(/\s/g, "").toLowerCase();
          if (cond !== "(prefers-reduced-motion:reduce)") continue;
          const innerRules = rule.cssRules || [];
          for (let j = 0; j < innerRules.length; j++) {
            const inner = innerRules[j];
            if (inner instanceof CSSStyleRule && inner.style?.transitionDuration === "0s") {
              sheet.deleteRule(i);
              break;
            }
          }
        }
      } catch (_) { /* cross-origin stylesheet, skip */ }
    }
  }
});
</script>

<template>
  <DefaultTheme.Layout>
    <template #home-hero-actions-after>
      <ClientOnly>
        <HeroBadges />
      </ClientOnly>
    </template>
  </DefaultTheme.Layout>
</template>
