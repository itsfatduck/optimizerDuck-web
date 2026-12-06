<script setup>
import { computed, onMounted, onUnmounted, ref, watch, nextTick } from "vue";
import { useGitHub } from "../../composables/useGitHub";
import { createGitHubMD } from "../../utils/markdown";
import Icon from "../Icon.vue";

const props = defineProps({
  repo: {
    type: String,
    required: true,
  },
});

const {
  latestRelease: release,
  loadingLatest: loading,
  errorLatest: error,
  fetchLatestRelease,
} = useGitHub(props.repo);

const renderMD = createGitHubMD(props.repo);

const detectedArch = ref(null);

onMounted(async () => {
  fetchLatestRelease();

  // Chromium exposes the CPU architecture. Other browsers stay on the x64
  // default, which covers almost every Windows PC.
  try {
    const { architecture } = (await navigator.userAgentData?.getHighEntropyValues(["architecture"])) ?? {};
    if (architecture === "arm") detectedArch.value = "ARM64";
    else if (architecture === "x86") detectedArch.value = "x86";
    else if (architecture) detectedArch.value = "x64";
  } catch {
    detectedArch.value = null;
  }
});

// Collapse long release notes. Estimated from the raw body length instead of
// measuring the DOM: measuring feeds back into layout and forces a full-height
// first paint. ~1000 chars ≈ 280px of body text at doc measure.
const isLong = computed(() => (release.value?.body?.length || 0) > 1000);
const isExpanded = ref(false);

const renderedBody = computed(() => {
  if (!release.value?.body) return "";
  return renderMD(release.value.body, "latest-release");
});

const formatSize = (bytes) => {
  if (!bytes) return "";
  const k = 1024;
  const units = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + units[i];
};

const formatDownloads = (count) => new Intl.NumberFormat().format(count || 0);

const getAssetArch = (name) => {
  if (!name) return null;
  const lower = name.toLowerCase();
  if (lower.includes("arm64")) return "ARM64";
  if (lower.includes("x64") || lower.includes("win64")) return "x64";
  if (lower.includes("x86") || lower.includes("win32")) return "x86";
  return null;
};

const platformLabel = (arch) =>
  ({
    ARM64: "Windows 11 on ARM",
    x64: "Windows 10 & 11 · 64-bit",
    x86: "Windows 10 & 11 · 32-bit",
  })[arch] || "Windows";

const shortLabel = (asset) =>
  ({
    ARM64: "ARM64 build",
    x64: "64-bit build",
    x86: "32-bit build",
  })[asset.arch] || asset.name;

const assets = computed(() =>
  (release.value?.assets || []).map((asset) => ({
    ...asset,
    arch: getAssetArch(asset.name),
  })),
);

const recommendedId = computed(() => {
  const list = assets.value;
  const match = detectedArch.value && list.find((a) => a.arch === detectedArch.value);
  const fallback =
    list.find((a) => a.arch === "x64") ||
    list.find((a) => /\.exe$/i.test(a.name)) ||
    list[0];
  return (match || fallback)?.id;
});

const recommended = computed(() => assets.value.find((a) => a.id === recommendedId.value));
const otherAssets = computed(() => assets.value.filter((a) => a.id !== recommendedId.value));

const recommendedLabel = computed(() =>
  detectedArch.value && recommended.value?.arch === detectedArch.value
    ? "Recommended for your device"
    : "Recommended for most PCs",
);

const totalDownloads = computed(() =>
  assets.value.reduce((total, asset) => total + (asset.download_count || 0), 0),
);

const showDialog = ref(false);
const selectedAsset = ref(null);
const dialogCloseBtn = ref(null);

const closeDialog = () => {
  showDialog.value = false;
  selectedAsset.value = null;
};

const handleDownload = (asset) => {
  selectedAsset.value = asset;
  showDialog.value = true;
  const a = document.createElement("a");
  a.href = asset.browser_download_url;
  a.download = asset.name;
  document.body.appendChild(a);
  try {
    a.click();
  } finally {
    document.body.removeChild(a);
  }
};

const onDialogKeydown = (e) => {
  if (e.key === "Escape") closeDialog();
};

watch(showDialog, async (open) => {
  if (open) {
    await nextTick();
    dialogCloseBtn.value?.focus?.();
    window.addEventListener("keydown", onDialogKeydown);
  } else {
    window.removeEventListener("keydown", onDialogKeydown);
  }
});

onUnmounted(() => window.removeEventListener("keydown", onDialogKeydown));
</script>

<template>
  <div class="gh-release" v-if="release">
    <header class="gh-release__head">
      <span class="gh-release__eyebrow">Latest release</span>
      <div class="gh-release__title-row">
        <h3 class="gh-release__title">{{ release.tag_name }}</h3>
        <span v-if="release.prerelease" class="gh-release__badge">Pre-release</span>
      </div>
      <p v-if="release.name && release.name !== release.tag_name" class="gh-release__name">
        {{ release.name }}
      </p>
      <div class="gh-release__meta">
        <span class="gh-meta-item">
          <Icon name="calendar" :size="13" />
          {{ new Date(release.published_at).toLocaleDateString() }}
        </span>
        <span class="gh-meta-sep" />
        <span class="gh-meta-item">
          <Icon name="arrow-down" :size="12" />
          {{ formatDownloads(totalDownloads) }} downloads
        </span>
        <span class="gh-meta-sep" />
        <a :href="release.html_url" target="_blank" rel="noopener" class="gh-meta-link">
          <Icon name="github" :size="14" />
          <span>Release on GitHub</span>
          <Icon name="arrow-up-right-from-square" :size="10" />
        </a>
      </div>
    </header>

    <section v-if="recommended" class="gh-download" aria-label="Download optimizerDuck">
      <div class="gh-download__main">
        <div class="gh-download__text">
          <span class="gh-download__platform">{{ platformLabel(recommended.arch) }}</span>
          <span class="gh-download__sub">
            {{ recommendedLabel }} &middot; {{ formatSize(recommended.size) }}
          </span>
        </div>
        <button
          class="gh-download__button"
          @click="handleDownload(recommended)"
          :aria-label="'Download ' + recommended.name"
        >
          Download
          <Icon name="arrow-down" :size="14" />
        </button>
      </div>

      <div v-if="otherAssets.length" class="gh-download__others">
        <button
          v-for="asset in otherAssets"
          :key="asset.id"
          class="gh-download__other"
          @click="handleDownload(asset)"
          :aria-label="'Download ' + asset.name"
        >
          <span class="gh-download__other-name">
            {{ shortLabel(asset) }}
            <span class="gh-download__other-size">{{ formatSize(asset.size) }}</span>
          </span>
          <span class="gh-download__other-action">
            Download
            <Icon name="arrow-down" :size="12" />
          </span>
        </button>
      </div>

      <p v-if="otherAssets.length" class="gh-download__hint">
        Most Intel and AMD PCs use the 64-bit build. ARM64 is only for Snapdragon
        Windows devices.
      </p>
    </section>

    <section v-if="release.body" class="gh-notes" :class="{ 'is-long': isLong, 'is-expanded': isExpanded }">
      <div class="gh-notes__head">
        <span class="gh-notes__label">Release notes</span>
        <button
          v-if="isLong"
          class="gh-notes__toggle"
          @click="isExpanded = !isExpanded"
          :aria-expanded="isExpanded"
        >
          {{ isExpanded ? "Show less" : "Show more" }}
          <Icon :name="isExpanded ? 'chevron-up' : 'chevron-down'" :size="12" />
        </button>
      </div>

      <div class="gh-notes__clip">
        <div class="gh-notes__body vp-doc" v-html="renderedBody" />
      </div>
    </section>
  </div>

  <div v-else-if="loading || (!release && !error)" class="gh-release gh-release--skeleton">
    <div class="gh-skel">
      <div class="gh-skel__eyebrow" />
      <div class="gh-skel__title" />
      <div class="gh-skel__meta" />
      <div class="gh-skel__download" />
    </div>
  </div>

  <div v-else-if="error" class="gh-error">{{ error }}</div>

  <Teleport to="body">
    <Transition name="dialog">
      <div v-if="showDialog" class="gh-dialog-backdrop" @click.self="closeDialog">
        <div class="gh-dialog" role="dialog" aria-modal="true" aria-labelledby="gh-dialog-title">
          <button ref="dialogCloseBtn" class="gh-dialog__close" @click="closeDialog" aria-label="Close dialog">
            <Icon name="xmark" :size="16" />
          </button>

          <div class="gh-dialog__body">
            <div class="gh-dialog__icon">
              <Icon name="download" :size="26" />
            </div>
            <h3 id="gh-dialog-title" class="gh-dialog__title">Your download has started</h3>
            <p class="gh-dialog__desc">
              Nothing happening?
              <a v-if="selectedAsset" :href="selectedAsset.browser_download_url" class="gh-dialog__link">Download it directly</a>.
            </p>
          </div>

          <div class="gh-dialog__actions">
            <a href="/docs/guides/getting-started" class="gh-action" @click="closeDialog">
              <div class="gh-action__icon">
                <Icon name="book" :size="18" />
              </div>
              <div class="gh-action__text">
                <span class="gh-action__title">Documentation</span>
                <span class="gh-action__desc">Learn how to get started</span>
              </div>
              <Icon name="chevron-right" :size="14" class="gh-action__arrow" />
            </a>

            <a href="https://discord.gg/tDUBDCYw9Q" target="_blank" rel="noopener" class="gh-action">
              <div class="gh-action__icon gh-action__icon--discord">
                <Icon name="discord" :size="18" />
              </div>
              <div class="gh-action__text">
                <span class="gh-action__title">Discord</span>
                <span class="gh-action__desc">Join the community</span>
              </div>
              <Icon name="chevron-right" :size="14" class="gh-action__arrow" />
            </a>
          </div>

          <a href="/docs/faq/troubleshooting" class="gh-dialog__help" @click="closeDialog">
            Having issues?
            <Icon name="chevron-right" :size="10" />
          </a>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* ── Release ── */
.gh-release {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin: 1.75rem 0 2.5rem;
}

.gh-release__eyebrow {
  display: block;
  margin-bottom: 0.4rem;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
}

.gh-release__title-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.gh-release__title {
  margin: 0;
  font-size: 1.65rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: var(--vp-c-text-1);
}

.gh-release__badge {
  padding: 0.12rem 0.5rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--vp-c-warning-1) 14%, transparent);
  color: var(--vp-c-warning-1);
  font-size: 0.7rem;
  font-weight: 600;
}

.gh-release__name {
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  max-width: 60ch;
}

.gh-release__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 0.75rem;
}

.gh-meta-item,
.gh-meta-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
  text-decoration: none;
}

.gh-meta-link {
  font-weight: 500;
  transition: color 0.15s;
}

.gh-meta-link:hover {
  color: var(--vp-c-brand-1);
}

.gh-meta-sep {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--vp-c-text-3);
  opacity: 0.6;
}

.gh-download {
  padding-top: 1.25rem;
  border-top: 1px solid var(--vp-c-divider);
}

.gh-download__main {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.gh-download__text {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  flex: 1;
  min-width: 0;
}

.gh-download__platform {
  font-size: 1.02rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}

.gh-download__sub {
  font-size: 0.8rem;
  line-height: 1.45;
  color: var(--vp-c-text-3);
}

.gh-download__button {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.7rem 1.15rem;
  border: 0;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.gh-download__button:hover {
  background: var(--vp-c-brand-2);
  transform: translateY(-1px);
}

.gh-download__button:active {
  transform: translateY(0);
}

.gh-download__button:focus-visible,
.gh-download__other:focus-visible,
.gh-notes__toggle:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
  border-radius: 6px;
}

.gh-download__others {
  display: flex;
  flex-direction: column;
  margin-top: 0.5rem;
}

.gh-download__other {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 44px;
  padding: 0.4rem 0;
  border: 0;
  background: none;
  font: inherit;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
  cursor: pointer;
  text-align: left;
  transition: color 0.15s;
}

.gh-download__other:hover {
  color: var(--vp-c-text-1);
}

.gh-download__other-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gh-download__other-size {
  margin-left: 0.5rem;
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.gh-download__other-action {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  flex-shrink: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.gh-download__other:hover .gh-download__other-action {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.gh-download__hint {
  margin: 0.55rem 0 0;
  font-size: 0.78rem;
  line-height: 1.55;
  color: var(--vp-c-text-3);
}

/* ── Release notes ── */
.gh-notes {
  padding-top: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
}

.gh-notes__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.gh-notes__label {
  font-size: 0.82rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.gh-notes__toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0;
  border: 0;
  background: none;
  color: var(--vp-c-text-3);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.15s;
}

.gh-notes__toggle:hover {
  color: var(--vp-c-brand-1);
}

.gh-notes__clip {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.gh-notes.is-long:not(.is-expanded) .gh-notes__clip {
  grid-template-rows: minmax(0, 240px);
}

.gh-notes__body {
  position: relative;
  min-height: 0;
  overflow: hidden;
}

.gh-notes.is-long:not(.is-expanded) .gh-notes__body {
  -webkit-mask-image: linear-gradient(#000 60%, transparent);
  mask-image: linear-gradient(#000 60%, transparent);
}

.gh-notes__body :deep(> :first-child) {
  margin-top: 0 !important;
}

.gh-notes__body :deep(p:first-child),
.gh-notes__body :deep(h1:first-child),
.gh-notes__body :deep(h2:first-child),
.gh-notes__body :deep(h3:first-child),
.gh-notes__body :deep(ul:first-child),
.gh-notes__body :deep(ol:first-child) {
  margin-top: 0 !important;
}

.gh-notes__body :deep(> :last-child),
.gh-notes__body :deep(p:last-child) {
  margin-bottom: 0 !important;
}

.gh-notes__body :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  margin: 1rem 0;
  background: var(--vp-c-bg-mute);
}

.gh-notes__body :deep(h1),
.gh-notes__body :deep(h2),
.gh-notes__body :deep(h3) {
  margin-top: 1.4rem;
  margin-bottom: 0.6rem;
  border: none;
  font-size: 0.95rem;
}

.gh-notes__body :deep(ul) {
  padding-left: 1.25rem;
}

.gh-notes__body :deep(.mention) {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: none;
  background: color-mix(in srgb, var(--vp-c-brand-1) 8%, transparent);
  padding: 0.1rem 0.3rem;
  border-radius: 6px;
}

/* ── Skeleton ── */
.gh-release--skeleton {
  animation: gh-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.gh-skel {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.gh-skel__eyebrow,
.gh-skel__title,
.gh-skel__meta,
.gh-skel__download {
  border-radius: 8px;
  background: linear-gradient(90deg, var(--vp-c-bg-mute) 25%, var(--vp-c-bg-soft) 50%, var(--vp-c-bg-mute) 75%);
  background-size: 200% 100%;
  animation: skel-shimmer 1.5s ease-in-out infinite;
}

.gh-skel__eyebrow {
  width: 90px;
  height: 12px;
}

.gh-skel__title {
  width: 30%;
  height: 28px;
}

.gh-skel__meta {
  width: 45%;
  height: 14px;
}

.gh-skel__download {
  width: 100%;
  height: 72px;
  border-radius: 8px;
  margin-top: 0.5rem;
}

@keyframes gh-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

@keyframes skel-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.gh-error {
  padding: 1rem;
  text-align: center;
  color: var(--vp-c-danger-1);
  font-size: 0.9rem;
}

/* ── Dialog ── */
.gh-dialog-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: var(--vp-backdrop-bg-color, rgba(0, 0, 0, 0.45));
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.gh-dialog {
  position: relative;
  width: 100%;
  max-width: 400px;
  padding: 2rem;
  border-radius: 16px;
  background: var(--vp-c-bg);
  box-shadow: var(--vp-shadow-4);
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  transform: translateZ(0);
}

.gh-dialog__close {
  position: absolute;
  top: 0.85rem;
  right: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-3);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.gh-dialog__close:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.gh-dialog__body {
  text-align: center;
}

.gh-dialog__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 10%, transparent);
  color: var(--vp-c-brand-1);
  margin-bottom: 0.9rem;
}

.gh-dialog__title {
  margin: 0 0 0.45rem;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.gh-dialog__desc {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.gh-dialog__link {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.gh-dialog__actions {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-top: 1.5rem;
}

.gh-action {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.7rem 0.8rem;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  text-decoration: none;
  color: inherit;
  transition: background-color 0.15s;
}

.gh-action:hover {
  background: color-mix(in srgb, var(--vp-c-brand-1) 7%, var(--vp-c-bg-soft));
}

.gh-action__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 10%, transparent);
  color: var(--vp-c-brand-1);
  flex-shrink: 0;
}

.gh-action__icon--discord {
  background: color-mix(in srgb, #5865f2 10%, transparent);
  color: #5865f2;
}

.gh-action__text {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  flex: 1;
  min-width: 0;
}

.gh-action__title {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.gh-action__desc {
  font-size: 0.75rem;
  color: var(--vp-c-text-3);
}

.gh-action__arrow {
  color: var(--vp-c-text-3);
  flex-shrink: 0;
  transition: transform 0.15s, color 0.15s;
}

.gh-action:hover .gh-action__arrow {
  color: var(--vp-c-brand-1);
  transform: translateX(2px);
}

.gh-dialog__help {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  margin-top: 1rem;
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
  text-decoration: none;
  transition: color 0.15s;
}

.gh-dialog__help:hover {
  color: var(--vp-c-brand-1);
}

/* ── Dialog transitions ── */
.dialog-enter-active { transition: opacity 0.2s ease; }
.dialog-leave-active { transition: opacity 0.15s ease; }
.dialog-enter-from,
.dialog-leave-to { opacity: 0; }

.dialog-enter-active .gh-dialog {
  animation: dialog-in 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.dialog-leave-active .gh-dialog {
  animation: dialog-out 0.15s ease forwards;
}

@keyframes dialog-in {
  from { opacity: 0; transform: scale(0.96) translateY(8px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

@keyframes dialog-out {
  from { opacity: 1; transform: scale(1) translateY(0); }
  to { opacity: 0; transform: scale(0.96) translateY(8px); }
}

@media (max-width: 640px) {
  .gh-release {
    gap: 1.25rem;
  }

  .gh-release__title {
    font-size: 1.4rem;
  }

  .gh-download__main {
    flex-wrap: wrap;
    gap: 0.8rem;
  }

  .gh-download__button {
    width: 100%;
    justify-content: center;
    padding: 0.75rem 1rem;
  }

  .gh-release__meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.3rem;
  }

  .gh-meta-sep {
    display: none;
  }
}
</style>
