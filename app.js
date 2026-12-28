(() => {
  "use strict";

  const SERVER_LIST_URL =

"https://raw.githubusercontent.com/librespeed/speedtest/master/server-list.json";
  const HISTORY_KEY = "speedcheck-bd-history-v1";
  const LANGUAGE_KEY = "speedcheck-bd-language";
  const SERVER_PREFERENCE_KEY = "speedcheck-bd-server";
  const TEST_MODE_KEY = "speedcheck-bd-test-mode";
  const HISTORY_LIMIT = 25;
  const TEST_MODES = {
    quick: { duration: 4000, probes: 5 },
    accurate: { duration: 10000, probes: 7 }
  };
  const MAX_PING_MS = 2600;
  const MAX_CANDIDATES = 6;

  const messages = {
    bn: {
      eyebrow: "বাংলাদেশের জন্য নির্ভরযোগ্য স্পিড টেস্ট",
      title: "আপনার ইন্টারনেটের আসল গতি জানুন",
      subtitle: "আপনার সংযোগের ডাউনলোড, আপলোড ও লেটেন্সি নির্ভুলভাবে মাপুন।",
      yourConnection: "আপনার সংযোগ",
      serverSearching: "নিকটতম সার্ভার খোঁজা হচ্ছে",
      serverChoice: "টেস্ট সার্ভার",
      autoServer: "অটো · কম পিং",
      testModeLabel: "টেস্টের ধরন",
      quickMode: "কুইক · ৪ সেকেন্ড",
      accurateMode: "অ্যাকিউরেট · ১০ সেকেন্ড",
      secure: "নিরাপদ সংযোগ",
      gaugeTitle: "ইন্টারনেট স্পিডোমিটার",
      gaugeDesc: "পরীক্ষার সময় প্রকৃত নেটওয়ার্ক গতির তাৎক্ষণিক রিডিং",
      ready: "পরীক্ষার জন্য প্রস্তুত",
      startTest: "স্পিড টেস্ট শুরু করুন",
      cancelTest: "পরীক্ষা বাতিল",
      testAgain: "আবার পরীক্ষা করুন",
      offlineNotice: "অফলাইনে স্পিড টেস্ট করা যায় না। পরীক্ষা চালাতে ইন্টারনেট সংযোগ প্রয়োজন।",
      privacyNote: "কোনো অ্যাকাউন্ট নয় · কোনো ট্র্যাকিং নয় · ফলাফল শুধু এই ডিভাইসে",
      resultsOverline: "আপনার ফলাফল",
      resultsTitle: "সংযোগের সারাংশ",
      notTested: "এখনো পরীক্ষা হয়নি",
      completed: "পরীক্ষা সম্পন্ন",
      download: "ডাউনলোড",
      upload: "আপলোড",
      ping: "পিং",
      jitter: "জিটার",
      downFromInternet: "ইন্টারনেট থেকে ডেটা গ্রহণ",
      upToInternet: "ইন্টারনেটে ডেটা পাঠানো",
      responseTime: "সার্ভারের প্রতিক্রিয়ার সময়",
      connectionStability: "প্রতিক্রিয়ার ওঠানামা",
      copyResults: "ফলাফল কপি",
      shareResults: "ফলাফল শেয়ার",
      liveInfo: "সংযোগের তথ্য",
      networkTitle: "নেটওয়ার্ক",
      browserData: "ব্রাউজার ডেটা",
      connectionType: "সংযোগের ধরন",
      effectiveType: "কার্যকর নেটওয়ার্ক",
      estimatedDownlink: "আনুমানিক ডাউনলিংক",
      estimatedRtt: "আনুমানিক RTT",
      notAvailable: "পাওয়া যায়নি",
      networkFootnote: "এই তথ্য ব্রাউজার দিলে তবেই দেখানো হয়। Wi-Fi বা মোবাইল ডেটা অনুমান করা হয় না।",
      savedLocally: "শুধু আপনার ডিভাইসে",
      historyTitle: "পরীক্ষার ইতিহাস",
      viewHistory: "আগের পরীক্ষাগুলো দেখুন",
      hideHistory: "ইতিহাস লুকান",
      emptyHistoryTitle: "এখনো কোনো পরীক্ষা নেই",
      emptyHistoryCopy: "আপনার পরের পরীক্ষার ফলাফল এখানে দেখা যাবে।",
      clearHistory: "সব ইতিহাস মুছুন",
      clearHistoryConfirm: "সব পরীক্ষার ইতিহাস মুছে ফেলবেন? এই কাজটি আর ফিরিয়ে আনা যাবে না।",
      deleteEntry: "এই পরীক্ষাটি মুছুন",
      footerNote: "নির্ভুল ফলাফল, কোনো অনুমান নয়",
      noTracking: "কোনো ট্র্যাকিং নেই",
      online: "অনলাইন",
      offline: "অফলাইন",
      searching: "নিকটতম সার্ভার যাচাই করা হচ্ছে…",
      testingDownload: "ডাউনলোড গতি মাপা হচ্ছে",
      testingUpload: "আপলোড গতি মাপা হচ্ছে",
      testingPing: "পিং ও জিটার মাপা হচ্ছে",
      progressDiscovery: "কাছের টেস্ট সার্ভার খোঁজা হচ্ছে",
      progressDownload: "ডাউনলোড পরীক্ষা",
      progressUpload: "আপলোড পরীক্ষা",
      progressPing: "লেটেন্সি পরীক্ষা",
      readyAgain: "আবার পরীক্ষার জন্য প্রস্তুত",
      resultSaved: "ফলাফল এই ডিভাইসে সংরক্ষিত হয়েছে",
      copied: "ফলাফল ক্লিপবোর্ডে কপি হয়েছে",
      copyFailed: "কপি করা যায়নি। অনুগ্রহ করে ফলাফল নির্বাচন করে কপি করুন।",
      shareUnavailableCopied: "শেয়ার সুবিধা নেই — ফলাফল কপি করা হয়েছে",
      shareFailed: "শেয়ার করা যায়নি",
      historyCleared: "পরীক্ষার ইতিহাস মুছে ফেলা হয়েছে",
      entryDeleted: "পরীক্ষাটি মুছে ফেলা হয়েছে",
      offlineError: "আপনি অফলাইনে আছেন। প্রকৃত স্পিড টেস্টের জন্য ইন্টারনেট সংযোগ প্রয়োজন।",
      listError: "পাবলিক টেস্ট সার্ভারের তালিকা পাওয়া যায়নি। ইন্টারনেট সংযোগ যাচাই করে আবার চেষ্টা করুন।",
      serverError: "কোনো টেস্ট সার্ভার সাড়া দেয়নি। সার্ভার সাময়িকভাবে বন্ধ থাকতে পারে অথবা আপনার নেটওয়ার্ক এটি ব্লক করছে।",
      measurementError: "সার্ভার সংযোগ বিচ্ছিন্ন হয়েছে বা ব্রাউজার CORS অনুরোধ অনুমোদন করেনি। আবার চেষ্টা করুন।",
      timeoutError: "পরীক্ষাটি সময়সীমা অতিক্রম করেছে। সংযোগ যাচাই করে আবার চেষ্টা করুন।",
      genericError: "স্পিড টেস্ট সম্পন্ন করা যায়নি। পরে আবার চেষ্টা করুন।",
      cancelled: "পরীক্ষা বাতিল করা হয়েছে",
      insecureServer: "নিরাপদ HTTPS সার্ভার পাওয়া যায়নি।",
      serverLabel: (name) => `টেস্ট সার্ভার · ${name}`,
      serverValue: (name) => `সার্ভার · ${name}`,
      downloadShare: "ডাউনলোড",
      uploadShare: "আপলোড",
      pingShare: "পিং",
      jitterShare: "জিটার",
      historyItemLabel: (date) => `পরীক্ষা ${date}`,
      historyToggleCount: (count) => `আগের পরীক্ষাগুলো দেখুন (${count})`,
      historyToggleCountOpen: (count) => `ইতিহাস লুকান (${count})`,
      downlinkValue: (value) => `${value} Mbps`,
      rttValue: (value) => `${value} ms`,
      downloaded: (value) => `ডাউনলোড ${value} Mbps`,
      uploaded: (value) => `আপলোড ${value} Mbps`,
      pinged: (value) => `পিং ${value} ms`,
      jittered: (value) => `জিটার ${value} ms`,
      quality: "নেটওয়ার্কের মান", qualityExcellent: "চমৎকার", qualityGood: "ভালো", qualityFair: "মোটামুটি", qualityPoor: "দুর্বল", packetLoss: "পিং পরীক্ষায় ব্যর্থতা", saveCard: "রেজাল্ট কার্ড সেভ", chartTitle: "স্পিডের ইতিহাস", cardSaved: "রেজাল্ট কার্ড তৈরি হয়েছে"
    },
    en: {
      eyebrow: "A trusted speed test for Bangladesh",
      title: "Find your real internet speed",
      subtitle: "Measure your connection's download, upload and latency accurately.",
      yourConnection: "YOUR CONNECTION",
      serverSearching: "Finding the nearest server",
      serverChoice: "TEST SERVER",
      autoServer: "Auto · Lowest ping",
      testModeLabel: "TEST MODE",
      quickMode: "Quick · 4 seconds",
      accurateMode: "Accurate · 10 seconds",
      secure: "Secure connection",
      gaugeTitle: "Internet speedometer",
      gaugeDesc: "Live reading of actual network speed during the test",
      ready: "Ready to test",
      startTest: "Start speed test",
      cancelTest: "Cancel test",
      testAgain: "Test again",
      offlineNotice: "A speed test cannot run offline. Connect to the internet to test your connection.",
      privacyNote: "No account · No tracking · Results stay on this device",
      resultsOverline: "YOUR RESULTS",
      resultsTitle: "Connection summary",
      notTested: "Not tested yet",
      completed: "Test complete",
      download: "Download",
      upload: "Upload",
      ping: "Ping",
      jitter: "Jitter",
      downFromInternet: "Receiving data from the internet",
      upToInternet: "Sending data to the internet",
      responseTime: "Server response time",
      connectionStability: "Variation in response time",
      copyResults: "Copy results",
      shareResults: "Share results",
      liveInfo: "CONNECTION DETAILS",
      networkTitle: "Network",
      browserData: "Browser data",
      connectionType: "Connection type",
      effectiveType: "Effective network",
      estimatedDownlink: "Estimated downlink",
      estimatedRtt: "Estimated RTT",
      notAvailable: "Not available",
      networkFootnote: "Shown only when reported by your browser. Wi-Fi or mobile data is never guessed.",
      savedLocally: "ON THIS DEVICE ONLY",
      historyTitle: "Test history",
      viewHistory: "View previous tests",
      hideHistory: "Hide history",
      emptyHistoryTitle: "No tests yet",
      emptyHistoryCopy: "Your next test results will appear here.",
      clearHistory: "Clear all history",
      clearHistoryConfirm: "Clear all test history? This cannot be undone.",
      deleteEntry: "Delete this test",
      footerNote: "Accurate results, never a guess",
      noTracking: "No tracking",
      online: "Online",
      offline: "Offline",
      searching: "Checking nearby test servers…",
      testingDownload: "Measuring download speed",
      testingUpload: "Measuring upload speed",
      testingPing: "Measuring ping and jitter",
      progressDiscovery: "Finding a nearby test server",
      progressDownload: "Download test",
      progressUpload: "Upload test",
      progressPing: "Latency test",
      readyAgain: "Ready for another test",
      resultSaved: "Results saved on this device",
      copied: "Results copied to clipboard",
      copyFailed: "Could not copy. Please select and copy the results.",
      shareUnavailableCopied: "Sharing is unavailable — results copied instead",
      shareFailed: "Could not share results",
      historyCleared: "Test history cleared",
      entryDeleted: "Test deleted",
      offlineError: "You are offline. An internet connection is required for a real speed test.",
      listError: "Could not load the public test server list. Check your internet connection and try again.",
      serverError: "No test server responded. Servers may be temporarily unavailable or blocked by your network.",
      measurementError: "The server disconnected or did not allow this browser's CORS request. Please try again.",
      timeoutError: "The test timed out. Check your connection and try again.",
      genericError: "The speed test could not be completed. Please try again later.",
      cancelled: "Test cancelled",
      insecureServer: "No secure HTTPS test server was available.",
      serverLabel: (name) => `Test server · ${name}`,
      serverValue: (name) => `Server · ${name}`,
      downloadShare: "Download",
      uploadShare: "Upload",
      pingShare: "Ping",
      jitterShare: "Jitter",
      historyItemLabel: (date) => `Test ${date}`,
      historyToggleCount: (count) => `View previous tests (${count})`,
      historyToggleCountOpen: (count) => `Hide history (${count})`,
      downlinkValue: (value) => `${value} Mbps`,
      rttValue: (value) => `${value} ms`,
      downloaded: (value) => `Download ${value} Mbps`,
      uploaded: (value) => `Upload ${value} Mbps`,
      pinged: (value) => `Ping ${value} ms`,
      jittered: (value) => `Jitter ${value} ms`,
      quality: "Network quality", qualityExcellent: "Excellent", qualityGood: "Good", qualityFair: "Fair", qualityPoor: "Poor", packetLoss: "Failed ping probes", saveCard: "Save result card", chartTitle: "Speed history", cardSaved: "Result card created"
    }
  };

  const $ = (selector) => document.querySelector(selector);
  const elements = {
    language: $("#languageToggle"),
    onlineIndicator: $("#onlineIndicator"),
    onlineText: $("#onlineText"),
    testCard: $("#testCard"),
    serverLabel: $("#serverLabel"),
    serverSelect: $("#serverSelect"),
    testMode: $("#testMode"),
    gaugeValue: $("#gaugeValue"),
    gaugeUnit: $("#gaugeUnit"),
    gaugeCaption: $("#gaugeCaption"),
    gaugeNeedle: $("#gaugeNeedle"),
    gaugeProgress: $("#gaugeProgress"),
    start: $("#startButton"),
    startText: $("#startButtonText"),
    cancel: $("#cancelButton"),
    retry: $("#retryButton"),
    progress: $("#testProgress"),
    progressLabel: $("#progressLabel"),
    progressPercent: $("#progressPercent"),
    progressFill: $("#progressFill"),
    error: $("#errorMessage"),
    offlineNote: $("#offlineNote"),
    resultState: $("#resultState"),
    resultStateText: $("#resultStateText"),
    download: $("#downloadValue"),
    upload: $("#uploadValue"),
    ping: $("#pingValue"),
    jitter: $("#jitterValue"),
    shareActions: $("#shareActions"),
    copy: $("#copyButton"),
    share: $("#shareButton"),
    connectionType: $("#connectionType"),
    effectiveType: $("#effectiveType"),
    downlink: $("#estimatedDownlink"),
    rtt: $("#estimatedRtt"),
    historyCount: $("#historyCount"),
    historyToggle: $("#historyToggle"),
    historyToggleText: $("#historyToggleText"),
    historyContent: $("#historyContent"),
    historyList: $("#historyList"),
    emptyHistory: $("#emptyHistory"),
    clearHistory: $("#clearHistoryButton"),
    historyChart: $("#historyChart"),
    qualityCard: $("#qualityCard"),
    qualityScore: $("#qualityScore"),
    qualityLabel: $("#qualityLabel"),
    packetLoss: $("#packetLoss"),
    saveCard: $("#saveCardButton"),
    toast: $("#toast")
  };

  let language = getSavedLanguage();
  let testMode = getSavedTestMode();
  let serverPreference = getSavedServerPreference();
  let serverCatalog = [];
  let history = loadHistory();
  let currentResult = null;
  let currentTest = null;
  let currentErrorKey = null;
  let captionKey = "ready";
  let resultStateKey = "notTested";
  let toastTimer = 0;
  let valueAnimation = 0;
  let lastSpeed = 0;
  let testRunId = 0;

  function t(key, ...args) {
    const value = messages[language][key] ?? messages.en[key] ?? key;
    return typeof value === "function" ? value(...args) : value;
  }

  function getSavedLanguage() {
    try {
      return localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "bn";
    } catch (error) {
      console.warn("Could not read the saved language.", error);
      return "bn";
    }
  }

  function getSavedTestMode() {
    try {
      return localStorage.getItem(TEST_MODE_KEY) === "accurate" ? "accurate" : "quick";
    } catch (error) {
      return "quick";
    }
  }

  function getSavedServerPreference() {
    try {
      return localStorage.getItem(SERVER_PREFERENCE_KEY) || "auto";
    } catch (error) {
      return "auto";
    }
  }

  function serverKey(server) {
    return `${server.server}|${server.pingURL}`;
  }

  function number(value, digits = 2) {
    return new Intl.NumberFormat(language === "bn" ? "bn-BD" : "en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: digits
    }).format(value);
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.title = language === "bn" ? "SpeedCheck BD MH SupTo — ইন্টারনেট স্পিড টেস্ট" : "SpeedCheck BD MH SupTo — Internet Speed Test";
    document.querySelector('meta[name="description"]').content = language === "bn"
      ? "বাংলা ও ইংরেজিতে আপনার ইন্টারনেটের আসল গতি পরীক্ষা করুন।"
      : "Measure your real internet speed in Bengali or English.";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    elements.language.textContent = language === "bn" ? "EN" : "বাং";
    if (elements.saveCard) elements.saveCard.setAttribute("aria-label", t("saveCard"));
    elements.language.setAttribute("aria-label", language === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন");
    elements.onlineText.textContent = navigator.onLine ? t("online") : t("offline");
    elements.onlineIndicator.classList.toggle("is-offline", !navigator.onLine);
    elements.gaugeCaption.textContent = t(captionKey);
    elements.resultStateText.textContent = t(resultStateKey);
    if (currentErrorKey && !elements.error.hidden) elements.error.textContent = t(currentErrorKey);
    elements.serverLabel.textContent = currentResult
      ? t("serverLabel", currentResult.server)
      : currentTest
        ? (currentTest.serverName ? t("serverLabel", currentTest.serverName) : t("searching"))
        : t("serverSearching");
    if (currentResult) renderResult(currentResult);
    renderHistory();
    refreshNetworkInfo();
    if (currentTest) updateTestCopy();
  }

  function loadHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter((entry) => entry && typeof entry.id === "string"
        && Number.isFinite(entry.download) && Number.isFinite(entry.upload)
        && Number.isFinite(entry.ping) && Number.isFinite(entry.jitter)
        && typeof entry.date === "string").map((entry) => ({ ...entry, packetLoss: Number.isFinite(entry.packetLoss) ? entry.packetLoss : 0 })).slice(0, HISTORY_LIMIT);
    } catch (error) {
      console.warn("Could not read local test history.", error);
      return [];
    }
  }

  function persistHistory() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
      console.warn("Could not save local test history.", error);
      showToast(t("genericError"));
    }
  }

  function getConnection() {
    return navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
  }

  function refreshNetworkInfo() {
    const connection = getConnection();
    const unavailable = t("notAvailable");
    elements.connectionType.textContent = connection && connection.type ? connection.type : unavailable;
    elements.effectiveType.textContent = connection && connection.effectiveType ? connection.effectiveType : unavailable;
    elements.downlink.textContent = connection && Number.isFinite(connection.downlink)
      ? t("downlinkValue", number(connection.downlink, 1))
      : unavailable;
    elements.rtt.textContent = connection && Number.isFinite(connection.rtt)
      ? t("rttValue", number(connection.rtt, 0))
      : unavailable;
  }

  function setGauge(value, stage) {
    const speed = Number.isFinite(value) ? Math.max(0, value) : 0;
    const normalized = Math.min(1, Math.log10(speed + 1) / Math.log10(1001));
    const angle = -135 + normalized * 270;
    elements.gaugeNeedle.setAttribute("transform", `rotate(${angle} 130 130)`);
    const circumference = 2 * Math.PI * 105;
    elements.gaugeProgress.style.strokeDashoffset = String(circumference * (1 - normalized));
    elements.gaugeValue.textContent = Number.isFinite(value) ? number(value) : "—";
    elements.gaugeUnit.textContent = stage === "ping" ? "ms" : "Mbps";
    lastSpeed = Number.isFinite(value) ? value : 0;
  }

  function animateGauge(value, stage) {
    cancelAnimationFrame(valueAnimation);
    const from = lastSpeed;
    const to = Number.isFinite(value) ? Math.max(0, value) : 0;
    const start = performance.now();
    const duration = 260;
    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setGauge(from + (to - from) * eased, stage);
      if (progress < 1) valueAnimation = requestAnimationFrame(frame);
    }
    valueAnimation = requestAnimationFrame(frame);
  }

  function updateProgress(label, ratio) {
    const percent = Math.max(0, Math.min(100, Math.round(ratio * 100)));
    elements.progressLabel.textContent = label;
    elements.progressPercent.textContent = `${number(percent, 0)}%`;
    elements.progressFill.style.width = `${percent}%`;
  }

  function updateTestCopy() {
    if (!currentTest) return;
    const labels = {
      discovery: "progressDiscovery",
      ping: "progressPing",
      download: "progressDownload",
      upload: "progressUpload"
    };
    updateProgress(t(labels[currentTest.stage] || "progressDiscovery"), currentTest.progress || 0);
    const captions = {
      discovery: "searching",
      ping: "testingPing",
      download: "testingDownload",
      upload: "testingUpload"
    };
    captionKey = captions[currentTest.stage] || "searching";
    elements.gaugeCaption.textContent = t(captionKey);
  }

  function updateOnlineStatus() {
    const online = navigator.onLine;
    elements.onlineText.textContent = online ? t("online") : t("offline");
    elements.onlineIndicator.classList.toggle("is-offline", !online);
    elements.offlineNote.hidden = online;
    elements.start.disabled = !online || Boolean(currentTest);
    if (!online && currentTest) currentTest.controller.abort();
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2600);
  }

  function addRandomQuery(url, extra = {}) {
    const result = new URL(url);
    result.searchParams.set("cors", "true");
    result.searchParams.set("r", `${Date.now()}-${Math.random().toString(36).slice(2)}`);
    Object.entries(extra).forEach(([key, value]) => result.searchParams.set(key, String(value)));
    return result.href;
  }

  function endpoint(server, path) {
    const base = new URL(server.server.startsWith("//") ? `https:${server.server}` : server.server);
    if (base.protocol !== "https:") throw new Error("insecure-server");
    if (!base.pathname.endsWith("/")) base.pathname += "/";
    return new URL(path, base).href;
  }

  async function fetchWithTimeout(url, options = {}, timeout = MAX_PING_MS, consume = (response) => response) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      controller.abort(new DOMException("Request timed out", "TimeoutError"));
    }, timeout);
    const relayAbort = () => controller.abort();
    if (options.signal) {
      if (options.signal.aborted) relayAbort();
      else options.signal.addEventListener("abort", relayAbort, { once: true });
    }
    try {
      const response = await fetch(url, { ...options, signal: controller.signal, cache: "no-store" });
      return await consume(response);
    } finally {
      window.clearTimeout(timer);
      if (options.signal) options.signal.removeEventListener("abort", relayAbort);
    }
  }

  function serverRegionScore(serverName) {
    const name = String(serverName).toLowerCase();
    if (/bangladesh|dhaka|kolkata|india|bangalore|mumbai|delhi|chennai|hyderabad/.test(name)) return 0;
    if (/singapore|kuala lumpur|jakarta|bangkok|hong kong/.test(name)) return 1;
    if (/tokyo|japan|seoul|taipei/.test(name)) return 2;
    if (/tehran|iran/.test(name)) return 3;
    if (/amsterdam|europe|london|frankfurt/.test(name)) return 4;
    return 5;
  }

  async function loadServerCatalog() {
    if (!navigator.onLine || serverCatalog.length) return;
    try {
      const list = await fetchWithTimeout(SERVER_LIST_URL, {
        method: "GET",
        mode: "cors",
        headers: { Accept: "application/json" }
      }, 8000, async (response) => {
        if (!response.ok) throw new Error("server-list");
        return response.json();
      });
      if (!Array.isArray(list)) throw new Error("server-list");
      serverCatalog = list.filter((server) => server
        && typeof server.name === "string"
        && typeof server.server === "string"
        && typeof server.pingURL === "string"
        && typeof server.dlURL === "string"
        && typeof server.ulURL === "string"
        && (server.server.startsWith("https://") || server.server.startsWith("//")))
        .sort((a, b) => serverRegionScore(a.name) - serverRegionScore(b.name) || a.name.localeCompare(b.name))
        .slice(0, 60);
      const fragment = document.createDocumentFragment();
      const automatic = document.createElement("option");
      automatic.value = "auto";
      automatic.textContent = t("autoServer");
      fragment.append(automatic);
      serverCatalog.slice(0, 60).forEach((server, index) => {
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = server.name;
        fragment.append(option);
      });
      elements.serverSelect.replaceChildren(fragment);
      const savedIndex = serverPreference === "auto"
        ? -1
        : serverCatalog.findIndex((server) => serverKey(server) === serverPreference);
      elements.serverSelect.value = savedIndex >= 0 ? String(savedIndex) : "auto";
      if (savedIndex < 0 && serverPreference !== "auto") {
        serverPreference = "auto";
        try { localStorage.setItem(SERVER_PREFERENCE_KEY, "auto"); } catch { /* Storage is optional. */ }
      }
      elements.serverSelect.disabled = serverCatalog.length === 0;
    } catch (error) {
      // Keep Auto available even if the public directory is temporarily unavailable.
      console.info("Test server choices could not be preloaded.", error);
      elements.serverSelect.disabled = false;
    }
  }

  async function readPing(server, signal) {
    const url = addRandomQuery(endpoint(server, server.pingURL));
    const start = performance.now();
    const body = await fetchWithTimeout(url, { method: "GET", signal, mode: "cors" }, MAX_PING_MS, async (response) => {
      if (!response.ok) throw new Error("ping-http");
      return response.text();
    });
    if (body.length !== 0) throw new Error("ping-body");
    return performance.now() - start;
  }

  function median(values) {
    const sorted = [...values].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  }

  async function checkServer(server, signal, mode = testMode) {
    const samples = [];
    const probeCount = TEST_MODES[mode]?.probes || TEST_MODES.quick.probes;
    let failed = 0;
    for (let index = 0; index < probeCount; index += 1) {
      if (signal.aborted) throw new DOMException("Test cancelled", "AbortError");
      try {
        samples.push(await readPing(server, signal));
      } catch (error) {
        if (signal.aborted || error.name === "AbortError") throw error;
        failed += 1;
      }
      if (index < probeCount - 1) {
        await new Promise((resolve) => window.setTimeout(resolve, 70));
      }
    }
    if (signal.aborted) throw new DOMException("Test cancelled", "AbortError");
    if (samples.length < 3) throw new Error("no-server");
    const ping = median(samples);
    const differences = samples.slice(1).map((value, index) => Math.abs(value - samples[index]));
    const jitter = differences.length ? median(differences) : 0;
    return { server, ping, jitter, samples, packetLoss: (failed / probeCount) * 100 };
  }

  async function selectServer(signal, runId, preferredServer = null, mode = testMode) {
    if (!navigator.onLine) throw new Error("offline");
    if (preferredServer) {
      const result = await checkServer(preferredServer, signal, mode);
      if (runId !== testRunId || signal.aborted) throw new DOMException("Test cancelled", "AbortError");
      return result;
    }
    try {
      const list = await fetchWithTimeout(SERVER_LIST_URL, {
        method: "GET",
        mode: "cors",
        signal,
        headers: { Accept: "application/json" }
      }, 8000, async (response) => {
        if (!response.ok) throw new Error("server-list");
        return response.json();
      });
      if (!Array.isArray(list)) throw new Error("server-list");
      const eligible = list.filter((server) => server
        && typeof server.name === "string"
        && typeof server.server === "string"
        && typeof server.pingURL === "string"
        && typeof server.dlURL === "string"
        && typeof server.ulURL === "string"
        && (server.server.startsWith("https://") || server.server.startsWith("//")));
      const ranked = eligible.map((server) => ({ server, score: serverRegionScore(server.name) }))
        .sort((a, b) => a.score - b.score || a.server.name.localeCompare(b.server.name));
      if (!ranked.length) throw new Error("insecure-server");

      // Compare a small, region-balanced sample instead of always accepting
      // the first responsive Asian batch. Each candidate gets five probes.
      const groups = Array.from({ length: 6 }, (_, score) => ranked.filter((item) => item.score === score));
      const candidates = [];
      for (let round = 0; candidates.length < MAX_CANDIDATES; round += 1) {
        let added = false;
        for (const group of groups) {
          if (group[round] && candidates.length < MAX_CANDIDATES) {
            candidates.push(group[round].server);
            added = true;
          }
        }
        if (!added) break;
      }
      if (!candidates.length) throw new Error("no-server");

      const results = await Promise.all(candidates.map(async (server) => {
        try {
          return await checkServer(server, signal, mode);
        } catch (error) {
          if (error.name === "AbortError" && signal.aborted) throw error;
          return null;
        }
      }));
      if (runId !== testRunId || signal.aborted) {
        throw new DOMException("Test cancelled", "AbortError");
      }
      const responsive = results.filter(Boolean).sort((a, b) =>
        a.ping - b.ping || a.packetLoss - b.packetLoss || a.jitter - b.jitter
      );
      if (!responsive.length) throw new Error("no-server");
      return responsive[0];
    } catch (error) {
      if (error.name === "AbortError" && signal.aborted) throw error;
      if (error.name === "TimeoutError") throw error;
      if (error.message === "insecure-server" || error.message === "no-server") throw error;
      throw new Error("server-list");
    }
  }

  async function measureDownload(server, signal, progress) {
    const controller = new AbortController();
    const relayAbort = () => controller.abort();
    signal.addEventListener("abort", relayAbort, { once: true });
    let bytes = 0;
    const started = performance.now();
    const duration = TEST_MODES[currentTest?.mode || testMode].duration;
    let ended = false;
    const timer = window.setTimeout(() => {
      ended = true;
      controller.abort();
    }, duration);
    async function stream() {
      while (!ended && !signal.aborted) {
        try {
          const url = addRandomQuery(endpoint(server, server.dlURL), { ckSize: 10 });
          const response = await fetch(url, { method: "GET", mode: "cors", cache: "no-store", signal: controller.signal });
          if (!response.ok || !response.body) throw new Error("download-http");
          const reader = response.body.getReader();
          while (!ended && !signal.aborted) {
            const { done, value } = await reader.read();
            if (done) break;
            bytes += value.byteLength;
          }
          try { await reader.cancel(); } catch { /* The request is already complete. */ }
        } catch (error) {
          if (ended && error.name === "AbortError") return;
          throw error;
        }
      }
    }

    const ticker = window.setInterval(() => {
      const elapsed = Math.max(1, performance.now() - started);
      const current = (bytes * 8) / (elapsed / 1000) / 1e6;
      progress(current, Math.min(1, elapsed / duration));
    }, 160);
    try {
      const streams = Array.from({ length: 4 }, () => stream());
      await Promise.race([
        Promise.all(streams),
        new Promise((resolve) => window.setTimeout(resolve, duration + 100))
      ]);
      if (signal.aborted) throw new DOMException("Test cancelled", "AbortError");
      if (!bytes) throw new Error("timeout");
      const elapsed = Math.max(1, Math.min(duration, performance.now() - started));
      return (bytes * 8) / (elapsed / 1000) / 1e6;
    } finally {
      window.clearTimeout(timer);
      window.clearInterval(ticker);
      signal.removeEventListener("abort", relayAbort);
      controller.abort();
    }
  }

  function createUploadPayload() {
    const bytes = new Uint8Array(1024 * 1024);
    for (let offset = 0; offset < bytes.length; offset += 65536) {
      crypto.getRandomValues(bytes.subarray(offset, Math.min(offset + 65536, bytes.length)));
    }
    return new Blob([bytes], { type: "application/octet-stream" });
  }

  async function measureUpload(server, signal, progress) {
    const payload = createUploadPayload();
    const started = performance.now();
    const duration = TEST_MODES[currentTest?.mode || testMode].duration;
    let uploadedBytes = 0;
    let ended = false;
    const active = new Set();
    const timer = window.setTimeout(() => {
      ended = true;
      active.forEach((xhr) => xhr.abort());
    }, duration);

    function uploadOnce() {
      return new Promise((resolve, reject) => {
        if (ended || signal.aborted) return resolve();
        const xhr = new XMLHttpRequest();
        let lastLoaded = 0;
        active.add(xhr);
        xhr.open("POST", addRandomQuery(endpoint(server, server.ulURL)));
        xhr.timeout = 14000;
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            uploadedBytes += Math.max(0, event.loaded - lastLoaded);
            lastLoaded = event.loaded;
            const elapsed = Math.max(1, performance.now() - started);
            progress(uploadedBytes * 8 / (elapsed / 1000) / 1e6, Math.min(1, elapsed / duration));
          }
        };
        xhr.onload = () => {
          active.delete(xhr);
          if (xhr.status < 200 || xhr.status >= 300) return reject(new Error("upload-http"));
          resolve();
        };
        xhr.onerror = () => {
          active.delete(xhr);
          reject(new Error("upload-network"));
        };
        xhr.ontimeout = () => {
          active.delete(xhr);
          reject(new Error("timeout"));
        };
        xhr.onabort = () => {
          active.delete(xhr);
          resolve();
        };
        xhr.send(payload);
      });
    }

    const relayAbort = () => active.forEach((xhr) => xhr.abort());
    signal.addEventListener("abort", relayAbort, { once: true });
    async function stream() {
      while (!ended && !signal.aborted) await uploadOnce();
    }
    try {
      await Promise.race([
        Promise.all([stream(), stream()]),
        new Promise((resolve) => window.setTimeout(resolve, duration + 100))
      ]);
      if (signal.aborted) throw new DOMException("Test cancelled", "AbortError");
      if (!uploadedBytes) throw new Error("upload-failed");
      return (uploadedBytes * 8) / (Math.max(1, Math.min(duration, performance.now() - started)) / 1000) / 1e6;
    } finally {
      window.clearTimeout(timer);
      signal.removeEventListener("abort", relayAbort);
      active.forEach((xhr) => xhr.abort());
    }
  }

  function setStage(stage, progress = 0) {
    currentTest.stage = stage;
    currentTest.progress = progress;
    elements.testCard.dataset.stage = stage;
    updateTestCopy();
    if (stage === "download" || stage === "upload") {
      elements.gaugeUnit.textContent = "Mbps";
      elements.gaugeValue.textContent = "0";
      lastSpeed = 0;
    }
  }

  function setActive(active) {
    elements.start.hidden = active;
    elements.cancel.hidden = !active;
    elements.retry.hidden = true;
    elements.progress.hidden = !active;
    elements.error.hidden = true;
    elements.offlineNote.hidden = navigator.onLine;
    elements.start.disabled = !navigator.onLine || active;
    elements.serverSelect.disabled = active || serverCatalog.length === 0;
    elements.testMode.disabled = active;
  }

  function clearDisplayedResults() {
    elements.download.textContent = "—";
    elements.upload.textContent = "—";
    elements.ping.textContent = "—";
    elements.jitter.textContent = "—";
    elements.resultState.classList.remove("is-complete");
    resultStateKey = "notTested";
    elements.resultStateText.textContent = t(resultStateKey);
    setGauge(Number.NaN, "idle");
    elements.gaugeUnit.textContent = "Mbps";
  }

  async function startTest() {
    if (currentTest || !navigator.onLine) {
      if (!navigator.onLine) showError("offline");
      return;
    }
    const runId = ++testRunId;
    const controller = new AbortController();
    currentTest = { controller, stage: "discovery", progress: 0, mode: testMode };
    currentErrorKey = null;
    setActive(true);
    clearDisplayedResults();
    elements.testCard.dataset.stage = "ping";
    elements.serverLabel.textContent = t("searching");
    resultStateKey = "progressDiscovery";
    elements.resultStateText.textContent = t(resultStateKey);
    setGauge(0, "ping");
    captionKey = "searching";
    elements.gaugeCaption.textContent = t("searching");
    currentResult = null;
    elements.shareActions.hidden = true;
    try {
      const preferredServer = elements.serverSelect.value === "auto"
        ? null
        : serverCatalog[Number(elements.serverSelect.value)];
      const selected = await selectServer(controller.signal, runId, preferredServer || null, currentTest.mode);
      if (controller.signal.aborted || runId !== testRunId) return;
      currentTest.serverName = selected.server.name;
      elements.serverLabel.textContent = t("serverLabel", selected.server.name);
      setStage("ping", 1);
      elements.ping.textContent = number(selected.ping);
      elements.jitter.textContent = number(selected.jitter);
      elements.gaugeUnit.textContent = "ms";
      animateGauge(selected.ping, "ping");
      await new Promise((resolve) => window.setTimeout(resolve, 320));

      setStage("download", 0);
      resultStateKey = "testingDownload";
      elements.resultStateText.textContent = t(resultStateKey);
      const download = await measureDownload(selected.server, controller.signal, (value, progress) => {
        if (!currentTest || runId !== testRunId) return;
        currentTest.progress = progress;
        animateGauge(value, "download");
        updateProgress(t("progressDownload"), progress);
        elements.download.textContent = number(value);
      });
      if (controller.signal.aborted || runId !== testRunId) return;
      elements.download.textContent = number(download);

      setStage("upload", 0);
      resultStateKey = "testingUpload";
      elements.resultStateText.textContent = t(resultStateKey);
      const upload = await measureUpload(selected.server, controller.signal, (value, progress) => {
        if (!currentTest || runId !== testRunId) return;
        currentTest.progress = progress;
        animateGauge(value, "upload");
        updateProgress(t("progressUpload"), progress);
        elements.upload.textContent = number(value);
      });
      if (controller.signal.aborted || runId !== testRunId) return;
      const result = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        date: new Date().toISOString(),
        download,
        upload,
        ping: selected.ping,
        jitter: selected.jitter,
        packetLoss: selected.packetLoss || 0,
        server: selected.server.name,
        mode: currentTest.mode
      };
      currentTest = null;
      currentResult = result;
      history.unshift(result);
      history = history.slice(0, HISTORY_LIMIT);
      persistHistory();
      renderResult(result);
      renderQuality(result);
      renderHistory();
      elements.testCard.dataset.stage = "complete";
      captionKey = "completed";
      elements.gaugeCaption.textContent = t("completed");
      elements.resultState.classList.add("is-complete");
      resultStateKey = "completed";
      elements.resultStateText.textContent = t(resultStateKey);
      elements.serverLabel.textContent = t("serverLabel", result.server);
      setActive(false);
      elements.start.hidden = true;
      elements.retry.hidden = false;
      elements.progress.hidden = true;
      elements.shareActions.hidden = false;
      showToast(t("resultSaved"));
    } catch (error) {
      if (error.name === "AbortError") {
        if (currentTest && runId === testRunId) {
          currentTest = null;
          setActive(false);
          clearDisplayedResults();
          if (!navigator.onLine) {
            showError("offline");
          } else {
            elements.testCard.dataset.stage = "idle";
            captionKey = "readyAgain";
            elements.gaugeCaption.textContent = t("readyAgain");
            elements.serverLabel.textContent = t("serverSearching");
            resultStateKey = "notTested";
            elements.resultStateText.textContent = t(resultStateKey);
            showToast(t("cancelled"));
          }
        }
        return;
      }
      if (runId !== testRunId) return;
      console.error("Speed test failed:", error);
      currentTest = null;
      setActive(false);
      clearDisplayedResults();
      elements.testCard.dataset.stage = "error";
      captionKey = "readyAgain";
      elements.gaugeCaption.textContent = t("readyAgain");
      elements.retry.hidden = false;
      currentErrorKey = messageKeyForError(error);
      elements.error.textContent = t(currentErrorKey);
      elements.error.hidden = false;
      resultStateKey = "notTested";
      elements.resultStateText.textContent = t(resultStateKey);
      elements.serverLabel.textContent = t("serverSearching");
    }
  }

  function messageKeyForError(error) {
    if (!navigator.onLine || error.message === "offline") return "offlineError";
    if (error.message === "server-list" || error instanceof SyntaxError) return "listError";
    if (error.message === "no-server" || error.message === "insecure-server") return "serverError";
    if (error.message === "timeout" || error.name === "TimeoutError") return "timeoutError";
    if (/download|upload|ping-|ping-body|network/i.test(error.message)) return "measurementError";
    return "genericError";
  }

  function showError(type) {
    clearDisplayedResults();
    currentErrorKey = type === "offline" ? "offlineError" : "genericError";
    captionKey = "readyAgain";
    elements.gaugeCaption.textContent = t(captionKey);
    elements.error.textContent = t(currentErrorKey);
    elements.error.hidden = false;
    elements.testCard.dataset.stage = "error";
  }

  function cancelTest() {
    if (!currentTest) return;
    currentTest.controller.abort();
  }

  function renderResult(result) {
    elements.download.textContent = number(result.download);
    elements.upload.textContent = number(result.upload);
    elements.ping.textContent = number(result.ping);
    elements.jitter.textContent = number(result.jitter);
    elements.resultState.classList.add("is-complete");
    elements.resultStateText.textContent = t("completed");
    setGauge(result.download, "complete");
    renderQuality(result);
  }

  function formatDate(date) {
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return "";
    return new Intl.DateTimeFormat(language === "bn" ? "bn-BD" : "en-US", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(parsed);
  }

  function renderHistory() {
    elements.historyCount.textContent = number(history.length, 0);
    const expanded = elements.historyToggle.getAttribute("aria-expanded") === "true";
    elements.historyToggleText.textContent = expanded
      ? t("historyToggleCountOpen", history.length)
      : t("historyToggleCount", history.length);
    elements.emptyHistory.hidden = history.length > 0;
    elements.clearHistory.hidden = history.length === 0;
    elements.historyList.replaceChildren();
    renderHistoryChart();
    history.forEach((entry) => {
      const item = document.createElement("li");
      item.className = "history-entry";
      const details = document.createElement("div");
      const date = document.createElement("div");
      date.className = "history-entry-date";
      date.textContent = t("historyItemLabel", formatDate(entry.date));
      const values = document.createElement("div");
      values.className = "history-entry-values";
      [
        t("downloaded", number(entry.download)),
        t("uploaded", number(entry.upload)),
        t("pinged", number(entry.ping)),
        t("jittered", number(entry.jitter))
      ].forEach((value) => {
        const part = document.createElement("span");
        part.textContent = value;
        values.append(part);
      });
      const server = document.createElement("div");
      server.className = "history-entry-server";
      server.textContent = t("serverValue", entry.server || t("notAvailable"));
      details.append(date, values, server);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "delete-entry";
      remove.setAttribute("aria-label", t("deleteEntry"));
      remove.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6h12M8 6V4h4v2m-6 0 1 10h6l1-10M8.5 9v4m3-4v4" /></svg>';
      remove.addEventListener("click", () => {
        history = history.filter((record) => record.id !== entry.id);
        persistHistory();
        renderHistory();
        showToast(t("entryDeleted"));
      });
      item.append(details, remove);
      elements.historyList.append(item);
    });
  }

  function renderHistoryChart() {
    const canvas = elements.historyChart;
    if (!canvas) return;
    const width = Math.max(260, canvas.clientWidth || 260), height = 116, ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    const ctx = canvas.getContext("2d"); ctx.setTransform(ratio, 0, 0, ratio, 0, 0); ctx.clearRect(0, 0, width, height);
    const values = history.slice(0, 10).reverse(); if (values.length < 2) return;
    const max = Math.max(1, ...values.map((entry) => Math.max(entry.download, entry.upload))) * 1.12;
    [0.25, 0.5, 0.75].forEach((fraction) => { const y = height - 12 - fraction * (height - 24); ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(width - 8, y); ctx.strokeStyle = "rgba(160,180,205,.13)"; ctx.stroke(); });
    const draw = (key, color) => { ctx.beginPath(); values.forEach((entry, index) => { const x = 8 + index * (width - 16) / (values.length - 1), y = height - 12 - (entry[key] / max) * (height - 24); if (!index) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); };
    draw("download", "#52e4d0"); draw("upload", "#78aaff");
  }

  function qualityFor(result) {
    let score = 100;
    score -= Math.min(45, Math.max(0, result.ping - 20) * 0.22);
    score -= Math.min(25, result.jitter * 0.55);
    score -= Math.min(30, (result.packetLoss || 0) * 3);
    if (result.download < 5) score -= 20; else if (result.download < 15) score -= 10;
    return Math.max(0, Math.round(score));
  }

  function renderQuality(result) {
    if (!elements.qualityCard) return;
    elements.qualityCard.hidden = false;
    const score = qualityFor(result), key = score >= 85 ? "qualityExcellent" : score >= 65 ? "qualityGood" : score >= 40 ? "qualityFair" : "qualityPoor";
    elements.qualityScore.textContent = `${score}/100`; elements.qualityLabel.textContent = t(key);
    elements.packetLoss.textContent = `${number(result.packetLoss || 0, 1)}%`;
  }

  async function saveResultCard() {
    if (!currentResult) return;
    const canvas = document.createElement("canvas"); canvas.width = 1080; canvas.height = 720;
    const ctx = canvas.getContext("2d"), gradient = ctx.createLinearGradient(0, 0, 1080, 720);
    gradient.addColorStop(0, "#111c2b"); gradient.addColorStop(1, "#080d16"); ctx.fillStyle = gradient; ctx.fillRect(0, 0, 1080, 720);
    ctx.strokeStyle = "rgba(82,228,208,.45)"; ctx.lineWidth = 3; ctx.strokeRect(28, 28, 1024, 664);
    ctx.fillStyle = "#52e4d0"; ctx.font = "700 42px sans-serif"; ctx.fillText("SpeedCheck BD MH SupTo", 72, 105);
    ctx.fillStyle = "#eef4fb"; ctx.font = "700 34px sans-serif"; ctx.fillText(language === "bn" ? "আপনার ইন্টারনেটের ফলাফল" : "Your internet speed results", 72, 185);
    const metrics = [[t("download"), currentResult.download.toFixed(2), "Mbps"], [t("upload"), currentResult.upload.toFixed(2), "Mbps"], [t("ping"), currentResult.ping.toFixed(0), "ms"], [t("jitter"), currentResult.jitter.toFixed(1), "ms"]];
    metrics.forEach((m, i) => { const x = 72 + (i % 2) * 480, y = 300 + Math.floor(i / 2) * 155; ctx.fillStyle = "#172538"; ctx.fillRect(x, y - 55, 430, 120); ctx.fillStyle = "#91a2b8"; ctx.font = "600 24px sans-serif"; ctx.fillText(m[0], x + 24, y - 12); ctx.fillStyle = "#f4f8ff"; ctx.font = "700 48px sans-serif"; ctx.fillText(m[1], x + 24, y + 42); ctx.fillStyle = "#91a2b8"; ctx.font = "22px sans-serif"; ctx.fillText(m[2], x + 300, y + 40); });
    ctx.fillStyle = "#91a2b8"; ctx.font = "20px sans-serif"; ctx.fillText(`${currentResult.server}  •  ${new Date(currentResult.date).toLocaleString()}`, 72, 650);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png")); if (!blob) return;
    const url = URL.createObjectURL(blob), link = document.createElement("a"); link.href = url; link.download = "speedcheck-bd-result.png"; link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500); showToast(t("cardSaved"));
  }

  function resultText(result) {
    const date = formatDate(result.date);
    return [
      `SpeedCheck BD MH SupTo — ${date}`,
      `${t("download")}: ${number(result.download)} Mbps`,
      `${t("upload")}: ${number(result.upload)} Mbps`,
      `${t("ping")}: ${number(result.ping)} ms`,
      `${t("jitter")}: ${number(result.jitter)} ms`,
      `${t("serverValue", result.server)}`
    ].join("\n");
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    if (!copied) throw new Error("clipboard");
  }

  async function copyResults() {
    if (!currentResult) return;
    try {
      await copyText(resultText(currentResult));
      showToast(t("copied"));
    } catch (error) {
      console.warn("Could not copy results.", error);
      showToast(t("copyFailed"));
    }
  }

  async function shareResults() {
    if (!currentResult) return;
    const text = resultText(currentResult);
    if (navigator.share) {
      try {
        await navigator.share({ title: "SpeedCheck BD MH SupTo", text });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
        console.warn("Native share failed.", error);
        try {
          await copyText(text);
          showToast(t("shareUnavailableCopied"));
        } catch (copyError) {
          console.warn("Share fallback could not copy results.", copyError);
          showToast(t("shareFailed"));
        }
        return;
      }
    }
    try {
      await copyText(text);
      showToast(t("shareUnavailableCopied"));
    } catch (error) {
      console.warn("Share fallback could not copy results.", error);
      showToast(t("shareFailed"));
    }
  }

  elements.language.addEventListener("click", () => {
    language = language === "bn" ? "en" : "bn";
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch (error) {
      console.warn("Could not save the selected language.", error);
    }
    applyLanguage();
  });
  elements.serverSelect.addEventListener("change", () => {
    const selectedIndex = elements.serverSelect.value;
    const selected = selectedIndex === "auto" ? null : serverCatalog[Number(selectedIndex)];
    serverPreference = selected ? serverKey(selected) : "auto";
    try { localStorage.setItem(SERVER_PREFERENCE_KEY, serverPreference); } catch (error) {
      console.warn("Could not save the selected test server.", error);
    }
  });
  elements.testMode.addEventListener("change", () => {
    testMode = elements.testMode.value === "accurate" ? "accurate" : "quick";
    try { localStorage.setItem(TEST_MODE_KEY, testMode); } catch (error) {
      console.warn("Could not save the selected test mode.", error);
    }
  });
  elements.start.addEventListener("click", startTest);
  elements.retry.addEventListener("click", startTest);
  elements.cancel.addEventListener("click", cancelTest);
  elements.copy.addEventListener("click", copyResults);
  elements.share.addEventListener("click", shareResults);
  elements.saveCard.addEventListener("click", saveResultCard);
  elements.historyToggle.addEventListener("click", () => {
    const expanded = elements.historyToggle.getAttribute("aria-expanded") === "true";
    elements.historyToggle.setAttribute("aria-expanded", String(!expanded));
    elements.historyContent.hidden = expanded;
    renderHistory();
  });
  elements.clearHistory.addEventListener("click", () => {
    if (!window.confirm(t("clearHistoryConfirm"))) return;
    history = [];
    persistHistory();
    renderHistory();
    showToast(t("historyCleared"));
  });
  window.addEventListener("online", () => {
    updateOnlineStatus();
    if (!serverCatalog.length) loadServerCatalog();
  });
  window.addEventListener("offline", updateOnlineStatus);
  const connection = getConnection();
  if (connection && connection.addEventListener) connection.addEventListener("change", refreshNetworkInfo);

  applyLanguage();
  updateOnlineStatus();
  renderHistory();
  elements.testMode.value = testMode;
  loadServerCatalog();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.warn("Service worker registration failed.", error);
      });
    });
  }
})();
