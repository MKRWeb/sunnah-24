// ============================================================================
// SUNNAH 24 — SNAP-TUBE-GRADE APK DOWNLOAD & SELF-UPDATE MANAGER (v3.1)
// Deterministic Version Guard + SHA-256 Artifact Integrity + Atomic State FSM
// Resilient Bridge-Ready Polling + Foreground Resume + Notification Intent Sync
// ============================================================================

(function (global) {
  "use strict";

  const S24OtaState = Object.freeze({
    IDLE: "IDLE",
    CHECKING: "CHECKING",
    UPDATE_AVAILABLE: "UPDATE_AVAILABLE",
    DOWNLOADING: "DOWNLOADING",
    VERIFYING: "VERIFYING",
    READY_TO_INSTALL: "READY_TO_INSTALL",
    PERMISSION_REQUIRED: "PERMISSION_REQUIRED",
    UP_TO_DATE: "UP_TO_DATE",
    ERROR: "ERROR"
  });

  function resolveRepoCoordinates() {
    try {
      const host = (global.location && global.location.hostname) || "";
      const pathParts = ((global.location && global.location.pathname) || "").split("/").filter(Boolean);
      if (host.endsWith(".github.io")) {
        const owner = host.replace(/\.github\.io$/i, "");
        const repo = pathParts.length > 0 ? pathParts[0] : "sunnah-24";
        if (owner) return { owner, repo };
      }
    } catch (_) {}
    return { owner: "MKRWeb", repo: "sunnah-24" };
  }
  const REPO_COORDS = resolveRepoCoordinates();
  const DEFAULT_REPO_OWNER = REPO_COORDS.owner;
  const DEFAULT_REPO_NAME = REPO_COORDS.repo;
  const DEFAULT_RELEASE_API = `https://api.github.com/repos/${DEFAULT_REPO_OWNER}/${DEFAULT_REPO_NAME}/releases/latest`;
  const DEFAULT_RELEASES_LIST_API = `https://api.github.com/repos/${DEFAULT_REPO_OWNER}/${DEFAULT_REPO_NAME}/releases?per_page=5`;
  const DEFAULT_RELEASES_PAGE = `https://github.com/${DEFAULT_REPO_OWNER}/${DEFAULT_REPO_NAME}/releases/latest`;

  let currentState = S24OtaState.IDLE;
  let lastProgressPct = -1;
  let lastUiDispatchTs = 0;
  let pendingUpdateInfo = null;
  let installRetryTimer = null;
  let lastCheckTimestamp = 0;

  function getLocale() {
    try {
      if (global.appState && typeof global.appState.locale === "string") {
        return global.appState.locale;
      }
    } catch (_) {}
    const htmlLang = (document.documentElement.lang || "bn").toLowerCase();
    if (htmlLang.startsWith("ar")) return "ar";
    if (htmlLang.startsWith("en")) return "en";
    return "bn";
  }

  function fmtNum(n) {
    const loc = getLocale();
    if (typeof global.localizeDigits === "function") {
      return global.localizeDigits(n, loc);
    }
    return String(n);
  }

  function parseVersionTokens(verStr) {
    if (!verStr || typeof verStr !== "string") return [0];
    const cleaned = verStr
      .trim()
      .replace(/^v/i, "")
      .split(/[-+]/)[0];
    const parts = cleaned.split(".").map((seg) => {
      const num = parseInt(seg.replace(/\D/g, ""), 10);
      return Number.isFinite(num) ? num : 0;
    });
    return parts.length > 0 ? parts : [0];
  }

  function compareVersions(remoteVer, localVer) {
    const a = parseVersionTokens(remoteVer);
    const b = parseVersionTokens(localVer);
    const len = Math.max(a.length, b.length);
    for (let i = 0; i < len; i++) {
      const av = i < a.length ? a[i] : 0;
      const bv = i < b.length ? b[i] : 0;
      if (av !== bv) {
        return av > bv ? 1 : -1;
      }
    }
    return 0;
  }

  function isValidHttpsUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return false;
    try {
      const parsed = new URL(rawUrl.trim());
      return parsed.protocol === "https:" && Boolean(parsed.hostname);
    } catch (_) {
      return false;
    }
  }

  function getNativeBridge() {
    const bridge = global.AndroidDownloader;
    if (!bridge || typeof bridge !== "object") return null;
    return bridge;
  }

  function isNativeAndroidContext() {
    if (getNativeBridge() !== null) return true;
    try {
      if (
        global.Capacitor &&
        typeof global.Capacitor.isNativePlatform === "function" &&
        global.Capacitor.isNativePlatform()
      ) {
        return true;
      }
    } catch (_) {}
    const proto = (global.location && global.location.protocol) || "";
    return proto === "capacitor:" || proto === "file:";
  }

  function getInstalledVersion() {
    const bridge = getNativeBridge();
    if (bridge && typeof bridge.getInstalledVersionName === "function") {
      try {
        const ver = bridge.getInstalledVersionName();
        if (typeof ver === "string" && ver.trim().length > 0) {
          return ver.trim();
        }
      } catch (_) {}
    }
    return "4.6.0";
  }

  function canSelfInstallApk() {
    const bridge = getNativeBridge();
    if (!bridge) return false;
    if (typeof bridge.isSelfUpdateSupported === "function") {
      try {
        if (!bridge.isSelfUpdateSupported()) return false;
      } catch (_) {
        return false;
      }
    }
    return (
      typeof bridge.downloadAndAutoInstallVersionApk === "function" ||
      typeof bridge.downloadAndInstallApk === "function"
    );
  }

  function hasUnknownSourcePermission() {
    const bridge = getNativeBridge();
    if (!bridge || typeof bridge.canRequestPackageInstalls !== "function") {
      return true;
    }
    try {
      return Boolean(bridge.canRequestPackageInstalls());
    } catch (_) {
      return true;
    }
  }

  function extractExpectedSha256(releaseObj, apkAsset) {
    if (apkAsset && typeof apkAsset.digest === "string") {
      const m = apkAsset.digest.match(/sha256:([a-fA-F0-9]{64})/);
      if (m) return m[1].toLowerCase();
    }
    if (releaseObj && typeof releaseObj.body === "string") {
      const m = releaseObj.body.match(/sha256[:\s=]+([a-fA-F0-9]{64})/i);
      if (m) return m[1].toLowerCase();
    }
    return "";
  }

  function getLocalizedStrings(versionTag, isCached) {
    const loc = getLocale();
    const safeVer = String(versionTag || "latest");

    if (loc === "ar") {
      return {
        title: `✨ تحديث جديد متاح (${safeVer}) • سنة ٢٤`,
        subReady: isCached
          ? "ملف التحديث جاهز على الجهاز. اضغط للتثبيت الآن."
          : "تنزيل مباشر وتثبيت تلقائي داخل التطبيق.",
        subPerm: "فعّل «السماح من هذا المصدر» ثم عد لتشغيل المثبّت تلقائياً.",
        ctaInstall: "📦 تثبيت الآن",
        ctaDownload: "🚀 تحديث وتثبيت",
        ctaAllow: "⚙️ السماح والتثبيت",
        ctaDismiss: "لاحقاً",
        checkBtn: "🔄 التحقق من وجود تحديثات للتطبيق",
        checking: "⏳ جارٍ التحقق من وجود تحديثات...",
        upToDate: `✅ أنت تستخدم أحدث إصدار (${safeVer}).`
      };
    }

    if (loc === "en") {
      return {
        title: `✨ New Update Available (${safeVer}) • Sunnah 24`,
        subReady: isCached
          ? "Verified APK is cached on device. Tap to install now."
          : "Direct in-app APK download + automatic package installer.",
        subPerm: "Enable 'Allow from this source' in Settings; installer resumes automatically.",
        ctaInstall: "📦 Install Now",
        ctaDownload: "🚀 Update Now",
        ctaAllow: "⚙️ Allow & Install",
        ctaDismiss: "Later",
        checkBtn: "🔄 Check for App Update",
        checking: "⏳ Checking for latest APK update...",
        upToDate: `✅ You are on the latest version (${safeVer}).`
      };
    }

    return {
      title: `✨ নতুন আপডেট প্রস্তুত (${safeVer}) • সুন্নাহ ২৪`,
      subReady: isCached
        ? "যাচাইকৃত APK ফাইলটি ফোনে প্রস্তুত আছে। এখনই ইনস্টল করুন।"
        : "সরাসরি APK ডাউনলোড ও স্বয়ংক্রিয় ইনস্টলার চালু হবে।",
      subPerm: "সেটিংস থেকে 'Allow from this source' চালু করে ব্যাক করুন—ইনস্টল শুরু হবে।",
      ctaInstall: "📦 এখনই ইনস্টল করুন",
      ctaDownload: "🚀 আপডেট করুন",
      ctaAllow: "⚙️ অনুমতি ও ইনস্টল",
      ctaDismiss: "পরে",
      checkBtn: "🔄 নতুন আপডেট যাচাই করুন",
      checking: "⏳ নতুন সংস্করণ যাচাই করা হচ্ছে...",
      upToDate: `✅ আপনি সর্বশেষ সংস্করণ (${safeVer}) ব্যবহার করছেন।`
    };
  }

  function ensureOtaBannerNode() {
    let banner = document.getElementById("s24-update-banner");
    if (banner) return banner;

    banner = document.createElement("div");
    banner.id = "s24-update-banner";
    banner.className = "update-banner-card";
    banner.style.display = "none";
    banner.style.zIndex = "9999";

    banner.innerHTML = `
      <div class="update-banner-content">
        <span>🚀</span>
        <div style="flex:1;min-width:0;">
          <strong id="s24-update-title"></strong>
          <small id="s24-update-status"></small>
          <div id="s24-update-progress-wrap" class="progress-track" style="display:none;height:7px;margin:7px 0 2px;">
            <div id="s24-update-progress-bar" class="progress-fill" style="width:0%;"></div>
          </div>
        </div>
      </div>
      <div class="update-banner-actions">
        <button type="button" id="trigger-native-update-btn" class="btn-update-action" style="background:var(--accent-gold,#b45309);color:#ffffff;font-weight:700;"></button>
        <button type="button" id="s24-update-dismiss-btn" class="btn-update-dismiss"></button>
      </div>
    `;

    document.body.appendChild(banner);

    const dismissBtn = document.getElementById("s24-update-dismiss-btn");
    if (dismissBtn) {
      dismissBtn.addEventListener("click", () => {
        banner.style.display = "none";
      });
    }

    const actionBtn = document.getElementById("trigger-native-update-btn");
    if (actionBtn) {
      actionBtn.addEventListener("click", () => {
        handleActionButtonClick();
      });
    }

    return banner;
  }

  function renderOtaBanner(info, isCached = false) {
    if (!info) return;
    const banner = ensureOtaBannerNode();
    const strings = getLocalizedStrings(info.versionTag, isCached);
    const titleEl = document.getElementById("s24-update-title");
    const statusEl = document.getElementById("s24-update-status");
    const btnEl = document.getElementById("trigger-native-update-btn");
    const dismissEl = document.getElementById("s24-update-dismiss-btn");

    if (titleEl) titleEl.textContent = strings.title;
    if (dismissEl) dismissEl.textContent = strings.ctaDismiss;

    const hasPerm = hasUnknownSourcePermission();
    if (btnEl) {
      btnEl.disabled = false;
      if (isCached && hasPerm) {
        btnEl.textContent = strings.ctaInstall;
        btnEl.style.background = "var(--accent-emerald,#10b981)";
        btnEl.style.color = "#ffffff";
      } else if (isCached && !hasPerm) {
        btnEl.textContent = strings.ctaAllow;
        btnEl.style.background = "var(--accent-gold,#b45309)";
        btnEl.style.color = "#ffffff";
      } else {
        btnEl.textContent = strings.ctaDownload;
        btnEl.style.background = "var(--accent-gold,#b45309)";
        btnEl.style.color = "#ffffff";
      }
    }

    if (statusEl) {
      statusEl.textContent = !hasPerm ? strings.subPerm : strings.subReady;
    }

    banner.style.display = "flex";
    banner.style.flexDirection = "column";
    banner.classList.remove("hidden");

    const bridge = getNativeBridge();
    if (bridge && typeof bridge.showUpdateNotification === "function") {
      try {
        bridge.showUpdateNotification(
          String(info.versionTag || ""),
          String(strings.title || ""),
          String(!hasPerm ? strings.subPerm : strings.subReady)
        );
      } catch (_) {}
    }
  }

  function triggerNativeInstallation(info) {
    const bridge = getNativeBridge();
    if (!bridge || !info || !isValidHttpsUrl(info.apkUrl)) return false;

    if (!hasUnknownSourcePermission()) {
      currentState = S24OtaState.PERMISSION_REQUIRED;
      if (typeof bridge.openUnknownSourceSettings === "function") {
        try {
          bridge.openUnknownSourceSettings();
        } catch (_) {}
      }
      if (installRetryTimer) clearTimeout(installRetryTimer);
      installRetryTimer = setTimeout(() => {
        if (hasUnknownSourcePermission() && pendingUpdateInfo) {
          invokeBridgeDownload(pendingUpdateInfo);
        }
      }, 1500);
      return true;
    }

    return invokeBridgeDownload(info);
  }

  function invokeBridgeDownload(info) {
    const bridge = getNativeBridge();
    if (!bridge || !info || !isValidHttpsUrl(info.apkUrl)) return false;

    currentState = S24OtaState.DOWNLOADING;
    lastProgressPct = 0;

    const btnEl = document.getElementById("trigger-native-update-btn");
    const progWrap = document.getElementById("s24-update-progress-wrap");
    const progBar = document.getElementById("s24-update-progress-bar");

    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = `⬇️ ${fmtNum(0)}%`;
    }
    if (progWrap) progWrap.style.display = "block";
    if (progBar) progBar.style.width = "0%";

    try {
      if (typeof bridge.downloadAndAutoInstallVersionApk === "function") {
        if (bridge.downloadAndAutoInstallVersionApk.length >= 3) {
          bridge.downloadAndAutoInstallVersionApk(
            info.apkUrl,
            info.versionTag,
            info.sha256 || ""
          );
        } else {
          bridge.downloadAndAutoInstallVersionApk(info.apkUrl, info.versionTag);
        }
        return true;
      }
      if (typeof bridge.downloadAndInstallApk === "function") {
        bridge.downloadAndInstallApk(info.apkUrl);
        return true;
      }
    } catch (err) {
      currentState = S24OtaState.ERROR;
      if (btnEl) btnEl.disabled = false;
      const statusEl = document.getElementById("s24-update-status");
      if (statusEl) statusEl.textContent = `⚠️ ${err && err.message ? err.message : "Download failed"}`;
    }
    return false;
  }

  function handleActionButtonClick() {
    const info = pendingUpdateInfo;
    if (!info || !isValidHttpsUrl(info.apkUrl)) {
      if (!isNativeAndroidContext()) {
        global.open(DEFAULT_RELEASES_PAGE, "_blank", "noopener,noreferrer");
      } else {
        checkForLatestApkUpdate({ manual: true, force: true });
      }
      return;
    }

    if (!isNativeAndroidContext()) {
      const a = document.createElement("a");
      a.href = info.apkUrl;
      a.setAttribute("download", info.fileName || "");
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 1000);
      return;
    }

    const bridge = getNativeBridge();
    if (bridge && typeof bridge.isVersionApkCached === "function") {
      try {
        if (bridge.isVersionApkCached(info.versionTag) && hasUnknownSourcePermission()) {
          currentState = S24OtaState.READY_TO_INSTALL;
          if (typeof bridge.installCachedVersionApk === "function") {
            bridge.installCachedVersionApk(info.versionTag);
            return;
          }
          if (typeof bridge.installLocalApk === "function") {
            bridge.installLocalApk();
            return;
          }
        }
      } catch (_) {}
    }

    triggerNativeInstallation(info);
  }

  async function fetchLatestReleasePayload() {
    const endpoints = [DEFAULT_RELEASE_API, DEFAULT_RELEASES_LIST_API];
    for (const endpoint of endpoints) {
      try {
        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timeoutId = controller ? setTimeout(() => controller.abort(), 12000) : null;
        const resp = await fetch(endpoint, {
          cache: "no-store",
          signal: controller ? controller.signal : undefined,
          headers: { Accept: "application/vnd.github+json" }
        });
        if (timeoutId) clearTimeout(timeoutId);
        if (!resp || !resp.ok) continue;
        const json = await resp.json();
        if (Array.isArray(json)) {
          const validRel = json.find((r) => r && !r.draft && Array.isArray(r.assets) && r.assets.length > 0);
          if (validRel) return validRel;
        } else if (json && typeof json === "object" && json.tag_name) {
          return json;
        }
      } catch (_) {}
    }
    return null;
  }

  async function checkForLatestApkUpdate(options = {}) {
    const manual = Boolean(options && options.manual);
    const force = Boolean(options && options.force);
    const nativeMode = canSelfInstallApk();

    if (!manual && !nativeMode) {
      if (!isNativeAndroidContext()) {
        updateWebsiteInstallButtonHref();
      }
      return null;
    }

    if (currentState === S24OtaState.CHECKING || currentState === S24OtaState.DOWNLOADING) {
      return pendingUpdateInfo;
    }

    const nowTs = Date.now();
    if (!manual && !force && nowTs - lastCheckTimestamp < 25000 && pendingUpdateInfo) {
      renderOtaBanner(pendingUpdateInfo, false);
      return pendingUpdateInfo;
    }

    currentState = S24OtaState.CHECKING;
    lastCheckTimestamp = nowTs;
    const installedVer = getInstalledVersion();

    if (manual && typeof global.showTimeLockToast === "function") {
      global.showTimeLockToast(getLocalizedStrings(installedVer, false).checking);
    }

    try {
      const releaseData = await fetchLatestReleasePayload();
      if (!releaseData) {
        currentState = S24OtaState.IDLE;
        return null;
      }

      const latestTag = typeof releaseData.tag_name === "string"
        ? releaseData.tag_name.trim()
        : "";

      if (!latestTag) {
        currentState = S24OtaState.IDLE;
        return null;
      }

      const assets = Array.isArray(releaseData.assets) ? releaseData.assets : [];
      const apkAsset = assets.find(
        (a) =>
          a &&
          typeof a.name === "string" &&
          a.name.toLowerCase().endsWith(".apk") &&
          isValidHttpsUrl(a.browser_download_url)
      );

      if (!apkAsset) {
        currentState = S24OtaState.IDLE;
        return null;
      }

      const info = {
        versionTag: latestTag,
        installedVersion: installedVer,
        apkUrl: apkAsset.browser_download_url,
        fileName: apkAsset.name,
        sizeBytes: Number(apkAsset.size) || 0,
        sha256: extractExpectedSha256(releaseData, apkAsset)
      };

      const cmp = compareVersions(latestTag, installedVer);
      if (cmp <= 0) {
        currentState = S24OtaState.UP_TO_DATE;
        if (manual && typeof global.showTimeLockToast === "function") {
          global.showTimeLockToast(getLocalizedStrings(installedVer, false).upToDate);
        }
        return null;
      }

      pendingUpdateInfo = info;
      currentState = S24OtaState.UPDATE_AVAILABLE;

      let cached = false;
      const bridge = getNativeBridge();
      if (bridge && typeof bridge.isVersionApkCached === "function") {
        try {
          cached = Boolean(bridge.isVersionApkCached(latestTag));
        } catch (_) {}
      }

      renderOtaBanner(info, cached);
      return info;
    } catch (_) {
      currentState = S24OtaState.ERROR;
      return null;
    }
  }

  async function updateWebsiteInstallButtonHref() {
    const webApkBtn = document.getElementById("web-apk-download-btn");
    if (!webApkBtn) return;
    try {
      const releaseData = await fetchLatestReleasePayload();
      if (!releaseData) return;
      const assets = Array.isArray(releaseData.assets) ? releaseData.assets : [];
      const apkAsset = assets.find(
        (a) =>
          a &&
          typeof a.name === "string" &&
          a.name.toLowerCase().endsWith(".apk") &&
          isValidHttpsUrl(a.browser_download_url)
      );
      if (apkAsset) {
        webApkBtn.href = apkAsset.browser_download_url;
        webApkBtn.setAttribute("download", apkAsset.name);
        webApkBtn.setAttribute("title", `Download ${apkAsset.name}`);
      }
    } catch (_) {}
  }

  global.onSunnahApkDownloadProgress = function (percent, statusText) {
    const pctNum = Number(percent);
    const nowTs = Date.now();

    if (Number.isFinite(pctNum) && pctNum >= 0 && pctNum < 100) {
      if (pctNum === lastProgressPct && nowTs - lastUiDispatchTs < 250) {
        return;
      }
      lastProgressPct = pctNum;
      lastUiDispatchTs = nowTs;
    }

    const banner = ensureOtaBannerNode();
    banner.style.display = "flex";
    banner.style.flexDirection = "column";
    banner.classList.remove("hidden");

    const progWrap = document.getElementById("s24-update-progress-wrap");
    const progBar = document.getElementById("s24-update-progress-bar");
    const btnEl = document.getElementById("trigger-native-update-btn");
    const statusEl = document.getElementById("s24-update-status");

    if (Number.isFinite(pctNum) && pctNum >= 0) {
      const clamped = Math.max(0, Math.min(100, Math.round(pctNum)));
      if (progWrap) progWrap.style.display = "block";
      if (progBar) progBar.style.width = `${clamped}%`;
      if (btnEl && clamped < 100) {
        btnEl.disabled = true;
        btnEl.textContent = `⬇️ ${fmtNum(clamped)}%`;
      }
    }

    if (typeof statusText === "string" && statusText.length > 0 && statusEl) {
      statusEl.textContent = statusText;
    }

    if (pctNum >= 100) {
      currentState = S24OtaState.READY_TO_INSTALL;
      const info = pendingUpdateInfo || { versionTag: "latest", apkUrl: DEFAULT_RELEASES_PAGE, sha256: "" };
      const strings = getLocalizedStrings(info.versionTag, true);
      const hasPerm = hasUnknownSourcePermission();
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.style.background = hasPerm ? "var(--accent-emerald,#10b981)" : "var(--accent-gold,#b45309)";
        btnEl.style.color = "#ffffff";
        btnEl.textContent = hasPerm ? strings.ctaInstall : strings.ctaAllow;
      }
    } else if (pctNum < 0) {
      currentState = S24OtaState.ERROR;
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = getLocalizedStrings(
          (pendingUpdateInfo && pendingUpdateInfo.versionTag) || "latest",
          false
        ).ctaDownload;
      }
    }
  };

  function injectManualUpdateCheckButton() {
    if (!canSelfInstallApk()) return;
    const settingsCard = document.querySelector("#s24-settings-modal .s24-settings-drawer-card");
    if (!settingsCard || document.getElementById("s24-manual-ota-check-btn")) return;

    const installedVer = getInstalledVersion();
    const strings = getLocalizedStrings(installedVer, false);

    const group = document.createElement("div");
    group.className = "s24-settings-group";
    group.innerHTML = `
      <span class="s24-settings-label">📲 APK Version: <strong>v${installedVer.replace(/^v/i, "")}</strong></span>
      <button type="button" id="s24-manual-ota-check-btn" class="btn-secondary" style="margin-top:4px;">${strings.checkBtn}</button>
    `;

    const doneBtn = document.getElementById("s24-settings-done-btn");
    if (doneBtn) {
      settingsCard.insertBefore(group, doneBtn);
    } else {
      settingsCard.appendChild(group);
    }

    const checkBtn = document.getElementById("s24-manual-ota-check-btn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        const settingsModal = document.getElementById("s24-settings-modal");
        if (settingsModal) settingsModal.classList.add("hidden");
        checkForLatestApkUpdate({ manual: true, force: true });
      });
    }
  }

  function scheduleUpdateCheck(delayMs = 900, force = false) {
    if (!canSelfInstallApk()) return;
    setTimeout(() => {
      if (
        force ||
        currentState === S24OtaState.IDLE ||
        currentState === S24OtaState.ERROR ||
        currentState === S24OtaState.UP_TO_DATE
      ) {
        checkForLatestApkUpdate({ manual: false, force });
      } else if (pendingUpdateInfo) {
        renderOtaBanner(pendingUpdateInfo, false);
      }
    }, delayMs);
  }

  global.Sunnah24ApkUpdater = Object.freeze({
    states: S24OtaState,
    getState: () => currentState,
    compareVersions,
    getInstalledVersion,
    canSelfInstallApk,
    checkForUpdate: checkForLatestApkUpdate,
    startInstall: handleActionButtonClick
  });

  // Resilient Bridge Initialization Watcher:
  // Polls briefly if AndroidDownloader bridge attaches after initial script evaluation
  let bridgeBootAttempts = 0;
  function bootstrapOtaWhenBridgeReady() {
    const webApkBtn = document.getElementById("web-apk-download-btn");
    if (webApkBtn && !isNativeAndroidContext()) {
      webApkBtn.classList.remove("hidden");
      updateWebsiteInstallButtonHref();
    } else if (webApkBtn && isNativeAndroidContext()) {
      webApkBtn.classList.add("hidden");
    }

    if (canSelfInstallApk()) {
      injectManualUpdateCheckButton();
      scheduleUpdateCheck(400, true);
      return;
    }

    if (bridgeBootAttempts < 12) {
      bridgeBootAttempts += 1;
      setTimeout(bootstrapOtaWhenBridgeReady, 300);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrapOtaWhenBridgeReady);
  } else {
    bootstrapOtaWhenBridgeReady();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      injectManualUpdateCheckButton();
      scheduleUpdateCheck(500, true);
    }
  });

  window.addEventListener("online", () => {
    scheduleUpdateCheck(600, true);
  });
})(window);

