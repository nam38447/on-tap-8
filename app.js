(() => {
  const SUBJECTS = window.SUBJECTS || [];
  const PLANNED = window.PLANNED_SUBJECTS || [];
  const STORE_KEY = "on_tap_8_hub_v1";
  const LEGACY_KEY = "on_tap_su_dia_8_v1";
  const MAX_EXITS = 3;
  const MAX_REMINDER_SHOWS = 3;
  const REMINDER_COOLDOWN_MS = 28000;
  const REMINDER_IDLE_MS = 45000;
  const REMINDER_MIN_ACTIONS = 3;
  const REMINDER_DISPLAY_MS = 5500;

  let wipedOnBoot = false;
  let wipedOnReturn = false;
  let countedAway = false;
  let studyActionsSinceBanner = 0;
  let lastBannerAt = Date.now();
  let bannerHideTimer = null;

  const isDark = () => window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function defaultSubjectState() {
    return { mastered: {}, wrongMcq: {}, mcqAnswers: {}, tfAnswers: {} };
  }

  function freshState() {
    return { subjects: {}, streak: { lastDate: "", count: 0 }, reminders: {}, exitCount: 0 };
  }

  function hasSavedProgress(s) {
    if (!s || typeof s !== "object") return false;
    if (s.reminders && Object.keys(s.reminders).length > 0) return true;
    const subs = s.subjects || {};
    for (const id of Object.keys(subs)) {
      const sub = subs[id];
      if (!sub) continue;
      if (Object.keys(sub.mastered || {}).length > 0) return true;
      if (Object.keys(sub.mcqAnswers || {}).length > 0) return true;
      if (Object.keys(sub.wrongMcq || {}).length > 0) return true;
      if (Object.keys(sub.tfAnswers || {}).length > 0) return true;
    }
    return false;
  }

  function clearStoredKeys() {
    try {
      localStorage.removeItem(STORE_KEY);
      localStorage.removeItem(LEGACY_KEY);
    } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          const exitCount = Number(parsed.exitCount) || 0;
          if (exitCount > MAX_EXITS) {
            clearStoredKeys();
            wipedOnBoot = true;
            return freshState();
          }
          parsed.subjects = parsed.subjects || {};
          parsed.streak = parsed.streak || { lastDate: "", count: 0 };
          parsed.reminders = (parsed.reminders && typeof parsed.reminders === "object") ? parsed.reminders : {};
          parsed.exitCount = exitCount;
          return parsed;
        }
      }
      // Migrate previous single-subject progress once, then remove legacy key
      const oldRaw = localStorage.getItem(LEGACY_KEY);
      if (oldRaw) {
        const old = JSON.parse(oldRaw);
        const migrated = {
          subjects: {
            "su-dia-8": {
              mastered: old.mastered || {},
              wrongMcq: old.wrongMcq || {},
              mcqAnswers: old.mcqAnswers || {},
              tfAnswers: old.tfAnswers || {}
            }
          },
          streak: { lastDate: todayStr(), count: 1 },
          reminders: {},
          exitCount: 0
        };
        localStorage.setItem(STORE_KEY, JSON.stringify(migrated));
        localStorage.removeItem(LEGACY_KEY);
        return migrated;
      }
    } catch (_) {}
    return freshState();
  }

  let state = loadState();

  function getSubState(subId) {
    if (!state.subjects[subId]) state.subjects[subId] = defaultSubjectState();
    return state.subjects[subId];
  }

  function touchStreak() {
    const today = todayStr();
    if (state.streak.lastDate === today) return;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
    if (state.streak.lastDate === yStr) state.streak.count = (state.streak.count || 0) + 1;
    else state.streak.count = 1;
    state.streak.lastDate = today;
  }

  function saveState(markStudy = false) {
    if (markStudy) touchStreak();
    try {
      if (hasSavedProgress(state)) {
        localStorage.setItem(STORE_KEY, JSON.stringify(state));
      } else {
        clearStoredKeys();
      }
    } catch (_) {}
    renderHeader();
  }

  // Wrong-question floating cue helpers
  function shortText(s, max = 92) {
    const clean = String(s || "").replace(/\s+/g, " ").trim();
    return clean.length > max ? clean.slice(0, max - 1).trimEnd() + "…" : clean;
  }

  function typesetMath(el) {
    if (!el || !window.MathJax || !window.MathJax.typesetPromise) return;
    try {
      if (window.MathJax.typesetClear) window.MathJax.typesetClear([el]);
      window.MathJax.typesetPromise([el]).catch(() => {});
    } catch (_) {}
  }

  function queueWrongReminder(sub, itemId, label, qText, cueText) {
    if (!state.reminders) state.reminders = {};
    const key = `${sub.id}:${itemId}`;
    const existing = state.reminders[key];
    const hasMath = !!sub.hasMath;
    // Keep shown count if already queued so it never exceeds MAX_REMINDER_SHOWS
    // Avoid truncating LaTeX mid-formula when hasMath is true
    state.reminders[key] = {
      key,
      subId: sub.id,
      itemId,
      hasMath,
      label: label || "",
      q: hasMath ? String(qText || "").trim() : shortText(qText, 88),
      cue: hasMath ? String(cueText || "").trim() : shortText(cueText, 92),
      shown: existing ? existing.shown : 0,
      lastShownAt: existing ? existing.lastShownAt : 0
    };
  }

  function clearReminder(subId, itemId) {
    if (!state.reminders) return;
    delete state.reminders[`${subId}:${itemId}`];
  }

  function hideReminderBanner() {
    const el = document.getElementById("reminder-banner");
    if (!el) return;
    clearTimeout(bannerHideTimer);
    el.classList.remove("show");
    bannerHideTimer = setTimeout(() => {
      if (!el.classList.contains("show")) el.classList.add("hidden");
    }, 300);
  }

  function showReminderBanner(entry) {
    const el = document.getElementById("reminder-banner");
    if (!el) return;
    entry.shown = (entry.shown || 0) + 1;
    entry.lastShownAt = Date.now();
    lastBannerAt = entry.lastShownAt;
    studyActionsSinceBanner = 0;
    saveState(false);

    el.innerHTML = `
      <div class="rem-head">
        <span class="rem-tag">⚡ Nhắc câu từng sai (${entry.shown}/${MAX_REMINDER_SHOWS})</span>
        <button class="rem-close" type="button" aria-label="Đóng">×</button>
      </div>
      <p class="rem-q"><strong>${escapeHtml(entry.label)}:</strong> ${escapeHtml(entry.q)}</p>
      <div class="rem-cue">→ ${escapeHtml(entry.cue)}</div>
      <div class="rem-bar"></div>
    `;
    el.classList.remove("hidden");
    el.classList.remove("show");
    void el.offsetWidth; // restart progress bar animation
    el.classList.add("show");
    if (entry.hasMath) typesetMath(el);

    clearTimeout(bannerHideTimer);
    bannerHideTimer = setTimeout(() => {
      hideReminderBanner();
    }, REMINDER_DISPLAY_MS);
  }

  function maybeShowReminderBanner(avoidId = "", fromTimer = false) {
    if (document.visibilityState === "hidden") return;
    if (examState && !examState.finished) return;
    const modalRoot = document.getElementById("modal-root");
    if (modalRoot && !modalRoot.classList.contains("hidden")) return;
    const bannerEl = document.getElementById("reminder-banner");
    if (bannerEl && bannerEl.classList.contains("show")) return;

    const now = Date.now();
    const elapsed = now - lastBannerAt;
    if (fromTimer) {
      if (elapsed < REMINDER_IDLE_MS) return;
    } else {
      if (elapsed < REMINDER_COOLDOWN_MS || studyActionsSinceBanner < REMINDER_MIN_ACTIONS) return;
    }

    const pool = Object.values(state.reminders || {}).filter(r => r && r.shown < MAX_REMINDER_SHOWS && r.cue);
    if (!pool.length) return;

    let candidates = avoidId ? pool.filter(r => r.itemId !== avoidId) : pool;
    if (!candidates.length) candidates = pool;

    candidates.sort((a, b) => (a.shown - b.shown) || (a.lastShownAt - b.lastShownAt));
    showReminderBanner(candidates[0]);
  }

  function recordStudyAction(avoidId = "") {
    studyActionsSinceBanner++;
    maybeShowReminderBanner(avoidId, false);
  }

  function renderTempSavePill() {
    if (!hasSavedProgress(state)) return "";
    const exits = Number(state.exitCount) || 0;
    const left = Math.max(0, MAX_EXITS - exits);
    let cls = "temp-save-pill";
    let text = `💾 Lưu tạm: còn ${left}/${MAX_EXITS} lần thoát`;
    if (left === 1) cls += " warn";
    else if (left === 0) {
      cls += " danger";
      text = "⚠ Lần lưu cuối — thoát nữa sẽ tự xóa kết quả";
    }
    return `<div class="${cls}">${escapeHtml(text)}</div>`;
  }

  // Build deck for a subject dynamically
  function buildDeck(sub) {
    const mcq = (sub.mcq || []).map(q => ({
      id: q.id,
      kind: "mcq",
      label: `Câu ${q.num} · Trắc nghiệm`,
      subjectTag: q.subject,
      front: q.question,
      back: q.options[q.answer],
      tip: q.tip || ""
    }));
    const sa = (sub.shortAnswers || []).filter(s => !s.missing).map(s => ({
      id: s.id,
      kind: "sa",
      label: `Câu ${s.num} · Trả lời ngắn`,
      subjectTag: s.subject,
      front: s.question,
      back: s.answerPlain || "",
      tip: s.tip || ""
    }));
    const es = (sub.essays || []).map(e => ({
      id: e.id,
      kind: "essay",
      label: `Câu ${e.num} · Tự luận${e.pts ? ` (${e.pts})` : ""}`,
      subjectTag: e.subject,
      front: e.question,
      back: e.shortPlain || "",
      tip: e.mnemonic ? `Từ khóa nhớ nhanh: ${e.mnemonic}` : ""
    }));
    const aud = (sub.audioTopics || []).map(a => ({
      id: a.id,
      kind: "audio",
      label: "Speaking · Có MP3",
      subjectTag: a.subject,
      front: `${a.title}\n${a.prompt || ""}`,
      back: String(a.script || "").replace(/\{\{|\}\}/g, ""),
      tip: "Vào tab Nghe & Nói để nghe audio gốc (0.75× / 1× / 1.25×)."
    }));
    return [...mcq, ...sa, ...es, ...aud];
  }

  function getSubjectStats(sub) {
    const st = getSubState(sub.id);
    const deck = buildDeck(sub);
    const mastered = deck.filter(c => st.mastered[c.id]).length;
    const mcqTotal = (sub.mcq || []).length;
    const mcqDone = (sub.mcq || []).filter(q => typeof st.mcqAnswers[q.id] === "number").length;
    const mcqRight = (sub.mcq || []).filter(q => st.mcqAnswers[q.id] === q.answer).length;
    const tfTotal = (sub.trueFalse || []).reduce((s, g) => s + g.items.length, 0);
    const tfRight = (sub.trueFalse || []).reduce(
      (s, g) => s + g.items.filter(it => st.tfAnswers[`${g.id}_${it.k}`] === it.ans).length,
      0
    );
    const saTotal = (sub.shortAnswers || []).filter(s => !s.missing).length;
    const esTotal = (sub.essays || []).length;
    const audioTotal = (sub.audioTopics || []).length;
    return { total: deck.length, mastered, mcqTotal, mcqDone, mcqRight, tfTotal, tfRight, saTotal, esTotal, audioTotal };
  }

  // Router & view state
  let currentSubId = null; // null = Home hub
  let activeTab = "overview";
  let searchQuery = "";

  let fcFilter = "all";
  let fcOrder = [];
  let fcIndex = 0;
  let fcFlipped = false;

  let quizFilter = "all";
  let quizOrder = [];
  let quizIndex = 0;
  let quizShuffled = false;
  let quizSummaryOpen = false;

  let examState = null; // { subId, ids, index, answers, secLeft, finished, timerId }
  let clozeHidden = true;
  let confirmReset = false;

  function stopExamTimer() {
    if (examState && examState.timerId) {
      clearInterval(examState.timerId);
      examState.timerId = null;
    }
  }

  function getAvailableTabs(sub) {
    const tabs = [{ id: "overview", label: "Mẹo nhớ" }];
    if ((sub.audioTopics || []).length > 0) tabs.push({ id: "audio", label: "🎧 Nghe & Nói" });
    if (buildDeck(sub).length > 0) tabs.push({ id: "flashcards", label: "Flashcard" });
    if ((sub.mcq || []).length > 0) tabs.push({ id: "mcq", label: "Trắc nghiệm" });
    if ((sub.trueFalse || []).length > 0) tabs.push({ id: "tf", label: "Đúng / Sai" });
    if ((sub.shortAnswers || []).length > 0 || (sub.essays || []).length > 0) {
      tabs.push({ id: "essay", label: "Ngắn & Tự luận" });
    }
    return tabs;
  }

  function getCurrentSubject() {
    return SUBJECTS.find(s => s.id === currentSubId) || null;
  }

  function parseHash() {
    const raw = (location.hash || "").replace(/^#\/?/, "");
    if (!raw) {
      currentSubId = null;
      return;
    }
    const [sid, tab] = raw.split("/");
    const sub = SUBJECTS.find(s => s.id === sid);
    if (!sub) {
      currentSubId = null;
      return;
    }
    const tabs = getAvailableTabs(sub).map(t => t.id);
    currentSubId = sub.id;
    activeTab = tabs.includes(tab) ? tab : "overview";
    resetPerSubjectFilters(sub);
  }

  function navigate(subId, tab = "overview") {
    if (examState && subId !== examState.subId) {
      stopExamTimer();
      examState = null;
    }
    const targetHash = subId ? `#/${subId}/${tab}` : "#/";
    if (location.hash !== targetHash) {
      location.hash = targetHash;
    } else {
      parseHash();
      render();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetPerSubjectFilters(sub) {
    fcFilter = "all";
    fcOrder = buildDeck(sub).map(c => c.id);
    fcIndex = 0;
    fcFlipped = false;
    quizFilter = "all";
    quizShuffled = false;
    quizSummaryOpen = false;
    quizOrder = (sub.mcq || []).map(q => q.id);
    quizIndex = 0;
    confirmReset = false;
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function tagBadge(sub, tagKey) {
    if (!tagKey) return "";
    const info = sub.tags && sub.tags[tagKey];
    if (!info) return `<span class="badge badge-muted">${escapeHtml(tagKey)}</span>`;
    const fg = isDark() ? (info.darkFg || info.fg) : info.fg;
    const bg = isDark() ? (info.darkBg || info.bg) : info.bg;
    return `<span class="badge" style="color:${fg}; background:${bg};">${escapeHtml(info.label)}</span>`;
  }

  function renderClozeHtml(raw) {
    return raw.replace(/\{\{(.+?)\}\}/g, (_, inner) => {
      const cls = clozeHidden ? "cloze" : "cloze revealed";
      return `<span class="${cls}" role="button" tabindex="0" aria-label="Chạm để mở từ khóa">${inner}</span>`;
    });
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function openModal(title, bodyHtml) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = bodyHtml;
    document.getElementById("modal-root").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modal-root").classList.add("hidden");
  }

  function copyText(text, okMsg = "Đã sao chép!") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(() => fallbackCopy(text, okMsg));
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMsg);
    } catch (_) {
      showToast("Hãy giữ tay chọn và chép nội dung");
    }
    document.body.removeChild(ta);
  }

  // Header renderer (exact Indigo-600 reference style)
  function renderHeader() {
    const header = document.getElementById("app-header");
    const sub = getCurrentSubject();

    if (!sub) {
      let totalAll = 0;
      let masteredAll = 0;
      let mcqAll = 0;
      SUBJECTS.forEach(s => {
        const st = getSubjectStats(s);
        totalAll += st.total;
        masteredAll += st.mastered;
        mcqAll += st.mcqTotal;
      });
      const pct = totalAll ? Math.round((masteredAll / totalAll) * 100) : 0;
      const streak = state.streak && state.streak.count ? state.streak.count : 0;
      header.innerHTML = `
        <div class="header-inner">
          <div class="brand-wrap">
            <div class="brand-logo" aria-hidden="true">8</div>
            <div class="brand-text">
              <h1 class="app-title">Ôn tập tổng hợp lớp 8</h1>
              <p class="app-subtitle">${SUBJECTS.length} môn • ${mcqAll} câu trắc nghiệm • Đã thuộc ${masteredAll}/${totalAll}</p>
            </div>
          </div>
          <div class="header-actions">
            ${streak > 0 ? `<span class="hdr-streak" title="Chuỗi ngày học liên tiếp">🔥 ${streak}</span>` : ""}
            <button type="button" class="hdr-btn hdr-btn-ghost" id="btn-hdr-share">Chia sẻ</button>
            <button type="button" class="hdr-btn hdr-btn-amber" id="btn-hdr-reset">Làm lại</button>
          </div>
        </div>
        <div class="header-progress"><div class="header-progress-fill" style="width:${pct}%"></div></div>
      `;
      return;
    }

    const st = getSubjectStats(sub);
    const pct = activeTab === "mcq" && st.mcqTotal
      ? Math.round((st.mcqDone / st.mcqTotal) * 100)
      : (st.total ? Math.round((st.mastered / st.total) * 100) : 0);
    const tabs = getAvailableTabs(sub);
    header.innerHTML = `
      <div class="header-inner">
        <div class="brand-wrap">
          <button type="button" class="brand-logo" id="btn-go-home" aria-label="Quay lại danh sách môn" title="Về trang chủ">←</button>
          <div class="brand-text">
            <h1 class="app-title">${escapeHtml(sub.icon || "📘")} ${escapeHtml(sub.title)}</h1>
            <p class="app-subtitle">${escapeHtml(sub.term || "Cuối kì 1")} • ${st.mcqTotal ? `${st.mcqTotal} câu TN` : `${st.total} thẻ`} • Đã thuộc ${st.mastered}/${st.total}</p>
          </div>
        </div>
        <div class="header-actions">
          <button type="button" class="hdr-btn hdr-btn-ghost" id="btn-hdr-share">Chia sẻ</button>
          <button type="button" class="hdr-btn hdr-btn-amber" id="btn-hdr-reset">Làm lại</button>
        </div>
      </div>
      <div class="header-tabs-wrap">
        <nav class="tabs" id="tabs" aria-label="Chế độ học">
          ${tabs.map(t => `<button type="button" class="tab-btn ${activeTab === t.id && !examState ? "active" : ""}" data-tab="${t.id}">${escapeHtml(t.label)}</button>`).join("")}
        </nav>
      </div>
      <div class="header-progress"><div class="header-progress-fill" style="width:${pct}%"></div></div>
    `;
  }

  // Global search
  function runGlobalSearch(q) {
    const kw = q.trim().toLowerCase();
    if (kw.length < 2) return [];
    const hits = [];
    for (const sub of SUBJECTS) {
      for (const m of (sub.mcq || [])) {
        if ((m.question + " " + m.options.join(" ") + " " + (m.tip || "")).toLowerCase().includes(kw)) {
          hits.push({ subId: sub.id, subTitle: sub.title, tab: "mcq", qid: m.id, label: `Câu ${m.num} · TN`, text: m.question });
        }
      }
      for (const g of (sub.trueFalse || [])) {
        if ((g.title + " " + (g.quote || "") + " " + g.items.map(i => i.text).join(" ")).toLowerCase().includes(kw)) {
          hits.push({ subId: sub.id, subTitle: sub.title, tab: "tf", label: `Câu ${g.num} · Đ/S`, text: g.title });
        }
      }
      for (const s of (sub.shortAnswers || [])) {
        if (!s.missing && (s.question + " " + (s.answerPlain || "")).toLowerCase().includes(kw)) {
          hits.push({ subId: sub.id, subTitle: sub.title, tab: "essay", label: `Câu ${s.num} · Ngắn`, text: s.question });
        }
      }
      for (const e of (sub.essays || [])) {
        if ((e.question + " " + (e.shortPlain || "") + " " + (e.mnemonic || "")).toLowerCase().includes(kw)) {
          hits.push({ subId: sub.id, subTitle: sub.title, tab: "essay", label: `Câu ${e.num} · Tự luận`, text: e.question });
        }
      }
      for (const a of (sub.audioTopics || [])) {
        if ((a.title + " " + (a.prompt || "") + " " + (a.script || "")).toLowerCase().includes(kw)) {
          hits.push({ subId: sub.id, subTitle: sub.title, tab: "audio", label: "Nghe & Nói (MP3)", text: a.title });
        }
      }
      if (hits.length >= 25) break;
    }
    return hits.slice(0, 20);
  }

  function hexToRgb(hex) {
    const clean = String(hex || "").trim().replace(/^#/, "");
    const full = clean.length === 3 ? clean.split("").map(c => c + c).join("") : clean;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return "79, 70, 229";
    return `${parseInt(full.slice(0, 2), 16)}, ${parseInt(full.slice(2, 4), 16)}, ${parseInt(full.slice(4, 6), 16)}`;
  }

  // Home view
  function renderHome() {
    const activeIds = new Set(SUBJECTS.map(s => s.id));
    let totalAll = 0;
    let masteredAll = 0;
    let mcqAll = 0;
    let tfAll = 0;
    let esAll = 0;
    SUBJECTS.forEach(s => {
      const st = getSubjectStats(s);
      totalAll += st.total;
      masteredAll += st.mastered;
      mcqAll += st.mcqTotal;
      tfAll += st.tfTotal;
      esAll += st.esTotal;
    });
    const overallPct = totalAll ? Math.round((masteredAll / totalAll) * 100) : 0;
    const streak = state.streak && state.streak.count ? state.streak.count : 0;

    const activeCards = SUBJECTS.map((sub, i) => {
      const st = getSubjectStats(sub);
      const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
      const accent = sub.accent || "#4f46e5";
      const rgb = hexToRgb(accent);
      return `
        <button class="subject-card" data-open-sub="${escapeHtml(sub.id)}" style="--sub-accent:${escapeHtml(accent)}; --sub-rgb:${rgb}; --card-i:${i};">
          <div class="subject-card-top">
            <div class="subject-head-left">
              <div class="subject-icon">${escapeHtml(sub.icon || "📘")}</div>
              <div style="min-width:0;">
                <h3 class="subject-name">${escapeHtml(sub.title)}</h3>
                <p class="subject-desc">${escapeHtml(sub.term || "Đang ôn tập")}</p>
              </div>
            </div>
            <span class="badge subject-pct ${pct === 100 ? "badge-ok" : ""}">${pct}%</span>
          </div>
          <div class="subject-counts">
            ${st.audioTotal ? `<span class="mini-chip">🎧 ${st.audioTotal} MP3</span>` : ""}
            ${st.mcqTotal ? `<span class="mini-chip">${st.mcqTotal} TN</span>` : ""}
            ${st.tfTotal ? `<span class="mini-chip">${st.tfTotal} ý Đ/S</span>` : ""}
            ${st.saTotal ? `<span class="mini-chip">${st.saTotal} Ngắn</span>` : ""}
            ${st.esTotal ? `<span class="mini-chip">${st.esTotal} Tự luận</span>` : ""}
          </div>
          <div class="subject-foot">
            <div class="progress-track"><div class="progress-fill ${pct === 100 ? "done" : ""}" style="width:${pct}%"></div></div>
            <div class="subject-foot-meta">
              <span class="small-muted">Đã thuộc ${st.mastered}/${st.total} thẻ</span>
              <span class="subject-cta">Học ngay <span class="cta-arrow">→</span></span>
            </div>
          </div>
        </button>
      `;
    }).join("");

    const plannedCards = PLANNED.filter(p => !activeIds.has(p.id)).map((p, i) => {
      const accent = p.accent || "#64748b";
      const rgb = hexToRgb(accent);
      return `
      <button class="subject-card planned" data-planned="${escapeHtml(p.name)}" style="--sub-accent:${escapeHtml(accent)}; --sub-rgb:${rgb}; --card-i:${i};">
        <div class="subject-card-top">
          <div class="subject-head-left">
            <div class="subject-icon">${escapeHtml(p.icon)}</div>
            <div style="min-width:0;">
              <h3 class="subject-name">${escapeHtml(p.name)}</h3>
              <p class="subject-desc">${escapeHtml(p.desc)}</p>
            </div>
          </div>
          <span class="badge badge-muted">Chờ ảnh</span>
        </div>
        <div class="subject-foot-meta">
          <span class="small-muted">Gửi ảnh đề cương vào chat để thêm</span>
          <span class="subject-cta muted">Sắp có +</span>
        </div>
      </button>
    `;
    }).join("");

    const hits = runGlobalSearch(searchQuery);
    const searchResultsHtml = searchQuery.trim().length >= 2 ? `
      <div class="search-results">
        ${hits.length ? hits.map(h => `
          <button class="search-hit" data-hit-sub="${escapeHtml(h.subId)}" data-hit-tab="${escapeHtml(h.tab)}" data-hit-qid="${escapeHtml(h.qid || "")}">
            <div class="small-muted"><strong>${escapeHtml(h.subTitle)}</strong> · ${escapeHtml(h.label)}</div>
            <div>${escapeHtml(h.text)}</div>
          </button>
        `).join("") : `<div class="small-muted" style="padding:8px 10px;">Không tìm thấy câu nào khớp “${escapeHtml(searchQuery)}”.</div>`}
      </div>
    ` : "";

    return `
      <section class="hero">
        <div class="hero-top">
          <span class="hero-eyebrow">✨ Lớp 8 · Cuối kì 1</span>
          ${streak > 0 ? `<span class="hero-streak">🔥 Chuỗi ${streak} ngày</span>` : `<span class="hero-streak subtle">${SUBJECTS.length} môn đã sẵn sàng</span>`}
        </div>
        <h2>Ôn tập tổng hợp lớp 8</h2>
        <p>Chọn môn để luyện Flashcard 3D, Trắc nghiệm trộn, Đúng/Sai, Thi thử bấm giờ và Che từ khóa Tự luận.</p>
        <div class="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-val">${SUBJECTS.length}</div>
            <div class="hero-stat-lbl">Môn học</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${mcqAll}</div>
            <div class="hero-stat-lbl">Câu trắc nghiệm</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${tfAll + esAll}</div>
            <div class="hero-stat-lbl">Ý Đ/S &amp; Tự luận</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${overallPct}%</div>
            <div class="hero-stat-lbl">Đã thuộc (${masteredAll}/${totalAll})</div>
          </div>
        </div>
      </section>
      ${renderTempSavePill()}

      <div class="search-wrap">
        <svg class="search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7"></circle>
          <path d="m20 20-3.5-3.5"></path>
        </svg>
        <input class="search-input" id="global-search" type="search" placeholder="Tìm nhanh câu hỏi ở mọi môn (vd: Mê Công, Giêm Oát...)" value="${escapeHtml(searchQuery)}" />
        <button class="search-clear ${searchQuery ? "" : "hidden"}" id="btn-clear-search" aria-label="Xóa tìm kiếm">×</button>
      </div>
      <div id="search-results-slot">${searchResultsHtml}</div>

      <div class="section-heading">
        <h3 class="section-title">Môn đã sẵn sàng (${SUBJECTS.length})</h3>
        <button class="btn btn-sm btn-primary" id="btn-add-subject">+ Thêm môn mới</button>
      </div>
      <div class="subject-grid">${activeCards}</div>

      ${plannedCards ? `
        <div class="section-heading">
          <h3 class="section-title">Sẵn sàng mở rộng</h3>
        </div>
        <div class="subject-grid">${plannedCards}</div>
      ` : ""}

      <div class="card tool-card" style="margin-top:1.25rem;">
        <h3 class="section-title" style="margin-bottom:8px;">Công cụ &amp; Đưa web lên mạng</h3>
        <div class="tools-grid">
          <button class="btn btn-sm" id="btn-export">⬇ Sao lưu tiến độ</button>
          <button class="btn btn-sm" id="btn-import">⬆ Khôi phục tiến độ</button>
          <button class="btn btn-sm btn-primary" id="btn-deploy-guide">🌐 Cách đưa lên mạng</button>
        </div>
        <p class="small-muted" style="margin:8px 0 0;">Dùng sao lưu để mang tiến độ từ điện thoại sang máy tính hoặc link web mới.</p>
      </div>
    `;
  }

  // Subject views
  function renderOverview(sub) {
    const st = getSubjectStats(sub);
    const clustersHtml = (sub.clusters || []).map(cl => `
      <div class="cluster-box">
        <h4>${tagBadge(sub, cl.subject)} ${escapeHtml(cl.title)}</h4>
        <ul>${cl.items.map(it => `<li>${escapeHtml(it)}</li>`).join("")}</ul>
      </div>
    `).join("");

    return `
      ${sub.notice ? `<div class="notice">${sub.notice}</div>` : ""}
      ${renderTempSavePill()}

      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-num">${st.mastered}/${st.total}</div>
          <div class="stat-label">Thẻ đã thuộc</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${st.mcqRight}/${st.mcqDone || st.mcqTotal}</div>
          <div class="stat-label">Trắc nghiệm đúng</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${st.tfRight}/${st.tfTotal}</div>
          <div class="stat-label">Ý Đúng/Sai đạt</div>
        </div>
      </div>

      <div class="card">
        <h3 class="section-title" style="margin-bottom:6px;">Lộ trình học thuộc nhanh (3 bước)</h3>
        <div class="plan-step">
          <div class="step-num">1</div>
          <div><strong>Đọc cụm từ khóa (10 phút):</strong> Nắm các cụm kiến thức bên dưới để não tạo “móc treo” thay vì học rời rạc.</div>
        </div>
        <div class="plan-step">
          <div class="step-num">2</div>
          <div><strong>Lật Flashcard &amp; Quiz trộn (15 phút):</strong> Chỉ bấm “Đã thuộc” khi tự nhẩm ra trước khi lật; quét lại mục <em>Câu sai</em>.</div>
        </div>
        <div class="plan-step">
          <div class="step-num">3</div>
          <div><strong>Che từ khóa Tự luận &amp; Thi thử (10 phút):</strong> Nhớ công thức viết tắt, chạm mở từng ô từ khóa, rồi bấm Thi thử bấm giờ để chốt bài.</div>
        </div>
        <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
          ${st.audioTotal ? `<button class="btn btn-primary" data-jump="audio">🎧 Nghe &amp; Nói (${st.audioTotal} MP3)</button>` : ""}
          <button class="btn ${st.audioTotal ? "" : "btn-primary"}" data-jump="flashcards">Bắt đầu Flashcard</button>
          ${st.mcqTotal >= 4 ? `<button class="btn" id="btn-start-exam">⏱ Thi thử nhanh (${Math.min(10, st.mcqTotal)} câu)</button>` : ""}
        </div>
      </div>

      ${clustersHtml ? `
        <div class="card">
          <h3 class="section-title" style="margin-bottom:10px;">Bản đồ cụm từ khóa (Ôn siêu tốc)</h3>
          <div class="cluster-grid">${clustersHtml}</div>
        </div>
      ` : ""}

      <div class="card">
        <h3 class="section-title" style="margin-bottom:0.35rem;">Tiến độ môn này</h3>
        <p class="small-muted" style="margin:0 0 0.7rem;">Chỉ xóa tiến độ của riêng ${escapeHtml(sub.title)}, không ảnh hưởng môn khác.</p>
        <button type="button" class="btn btn-sm" id="btn-ask-reset">Đặt lại môn này</button>
      </div>
    `;
  }

  function getFilteredDeck(sub) {
    const st = getSubState(sub.id);
    const deck = buildDeck(sub);
    return deck.filter(c => {
      if (fcFilter === "unmastered") return !st.mastered[c.id];
      if (fcFilter === "essay") return c.kind === "essay" || c.kind === "sa";
      if (fcFilter.startsWith("tag:")) return c.subjectTag === fcFilter.slice(4);
      return true;
    });
  }

  function renderFlashcards(sub) {
    const st = getSubState(sub.id);
    const deck = buildDeck(sub);
    const filtered = getFilteredDeck(sub);
    const validSet = new Set(filtered.map(c => c.id));
    fcOrder = fcOrder.filter(id => validSet.has(id));
    if (fcOrder.length === 0 && filtered.length > 0) fcOrder = filtered.map(c => c.id);
    if (fcIndex >= fcOrder.length) fcIndex = 0;

    const masteredCount = deck.filter(c => st.mastered[c.id]).length;
    const tagEntries = Object.entries(sub.tags || {});
    const filterList = [
      ["all", `Tất cả (${deck.length})`],
      ["unmastered", `Chưa thuộc (${deck.length - masteredCount})`],
      ...tagEntries.map(([k, v]) => [`tag:${k}`, v.label]),
      ...(deck.some(c => c.kind === "essay" || c.kind === "sa") ? [["essay", "Ngắn & Tự luận"]] : [])
    ];
    const chips = filterList.map(([k, lbl]) =>
      `<button class="chip-btn ${fcFilter === k ? "active" : ""}" data-fc-filter="${escapeHtml(k)}">${escapeHtml(lbl)}</button>`
    ).join("");

    if (!fcOrder.length) {
      return `
        <div class="filter-strip" style="margin-bottom:0.85rem;">${chips}</div>
        <div class="card empty-state">
          <p style="font-size:16px; font-weight:700; color:var(--ok-fg);">Bạn đã thuộc hết nhóm thẻ này!</p>
          <button class="btn btn-primary" data-fc-filter="all">Xem lại toàn bộ</button>
        </div>
      `;
    }

    const card = deck.find(c => c.id === fcOrder[fcIndex]);
    const isMastered = !!st.mastered[card.id];

    return `
      <div class="filter-strip" style="margin-bottom:0.85rem;">
        ${chips}
        <button class="chip-btn" id="btn-fc-shuffle">Xáo trộn</button>
      </div>

      <div class="fc-meta">
        <span>Thẻ <strong>${fcIndex + 1}</strong> / ${fcOrder.length}</span>
        <span>${isMastered ? `<span class="badge badge-ok">Đã thuộc</span>` : `<span class="badge badge-warn">Đang học</span>`}</span>
      </div>

      <div class="fc-scene">
        <div class="fc-card ${fcFlipped ? "flipped" : ""}" id="fc-card">
          <div class="fc-face fc-front">
            <div class="fc-top">
              <span class="small-muted">${escapeHtml(card.label)}</span>
              ${tagBadge(sub, card.subjectTag)}
            </div>
            <div class="fc-q">${escapeHtml(card.front)}</div>
            <div class="fc-hint">Chạm vào thẻ (hoặc phím Space) để xem đáp án</div>
          </div>
          <div class="fc-face fc-back">
            <div class="fc-top">
              <span class="small-muted">Đáp án</span>
              ${tagBadge(sub, card.subjectTag)}
            </div>
            <div class="fc-ans">${escapeHtml(card.back)}</div>
            ${card.tip ? `<div class="fc-tip"><strong>Mẹo nhớ:</strong> ${escapeHtml(card.tip)}</div>` : ""}
            <div class="fc-hint" style="margin-top:8px;">Chạm để lật lại</div>
          </div>
        </div>
      </div>

      <div class="fc-actions">
        <button class="btn btn-err" id="btn-fc-again">Chưa thuộc (Lặp lại)</button>
        <button class="btn btn-ok" id="btn-fc-know">Đã thuộc</button>
      </div>

      <div class="fc-nav">
        <button class="btn" id="btn-fc-prev" ${fcOrder.length <= 1 ? "disabled" : ""}>← Thẻ trước</button>
        <button class="btn" id="btn-fc-flip">${fcFlipped ? "Xem câu hỏi" : "Lật đáp án"}</button>
        <button class="btn" id="btn-fc-next" ${fcOrder.length <= 1 ? "disabled" : ""}>Thẻ sau →</button>
      </div>
    `;
  }

  function getFilteredMcqIds(sub) {
    const st = getSubState(sub.id);
    const list = sub.mcq || [];
    if (quizFilter === "wrong") return list.filter(q => st.wrongMcq[q.id]).map(q => q.id);
    if (quizFilter.startsWith("tag:")) return list.filter(q => q.subject === quizFilter.slice(4)).map(q => q.id);
    return list.map(q => q.id);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderExam(sub) {
    const letters = ["A", "B", "C", "D", "E"];
    let answered = 0;
    let right = 0;
    let wrong = 0;
    examState.ids.forEach(id => {
      const qq = sub.mcq.find(x => x.id === id);
      const p = examState.answers[id];
      if (typeof p === "number") {
        answered++;
        if (p === qq.answer) right++;
        else wrong++;
      }
    });

    const sidebarHtml = `
      <aside class="quiz-aside">
        <div class="nav-card">
          <div class="nav-card-head">
            <h3>Danh sách câu hỏi</h3>
            <span>Bấm số để chuyển</span>
          </div>
          <div class="question-grid custom-scroll">
            ${examState.ids.map((id, i) => {
              const qq = sub.mcq.find(x => x.id === id);
              const p = examState.answers[id];
              let cls = "q-num-btn";
              if (!examState.finished && i === examState.index) cls += " current";
              else if (examState.finished) {
                if (typeof p === "number") cls += (p === qq.answer ? " right" : " wrong");
              } else if (typeof p === "number") {
                cls += " picked";
              }
              return `<button type="button" class="${cls}" data-ex-jump="${i}">${i + 1}</button>`;
            }).join("")}
          </div>
          <div class="nav-legend">
            ${examState.finished ? `
              <div class="legend-item"><span class="legend-dot dot-ok"></span> Đúng</div>
              <div class="legend-item"><span class="legend-dot dot-err"></span> Sai</div>
              <div class="legend-item"><span class="legend-dot dot-idle"></span> Bỏ trống</div>
            ` : `
              <div class="legend-item"><span class="legend-dot dot-cur"></span> Đang xem</div>
              <div class="legend-item"><span class="legend-dot" style="background:var(--indigo-100); border:1px solid var(--indigo-300);"></span> Đã chọn</div>
              <div class="legend-item"><span class="legend-dot dot-idle"></span> Chưa làm</div>
            `}
          </div>
          ${examState.finished ? `
            <button type="button" class="btn btn-dark" style="margin-top:1rem;" id="btn-exit-exam">Quay lại ôn tập</button>
          ` : `
            <button type="button" class="btn btn-dark" style="margin-top:1rem;" id="btn-ex-submit-now">Nộp bài &amp; Xem điểm</button>
          `}
        </div>
      </aside>
    `;

    if (examState.finished) {
      const reviewRows = examState.ids.map((id, i) => {
        const q = sub.mcq.find(x => x.id === id);
        const picked = examState.answers[id];
        const ok = picked === q.answer;
        return `
          <div class="tf-row" style="border-color:${ok ? "var(--ok-border)" : "var(--err-border)"};">
            <div class="small-muted"><strong>Câu ${i + 1}</strong> (Đề cương: Câu ${escapeHtml(q.num)})</div>
            <div style="font-weight:600; color:var(--text-strong); margin:3px 0;">${escapeHtml(q.question)}</div>
            <div class="small-muted" style="color:${ok ? "var(--ok-strong)" : "var(--err-strong)"};">
              ${ok ? `✅ Bạn chọn ${letters[picked]} — Chính xác!` : `❌ Bạn chọn ${typeof picked === "number" ? letters[picked] : "bỏ trống"} • Đáp án đúng: <strong>${letters[q.answer]}. ${escapeHtml(q.options[q.answer])}</strong>`}
            </div>
          </div>
        `;
      }).join("");
      const score10 = ((right / examState.ids.length) * 10).toFixed(1);
      const emoji = Number(score10) >= 8.5 ? "🏆" : Number(score10) >= 6.5 ? "🎉" : "💪";
      return `
        <div class="quiz-layout">
          <section class="quiz-main">
            <div class="summary-card">
              <div class="summary-emoji">${emoji}</div>
              <h2>Hoàn thành bài thi thử!</h2>
              <p class="sum-sub">Còn lại ${formatTime(examState.secLeft)} • Kết quả lượt làm bài của bạn.</p>
              <div class="sum-grid">
                <div class="sum-box"><div class="sum-lbl">Điểm (thang 10)</div><div class="sum-val">${score10}</div></div>
                <div class="sum-box ok"><div class="sum-lbl">Số câu đúng</div><div class="sum-val">${right}</div></div>
                <div class="sum-box err"><div class="sum-lbl">Số câu sai</div><div class="sum-val">${wrong}</div></div>
              </div>
              <div class="sum-actions">
                <button type="button" class="btn btn-primary" id="btn-start-exam">Thi lại bộ mới</button>
                <button type="button" class="btn" id="btn-exit-exam">Xem lại ôn tập</button>
              </div>
            </div>
            <div class="card">
              <h3 class="section-title" style="margin-bottom:0.75rem;">Chi tiết bài làm</h3>
              ${reviewRows}
            </div>
          </section>
          ${sidebarHtml}
        </div>
      `;
    }

    const q = sub.mcq.find(x => x.id === examState.ids[examState.index]);
    const picked = examState.answers[q.id];
    const isLast = examState.index === examState.ids.length - 1;
    const topicLabel = q.topic || (sub.tags && sub.tags[q.subject] && sub.tags[q.subject].label) || "Thi thử";
    return `
      <div class="quiz-layout">
        <section class="quiz-main">
          <div class="stats-bar">
            <div class="stats-inline">
              <div><span class="lbl">Đã làm:</span><span class="val">${answered}/${examState.ids.length}</span></div>
              <div><span class="lbl">Còn lại:</span><span class="val">${examState.ids.length - answered}</span></div>
            </div>
            <div class="stats-bar-actions">
              <span class="timer-pill ${examState.secLeft <= 30 ? "danger" : ""}" id="exam-timer">⏱ ${formatTime(examState.secLeft)}</span>
              <button type="button" class="chip-btn" id="btn-exit-exam">Thoát</button>
            </div>
          </div>

          <div class="card">
            <div class="q-card-head">
              <span class="q-badge">Thi thử ${examState.index + 1} / ${examState.ids.length} (Đề cương: Câu ${escapeHtml(q.num)})</span>
              <span class="q-topic">${escapeHtml(topicLabel)}</span>
            </div>
            ${q.passage ? `<details class="passage-box"><summary>📖 Xem đoạn văn / bài đọc</summary><div class="passage-text">${escapeHtml(q.passage)}</div></details>` : ""}
            <h2 class="q-stem">${escapeHtml(q.question)}</h2>
            <div class="opt-list">
              ${q.options.map((opt, idx) => `
                <button type="button" class="opt-btn ${picked === idx ? "selected" : ""}" data-exam-opt="${idx}">
                  <span class="opt-letter">${letters[idx]}</span>
                  <span class="opt-text">${escapeHtml(opt)}</span>
                </button>
              `).join("")}
            </div>
            <div class="q-nav">
              <button type="button" class="btn" id="btn-ex-prev" ${examState.index <= 0 ? "disabled" : ""}>← Câu trước</button>
              ${isLast
                ? `<button type="button" class="btn btn-emerald" id="btn-ex-submit">Xem kết quả</button>`
                : `<button type="button" class="btn btn-primary" id="btn-ex-next">Câu tiếp →</button>`}
            </div>
          </div>
        </section>
        ${sidebarHtml}
      </div>
    `;
  }

  function renderMcq(sub) {
    if (examState && examState.subId === sub.id) return renderExam(sub);
    const st = getSubState(sub.id);
    const valid = new Set(getFilteredMcqIds(sub));
    quizOrder = quizOrder.filter(id => valid.has(id));
    if (quizOrder.length === 0 && valid.size > 0) quizOrder = getFilteredMcqIds(sub);
    if (quizIndex >= quizOrder.length) quizIndex = 0;

    const wrongCount = (sub.mcq || []).filter(q => st.wrongMcq[q.id]).length;
    const tagEntries = Object.entries(sub.tags || {});
    const filterList = [
      ["all", `Tất cả (${(sub.mcq || []).length})`],
      ["wrong", `Câu sai (${wrongCount})`],
      ...tagEntries.map(([k, v]) => [`tag:${k}`, v.label])
    ];
    const chips = filterList.map(([k, lbl]) =>
      `<button type="button" class="chip-btn ${quizFilter === k ? "active" : ""}" data-qz-filter="${escapeHtml(k)}">${escapeHtml(lbl)}</button>`
    ).join("");

    if (!quizOrder.length) {
      return `
        <div class="stats-bar" style="margin-bottom:1rem;">
          <div class="filter-strip">${chips}</div>
        </div>
        <div class="summary-card">
          <div class="summary-emoji">🎉</div>
          <h2>Không còn câu nào làm sai!</h2>
          <p class="sum-sub">Bạn đã xử lý xong toàn bộ câu sai của môn này.</p>
          <div class="sum-actions" style="margin-top:1.25rem;">
            <button type="button" class="btn btn-primary" data-qz-filter="all">Làm lại tất cả</button>
          </div>
        </div>
      `;
    }

    let answeredInSet = 0;
    let correctInSet = 0;
    let wrongInSet = 0;
    quizOrder.forEach(id => {
      const qq = sub.mcq.find(x => x.id === id);
      const p = st.mcqAnswers[id];
      if (typeof p === "number") {
        answeredInSet++;
        if (p === qq.answer) correctInSet++;
        else wrongInSet++;
      }
    });

    const letters = ["A", "B", "C", "D", "E"];
    const sidebarHtml = `
      <aside class="quiz-aside">
        <div class="nav-card">
          <div class="nav-card-head">
            <h3>Danh sách câu hỏi</h3>
            <span>Bấm số để chuyển</span>
          </div>
          <div class="question-grid custom-scroll">
            ${quizOrder.map((id, i) => {
              const qq = sub.mcq.find(x => x.id === id);
              const p = st.mcqAnswers[id];
              let cls = "q-num-btn";
              if (!quizSummaryOpen && i === quizIndex) cls += " current";
              else if (typeof p === "number") cls += (p === qq.answer ? " right" : " wrong");
              return `<button type="button" class="${cls}" data-qz-jump="${i}">${i + 1}</button>`;
            }).join("")}
          </div>
          <div class="nav-legend">
            <div class="legend-item"><span class="legend-dot dot-cur"></span> Đang xem</div>
            <div class="legend-item"><span class="legend-dot dot-ok"></span> Đúng</div>
            <div class="legend-item"><span class="legend-dot dot-err"></span> Sai</div>
            <div class="legend-item"><span class="legend-dot dot-idle"></span> Chưa làm</div>
          </div>
          <button type="button" class="btn btn-dark" style="margin-top:1rem;" id="btn-qz-summary">Nộp bài &amp; Xem điểm</button>
        </div>
      </aside>
    `;

    if (quizSummaryOpen) {
      const total = quizOrder.length;
      const score = total > 0 ? ((correctInSet / total) * 10).toFixed(1) : "0.0";
      const emoji = Number(score) >= 8.5 ? "🏆" : Number(score) >= 6.5 ? "🎉" : "💪";
      return `
        <div class="quiz-layout">
          <section class="quiz-main">
            <div class="stats-bar">
              <div class="stats-inline">
                <div><span class="lbl">Đã làm:</span><span class="val">${answeredInSet}/${total}</span></div>
                <div><span class="lbl">Đúng:</span><span class="val val-ok">${correctInSet}</span></div>
                <div><span class="lbl">Sai:</span><span class="val val-err">${wrongInSet}</span></div>
              </div>
              <div class="filter-strip">${chips}</div>
            </div>
            <div class="summary-card">
              <div class="summary-emoji">${emoji}</div>
              <h2>Hoàn thành bài ôn tập!</h2>
              <p class="sum-sub">Dưới đây là kết quả lượt làm bài của bạn.</p>
              <div class="sum-grid">
                <div class="sum-box"><div class="sum-lbl">Điểm (thang 10)</div><div class="sum-val">${score}</div></div>
                <div class="sum-box ok"><div class="sum-lbl">Số câu đúng</div><div class="sum-val">${correctInSet}</div></div>
                <div class="sum-box err"><div class="sum-lbl">Số câu sai</div><div class="sum-val">${wrongInSet}</div></div>
              </div>
              <div class="sum-actions">
                <button type="button" class="btn btn-primary" id="btn-qz-clear">Làm lại toàn bộ ${total} câu</button>
                ${wrongCount > 0 ? `<button type="button" class="btn btn-amber" id="btn-qz-retry-wrong">Chỉ làm lại câu sai (${wrongCount})</button>` : ""}
                <button type="button" class="btn" id="btn-qz-back">Xem lại bài làm</button>
              </div>
            </div>
          </section>
          ${sidebarHtml}
        </div>
      `;
    }

    const q = sub.mcq.find(x => x.id === quizOrder[quizIndex]);
    const picked = st.mcqAnswers[q.id];
    const hasPicked = typeof picked === "number";
    const isLast = quizIndex === quizOrder.length - 1;
    const topicLabel = q.topic || (sub.tags && sub.tags[q.subject] && sub.tags[q.subject].label) || "Trắc nghiệm";

    const optsHtml = q.options.map((opt, idx) => {
      let cls = "opt-btn";
      if (hasPicked) {
        if (idx === q.answer) cls += " correct";
        else if (idx === picked && picked !== q.answer) cls += " wrong";
        else cls += " dimmed";
      }
      return `
        <button type="button" class="${cls}" data-opt-idx="${idx}">
          <span class="opt-letter">${letters[idx]}</span>
          <span class="opt-text">${escapeHtml(opt)}</span>
        </button>
      `;
    }).join("");

    return `
      <div class="quiz-layout">
        <section class="quiz-main">
          <div class="stats-bar">
            <div class="stats-inline">
              <div><span class="lbl">Đã làm:</span><span class="val">${answeredInSet}/${quizOrder.length}</span></div>
              <div><span class="lbl">Đúng:</span><span class="val val-ok">${correctInSet}</span></div>
              <div><span class="lbl">Sai:</span><span class="val val-err">${wrongInSet}</span></div>
            </div>
            <div class="stats-bar-actions">
              <button type="button" class="chip-btn ${quizShuffled ? "chip-toggle-on" : ""}" id="btn-qz-shuffle">Xáo trộn: ${quizShuffled ? "Bật" : "Tắt"}</button>
              ${(sub.mcq || []).length >= 4 ? `<button type="button" class="chip-btn" id="btn-start-exam">⏱ Thi thử</button>` : ""}
            </div>
          </div>

          <div class="filter-strip">${chips}</div>

          <div class="card">
            <div class="q-card-head">
              <span class="q-badge">Câu ${quizIndex + 1} / ${quizOrder.length} (Đề cương: Câu ${escapeHtml(q.num)})</span>
              <span class="q-topic">${escapeHtml(topicLabel)}</span>
            </div>
            ${q.passage ? `<details class="passage-box" open><summary>📖 Đoạn văn / bài đọc (chạm để thu gọn)</summary><div class="passage-text">${escapeHtml(q.passage)}</div></details>` : ""}
            <h2 class="q-stem">${escapeHtml(q.question)}</h2>
            <div class="opt-list">${optsHtml}</div>
            ${hasPicked ? `
              <div class="explain-box ${picked === q.answer ? "ok" : "err"}">
                <div class="explain-title">${picked === q.answer ? "✅ Chính xác!" : `❌ Chưa đúng. Đáp án đúng là ${letters[q.answer]}.`}</div>
                <div>${escapeHtml(q.tip || "")}</div>
              </div>
            ` : ""}
            <div class="q-nav">
              <button type="button" class="btn" id="btn-qz-prev" ${quizIndex <= 0 ? "disabled" : ""}>← Câu trước</button>
              ${isLast
                ? `<button type="button" class="btn btn-emerald" id="btn-qz-summary-last">Xem kết quả</button>`
                : `<button type="button" class="btn btn-primary" id="btn-qz-next">Câu tiếp →</button>`}
            </div>
          </div>
        </section>
        ${sidebarHtml}
      </div>
    `;
  }

  function renderTrueFalse(sub) {
    const st = getSubState(sub.id);
    return (sub.trueFalse || []).map(group => {
      const done = group.items.filter(it => typeof st.tfAnswers[`${group.id}_${it.k}`] === "boolean").length;
      const right = group.items.filter(it => st.tfAnswers[`${group.id}_${it.k}`] === it.ans).length;

      const rowsHtml = group.items.map(it => {
        const key = `${group.id}_${it.k}`;
        const picked = st.tfAnswers[key];
        const answered = typeof picked === "boolean";
        const isCorrect = answered && picked === it.ans;
        const dCls = answered && picked === true ? (it.ans === true ? "picked-ok" : "picked-err") : "";
        const sCls = answered && picked === false ? (it.ans === false ? "picked-ok" : "picked-err") : "";

        return `
          <div class="tf-row">
            <div class="tf-row-top">
              <div class="tf-text"><strong>${escapeHtml(it.k)})</strong> ${escapeHtml(it.text)}</div>
              <div class="tf-btns">
                <button class="tf-btn ${dCls}" data-tf-key="${escapeHtml(key)}" data-tf-val="true" aria-label="Đúng">Đ</button>
                <button class="tf-btn ${sCls}" data-tf-key="${escapeHtml(key)}" data-tf-val="false" aria-label="Sai">S</button>
              </div>
            </div>
            ${answered ? `<div class="tf-note ${isCorrect ? "ok" : "err"}">${isCorrect ? "✓ Đúng!" : `✗ Đáp án: ${it.ans ? "Đúng" : "Sai"}.`} ${escapeHtml(it.why || "")}</div>` : ""}
          </div>
        `;
      }).join("");

      return `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <div>${tagBadge(sub, group.subject)} <strong style="margin-left:6px;">${escapeHtml(group.title)}</strong></div>
            <span class="small-muted">Đúng: <strong>${right}</strong>/${done || group.items.length}</span>
          </div>
          ${group.quote ? `<div class="tf-quote">${escapeHtml(group.quote)}</div>` : ""}
          ${group.note ? `<p class="small-muted" style="margin:0 0 8px;">⚠ ${escapeHtml(group.note)}</p>` : ""}
          ${rowsHtml}
          <button class="btn btn-sm" data-tf-reset="${escapeHtml(group.id)}">Làm lại câu ${group.num}</button>
        </div>
      `;
    }).join("");
  }

  function renderShortAndEssay(sub) {
    const st = getSubState(sub.id);
    const shortList = sub.shortAnswers || [];
    const essayList = sub.essays || [];

    const saHtml = shortList.map(sa => {
      const done = !!st.mastered[sa.id];
      return `
        <div class="sa-item">
          <div class="sa-head">
            <p class="sa-q">Câu ${sa.num}: ${escapeHtml(sa.question)}</p>
            ${tagBadge(sub, sa.subject)}
          </div>
          ${sa.blurNote ? `<div class="small-muted" style="margin-top:3px;">(Khôi phục từ ảnh mờ — nên đối chiếu đề giấy)</div>` : ""}
          <p style="margin:8px 0 4px; font-size:14px;"><strong>Đáp án:</strong> ${sa.missing ? escapeHtml(sa.answerHtml) : renderClozeHtml(sa.answerHtml)}</p>
          ${sa.tip ? `<div class="small-muted">Mẹo: ${escapeHtml(sa.tip)}</div>` : ""}
          ${sa.missing ? "" : `
            <div class="essay-actions">
              <button class="btn btn-sm ${done ? "btn-ok" : ""}" data-toggle-master="${escapeHtml(sa.id)}">${done ? "✓ Đã thuộc" : "Đánh dấu đã thuộc"}</button>
            </div>
          `}
        </div>
      `;
    }).join("");

    const esHtml = essayList.map(es => {
      const done = !!st.mastered[es.id];
      return `
        <div class="card">
          <div class="sa-head">
            <div>
              ${tagBadge(sub, es.subject)}
              <span class="small-muted" style="margin-left:6px;">Câu ${es.num}${es.pts ? ` (${escapeHtml(es.pts)})` : ""}</span>
            </div>
            ${done ? `<span class="badge badge-ok">Đã thuộc</span>` : ""}
          </div>
          <p class="sa-q" style="margin-top:6px;">${escapeHtml(es.question)}</p>
          ${es.blurNote ? `<div class="small-muted" style="margin-top:3px;">(Khôi phục từ ảnh mờ — nên đối chiếu đề giấy)</div>` : ""}
          ${es.mnemonic ? `<div class="fc-tip" style="margin-top:8px;"><strong>Khung nhớ nhanh:</strong> ${escapeHtml(es.mnemonic)}</div>` : ""}
          <ul class="essay-list">${(es.bullets || []).map(b => `<li>${renderClozeHtml(b)}</li>`).join("")}</ul>
          <div class="essay-actions">
            <button class="btn btn-sm ${done ? "btn-ok" : "btn-primary"}" data-toggle-master="${escapeHtml(es.id)}">${done ? "✓ Đã thuộc" : "Đánh dấu đã thuộc"}</button>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="card" style="padding:10px 12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="small-muted">Chạm vào từng ô xanh mờ để tự kiểm tra từ khóa!</span>
          <button class="btn btn-sm btn-primary" id="btn-toggle-cloze">${clozeHidden ? "Hiện hết từ khóa" : "Che hết để tự nhẩm"}</button>
        </div>
      </div>
      ${shortList.length ? `<div class="card"><h3 class="section-title" style="margin-bottom:10px;">Trả lời ngắn</h3>${saHtml}</div>` : ""}
      ${essayList.length ? `<h3 class="section-title" style="padding:0 2px 8px;">Tự luận</h3>${esHtml}` : ""}
    `;
  }

  function renderAudioTopics(sub) {
    const st = getSubState(sub.id);
    const list = sub.audioTopics || [];
    const cardsHtml = list.map(a => {
      const done = !!st.mastered[a.id];
      return `
        <div class="card" data-audio-card="${escapeHtml(a.id)}">
          <div class="sa-head">
            <div>
              ${tagBadge(sub, a.subject)}
              <strong style="margin-left:6px;">${escapeHtml(a.title)}</strong>
            </div>
            ${done ? `<span class="badge badge-ok">Đã thuộc</span>` : ""}
          </div>
          ${a.prompt ? `<p class="small-muted" style="margin:6px 0 0;">${escapeHtml(a.prompt)}</p>` : ""}

          <div class="audio-player-wrap">
            <audio controls preload="none" src="${escapeHtml(a.audioSrc)}" id="aud-${escapeHtml(a.id)}">
              Trình duyệt không hỗ trợ phát MP3.
            </audio>
            <div class="speed-row">
              <span class="small-muted">Tốc độ:</span>
              <button type="button" class="speed-btn" data-speed="0.75" data-aud="aud-${escapeHtml(a.id)}">0.75×</button>
              <button type="button" class="speed-btn active" data-speed="1" data-aud="aud-${escapeHtml(a.id)}">1×</button>
              <button type="button" class="speed-btn" data-speed="1.25" data-aud="aud-${escapeHtml(a.id)}">1.25×</button>
            </div>
          </div>

          <div class="script-box">${renderClozeHtml(a.script || "")}</div>

          ${(a.qa || []).length ? `
            <details class="qa-details">
              <summary>💬 Câu hỏi phỏng vấn Part 1 &amp; Part 3 (${a.qa.length} câu)</summary>
              ${a.qa.map(item => `
                <div class="qa-item">
                  <div class="qa-q">${escapeHtml(item.part)}: ${escapeHtml(item.q)}</div>
                  <div class="qa-a">→ ${escapeHtml(item.a)}</div>
                </div>
              `).join("")}
            </details>
          ` : ""}

          <div class="essay-actions">
            <button class="btn btn-sm ${done ? "btn-ok" : "btn-primary"}" data-toggle-master="${escapeHtml(a.id)}">${done ? "✓ Đã thuộc" : "Đánh dấu đã thuộc"}</button>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="card" style="padding:10px 12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="small-muted">Mẹo: Bật 0.75× vừa nghe vừa nhìn, sau đó che từ khóa để tự nói theo audio!</span>
          <button class="btn btn-sm btn-primary" id="btn-toggle-cloze">${clozeHidden ? "Hiện hết từ khóa" : "Che hết để nhẩm"}</button>
        </div>
      </div>
      ${cardsHtml}
    `;
  }

  let lastViewKey = "";

  function animateViewChange(content, key) {
    if (key === lastViewKey) return;
    lastViewKey = key;
    content.classList.remove("view-enter");
    void content.offsetWidth;
    content.classList.add("view-enter");
  }

  function render() {
    renderHeader();
    const content = document.getElementById("app-content");
    const sub = getCurrentSubject();
    if (!sub) {
      content.innerHTML = renderHome();
      animateViewChange(content, "home");
      const sInput = document.getElementById("global-search");
      if (sInput && document.activeElement !== sInput && searchQuery) {
        // leave unfocused unless user typed
      }
      return;
    }
    if (examState && examState.subId === sub.id) {
      content.innerHTML = renderExam(sub);
      animateViewChange(content, `exam:${sub.id}:${examState.finished ? "done" : "live"}`);
      if (sub.hasMath) typesetMath(content);
      return;
    }
    if (activeTab === "overview") content.innerHTML = renderOverview(sub);
    else if (activeTab === "audio") content.innerHTML = renderAudioTopics(sub);
    else if (activeTab === "flashcards") content.innerHTML = renderFlashcards(sub);
    else if (activeTab === "mcq") content.innerHTML = renderMcq(sub);
    else if (activeTab === "tf") content.innerHTML = renderTrueFalse(sub);
    else if (activeTab === "essay") content.innerHTML = renderShortAndEssay(sub);
    animateViewChange(content, `${sub.id}:${activeTab}`);
    if (sub.hasMath) typesetMath(content);
  }

  function startExam(sub) {
    stopExamTimer();
    const count = Math.min(10, (sub.mcq || []).length);
    const ids = shuffle(sub.mcq.map(q => q.id)).slice(0, count);
    examState = {
      subId: sub.id,
      ids,
      index: 0,
      answers: {},
      secLeft: count * 30,
      finished: false,
      timerId: setInterval(() => {
        if (!examState || examState.finished) return stopExamTimer();
        examState.secLeft--;
        const el = document.getElementById("exam-timer");
        if (el) {
          el.textContent = `⏱ ${formatTime(Math.max(0, examState.secLeft))}`;
          el.classList.toggle("danger", examState.secLeft <= 30);
        }
        if (examState.secLeft <= 0) submitExam();
      }, 1000)
    };
    render();
  }

  function submitExam() {
    const sub = getCurrentSubject();
    if (!examState || !sub) return;
    stopExamTimer();
    examState.finished = true;
    const st = getSubState(sub.id);
    for (const id of examState.ids) {
      const q = sub.mcq.find(x => x.id === id);
      const picked = examState.answers[id];
      if (typeof picked === "number") {
        st.mcqAnswers[id] = picked;
        if (picked === q.answer) {
          delete st.wrongMcq[id];
          st.mastered[id] = true;
          clearReminder(sub.id, id);
        } else {
          st.wrongMcq[id] = true;
          delete st.mastered[id];
          queueWrongReminder(sub, id, `Câu ${q.num}`, q.question, q.cue || q.options[q.answer]);
        }
      }
    }
    saveState(true);
    render();
    recordStudyAction("");
  }

  // Modal helpers
  function openAddSubjectModal(subjectName = "") {
    const promptText = subjectName
      ? `Thêm đề cương môn ${subjectName} từ các ảnh này vào web on-tap-8`
      : `Thêm đề cương môn [Tên môn] từ các ảnh này vào web on-tap-8`;
    openModal(subjectName ? `Thêm môn ${subjectName}` : "Thêm môn học mới", `
      <p style="margin-top:0; font-size:14px;">Chỉ cần làm 2 bước đơn giản:</p>
      <ol class="guide-list">
        <li>Chụp <strong>thẳng, đủ sáng, giữ chắc tay</strong> từng trang đề cương môn bạn muốn thêm (tránh bị cắt mép trên/dưới).</li>
        <li>Gửi ảnh vào chat kèm câu nhắn mẫu bên dưới — mình sẽ lọc sạch câu hỏi, kiểm tra đáp án và <strong>gộp thẳng thành môn mới trong web</strong>!</li>
      </ol>
      <textarea class="code-box" readonly style="min-height:66px;">${escapeHtml(promptText)}</textarea>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <button class="btn btn-primary btn-sm" id="btn-copy-prompt">Sao chép câu mẫu</button>
      </div>
      <p class="small-muted" style="margin:10px 0 0;">Dành cho máy tính: cấu trúc mỗi môn là 1 file độc lập trong thư mục <code>subjects/</code>.</p>
    `);
    document.getElementById("btn-copy-prompt").onclick = () => copyText(promptText, "Đã sao chép câu mẫu!");
  }

  function openDeployModal() {
    openModal("Đưa web lên mạng miễn phí", `
      <p style="margin-top:0; font-size:13.5px;">Toàn bộ web nằm trong thư mục <code>on-tap-8</code> (HTML/CSS/JS thuần, không cần build). Chọn 1 trong 2 cách miễn phí:</p>
      <h4 style="margin:8px 0 4px;">Cách 1: GitHub Pages (dễ nhất, link cố định)</h4>
      <ol class="guide-list">
        <li>Tạo tài khoản <strong>github.com</strong> → bấm <strong>New repository</strong> (đặt tên vd <code>on-tap-8</code>, chọn Public).</li>
        <li>Vào repo → <strong>Add file → Upload files</strong> → tải toàn bộ file trong <code>on-tap-8</code> (gồm cả thư mục <code>subjects/</code>) → bấm <strong>Commit changes</strong>.</li>
        <li>Vào <strong>Settings → Pages → Build and deployment</strong> → chọn nhánh <code>main</code>, thư mục <code>/ (root)</code> → <strong>Save</strong>.</li>
        <li>Chờ 1–2 phút là có link dạng <code>https://ten-ban.github.io/on-tap-8/</code> để mở trên mọi điện thoại &amp; bấm “Thêm vào màn hình chính”!</li>
      </ol>
      <h4 style="margin:10px 0 4px;">Cách 2: Vercel (nhanh, tự cập nhật)</h4>
      <ol class="guide-list">
        <li>Đưa thư mục lên GitHub như bước 1–2 ở trên.</li>
        <li>Đăng nhập <strong>vercel.com</strong> bằng GitHub → <strong>Add New Project</strong> → chọn repo <code>on-tap-8</code> → bấm <strong>Deploy</strong> (không cần chỉnh lệnh build).</li>
      </ol>
      <p class="small-muted" style="margin:8px 0 0;">Xem thêm hướng dẫn đầy đủ trong file <code>README.md</code> của thư mục dự án.</p>
    `);
  }

  function openExportModal() {
    const json = JSON.stringify(state, null, 2);
    openModal("Sao lưu tiến độ học", `
      <p style="margin-top:0; font-size:13.5px;">Tải file sao lưu hoặc sao chép đoạn mã bên dưới để cất giữ / chuyển sang thiết bị khác.</p>
      <textarea class="code-box" id="export-box" readonly>${escapeHtml(json)}</textarea>
      <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" id="btn-download-json">Tải file .json</button>
        <button class="btn btn-sm" id="btn-copy-json">Sao chép mã</button>
      </div>
    `);
    document.getElementById("btn-copy-json").onclick = () => copyText(json, "Đã sao chép tiến độ!");
    document.getElementById("btn-download-json").onclick = () => {
      try {
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `tien-do-on-tap-8-${todayStr()}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("Đã tải file sao lưu!");
      } catch (_) {
        showToast("Hãy bấm Sao chép mã để lưu thủ công");
      }
    };
  }

  function openImportModal() {
    openModal("Khôi phục tiến độ học", `
      <p style="margin-top:0; font-size:13.5px;">Chọn file <code>.json</code> đã sao lưu hoặc dán nội dung vào ô dưới đây.</p>
      <input type="file" id="import-file" accept=".json,application/json" style="margin-bottom:8px; width:100%;" />
      <textarea class="code-box" id="import-box" placeholder='{"subjects": {...}}'></textarea>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <button class="btn btn-primary btn-sm" id="btn-apply-import">Khôi phục ngay</button>
      </div>
    `);
    const fileInput = document.getElementById("import-file");
    fileInput.onchange = () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => { document.getElementById("import-box").value = String(reader.result || ""); };
      reader.readAsText(f);
    };
    document.getElementById("btn-apply-import").onclick = () => {
      try {
        const parsed = JSON.parse(document.getElementById("import-box").value.trim());
        if (!parsed || typeof parsed.subjects !== "object") throw new Error("bad");
        state = {
          subjects: parsed.subjects,
          streak: parsed.streak || { lastDate: "", count: 0 },
          reminders: (parsed.reminders && typeof parsed.reminders === "object") ? parsed.reminders : {},
          exitCount: 0
        };
        saveState(false);
        closeModal();
        render();
        showToast("Đã khôi phục tiến độ!");
      } catch (_) {
        showToast("Mã JSON chưa đúng định dạng");
      }
    };
  }

  function openResetModal() {
    const sub = getCurrentSubject();
    const desc = sub
      ? (activeTab === "mcq" && !examState
          ? `Toàn bộ đáp án đã chọn trong lượt trắc nghiệm môn <strong>${escapeHtml(sub.title)}</strong> sẽ được xóa để bạn luyện lại từ đầu.`
          : `Toàn bộ tiến độ đã lưu của môn <strong>${escapeHtml(sub.title)}</strong> sẽ được xóa để bạn luyện tập lại từ đầu.`)
      : `Toàn bộ tiến độ của tất cả ${SUBJECTS.length} môn sẽ được xóa để bắt đầu lại từ đầu.`;
    openModal("Bắt đầu lại từ đầu?", `
      <p style="margin:0; font-size:0.875rem; color:var(--text-muted);">${desc}</p>
      <div class="modal-actions">
        <button type="button" class="btn" id="btn-modal-cancel-reset">Hủy</button>
        <button type="button" class="btn btn-primary" id="btn-modal-confirm-reset">Làm lại ngay</button>
      </div>
    `);
    document.getElementById("btn-modal-cancel-reset").onclick = closeModal;
    document.getElementById("btn-modal-confirm-reset").onclick = () => {
      if (sub && activeTab === "mcq" && !examState) {
        const st = getSubState(sub.id);
        for (const id of quizOrder) delete st.mcqAnswers[id];
        quizSummaryOpen = false;
        quizIndex = 0;
        saveState(false);
        showToast("Đã làm mới lượt trắc nghiệm!");
      } else if (sub) {
        stopExamTimer();
        examState = null;
        state.subjects[sub.id] = defaultSubjectState();
        Object.keys(state.reminders || {}).forEach(k => {
          if (k.startsWith(`${sub.id}:`)) delete state.reminders[k];
        });
        if (!hasSavedProgress(state)) state.exitCount = 0;
        saveState(false);
        resetPerSubjectFilters(sub);
        showToast(`Đã làm lại môn ${sub.title}!`);
      } else {
        stopExamTimer();
        examState = null;
        clearStoredKeys();
        state = freshState();
        saveState(false);
        showToast("Đã xóa toàn bộ tiến độ!");
      }
      closeModal();
      render();
    };
  }

  // Event listeners
  document.getElementById("app-header").addEventListener("click", e => {
    if (e.target.closest("#btn-go-home")) {
      navigate(null);
      return;
    }
    if (e.target.closest("#btn-hdr-share")) {
      const shareUrl = location.href.startsWith("http") ? location.href : "https://nam38447.github.io/on-tap-8/";
      copyText(shareUrl, "Đã sao chép link chia sẻ!");
      return;
    }
    if (e.target.closest("#btn-hdr-reset")) {
      openResetModal();
      return;
    }
    const tabBtn = e.target.closest(".tab-btn");
    if (tabBtn) {
      stopExamTimer();
      examState = null;
      quizSummaryOpen = false;
      activeTab = tabBtn.dataset.tab;
      navigate(currentSubId, activeTab);
    }
  });

  document.getElementById("modal-root").addEventListener("click", e => {
    if (e.target.id === "modal-root" || e.target.closest("#modal-close")) closeModal();
  });

  document.getElementById("reminder-banner").addEventListener("click", () => {
    hideReminderBanner();
  });

  document.getElementById("app-content").addEventListener("input", e => {
    if (e.target.id === "global-search") {
      searchQuery = e.target.value;
      const clearBtn = document.getElementById("btn-clear-search");
      if (clearBtn) clearBtn.classList.toggle("hidden", !searchQuery);
      const slot = document.getElementById("search-results-slot");
      if (slot) {
        const hits = runGlobalSearch(searchQuery);
        slot.innerHTML = searchQuery.trim().length >= 2 ? `
          <div class="search-results">
            ${hits.length ? hits.map(h => `
              <button class="search-hit" data-hit-sub="${escapeHtml(h.subId)}" data-hit-tab="${escapeHtml(h.tab)}" data-hit-qid="${escapeHtml(h.qid || "")}">
                <div class="small-muted"><strong>${escapeHtml(h.subTitle)}</strong> · ${escapeHtml(h.label)}</div>
                <div>${escapeHtml(h.text)}</div>
              </button>
            `).join("") : `<div class="small-muted" style="padding:8px 10px;">Không tìm thấy câu nào khớp “${escapeHtml(searchQuery)}”.</div>`}
          </div>
        ` : "";
      }
    }
  });

  document.getElementById("app-content").addEventListener("click", e => {
    const t = e.target;
    const sub = getCurrentSubject();

    // Home actions
    if (t.id === "btn-clear-search") { searchQuery = ""; render(); return; }
    const openSubBtn = t.closest("[data-open-sub]");
    if (openSubBtn) { navigate(openSubBtn.dataset.openSub, "overview"); return; }
    const plannedBtn = t.closest("[data-planned]");
    if (plannedBtn) { openAddSubjectModal(plannedBtn.dataset.planned); return; }
    if (t.id === "btn-add-subject") { openAddSubjectModal(); return; }
    if (t.id === "btn-deploy-guide") { openDeployModal(); return; }
    if (t.id === "btn-export") { openExportModal(); return; }
    if (t.id === "btn-import") { openImportModal(); return; }
    const hitBtn = t.closest("[data-hit-sub]");
    if (hitBtn) {
      const targetSub = SUBJECTS.find(s => s.id === hitBtn.dataset.hitSub);
      const targetTab = hitBtn.dataset.hitTab;
      const qid = hitBtn.dataset.hitQid;
      navigate(targetSub.id, targetTab);
      if (qid && targetTab === "mcq") {
        quizFilter = "all";
        quizOrder = targetSub.mcq.map(q => q.id);
        const pos = quizOrder.indexOf(qid);
        if (pos >= 0) quizIndex = pos;
        render();
      }
      return;
    }

    if (!sub) return;
    const st = getSubState(sub.id);

    // Jump / Reset
    const jumpBtn = t.closest("[data-jump]");
    if (jumpBtn) { navigate(sub.id, jumpBtn.dataset.jump); return; }
    if (t.id === "btn-start-exam") { startExam(sub); return; }
    if (t.id === "btn-exit-exam") { stopExamTimer(); examState = null; render(); return; }
    if (t.id === "btn-ask-reset") { openResetModal(); return; }

    // Exam controls
    if (examState && examState.subId === sub.id) {
      const exJump = t.closest("[data-ex-jump]");
      if (exJump) {
        examState.index = Number(exJump.dataset.exJump);
        render();
        return;
      }
      const exOpt = t.closest("[data-exam-opt]");
      if (exOpt) {
        examState.answers[examState.ids[examState.index]] = Number(exOpt.dataset.examOpt);
        render();
        return;
      }
      if (t.id === "btn-ex-prev" && examState.index > 0) { examState.index--; render(); return; }
      if (t.id === "btn-ex-next" && examState.index < examState.ids.length - 1) { examState.index++; render(); return; }
      if (t.id === "btn-ex-submit" || t.id === "btn-ex-submit-now") { submitExam(); return; }
      return;
    }

    // Flashcards
    const fcFilterBtn = t.closest("[data-fc-filter]");
    if (fcFilterBtn) {
      fcFilter = fcFilterBtn.dataset.fcFilter;
      fcOrder = getFilteredDeck(sub).map(c => c.id);
      fcIndex = 0;
      fcFlipped = false;
      render();
      return;
    }
    if (t.id === "btn-fc-shuffle") {
      fcOrder = shuffle(getFilteredDeck(sub).map(c => c.id));
      fcIndex = 0;
      fcFlipped = false;
      render();
      showToast("Đã xáo trộn bộ thẻ");
      return;
    }
    if (t.closest("#fc-card") || t.id === "btn-fc-flip") {
      fcFlipped = !fcFlipped;
      const el = document.getElementById("fc-card");
      if (el) el.classList.toggle("flipped", fcFlipped);
      const b = document.getElementById("btn-fc-flip");
      if (b) b.textContent = fcFlipped ? "Xem câu hỏi" : "Lật đáp án";
      return;
    }
    if (t.id === "btn-fc-prev" && fcOrder.length > 1) {
      fcIndex = (fcIndex - 1 + fcOrder.length) % fcOrder.length;
      fcFlipped = false;
      render();
      recordStudyAction(fcOrder[fcIndex]);
      return;
    }
    if (t.id === "btn-fc-next" && fcOrder.length > 1) {
      fcIndex = (fcIndex + 1) % fcOrder.length;
      fcFlipped = false;
      render();
      recordStudyAction(fcOrder[fcIndex]);
      return;
    }
    if (t.id === "btn-fc-know" && fcOrder.length) {
      const id = fcOrder[fcIndex];
      st.mastered[id] = true;
      clearReminder(sub.id, id);
      saveState(true);
      if (fcFilter === "unmastered") {
        fcOrder.splice(fcIndex, 1);
        if (fcIndex >= fcOrder.length) fcIndex = 0;
      } else {
        fcIndex = (fcIndex + 1) % fcOrder.length;
      }
      fcFlipped = false;
      showToast("Đã đánh dấu thuộc ✓");
      render();
      recordStudyAction(fcOrder[fcIndex] || "");
      return;
    }
    if (t.id === "btn-fc-again" && fcOrder.length) {
      const id = fcOrder[fcIndex];
      const deckCard = buildDeck(sub).find(c => c.id === id);
      delete st.mastered[id];
      if (deckCard) queueWrongReminder(sub, id, deckCard.label.split("·")[0].trim(), deckCard.front, deckCard.back);
      saveState(true);
      if (fcOrder.length > 2) {
        const [cur] = fcOrder.splice(fcIndex, 1);
        fcOrder.splice(Math.min(fcIndex + 2, fcOrder.length), 0, cur);
        if (fcIndex >= fcOrder.length) fcIndex = 0;
      } else if (fcOrder.length === 2) {
        fcIndex = (fcIndex + 1) % 2;
      }
      fcFlipped = false;
      showToast("Sẽ lặp lại thẻ này sau 2 lượt");
      render();
      recordStudyAction(id);
      return;
    }

    // MCQ
    const qzFilterBtn = t.closest("[data-qz-filter]");
    if (qzFilterBtn) {
      quizFilter = qzFilterBtn.dataset.qzFilter;
      const baseIds = getFilteredMcqIds(sub);
      quizOrder = quizShuffled ? shuffle(baseIds) : baseIds;
      quizIndex = 0;
      quizSummaryOpen = false;
      render();
      return;
    }
    const qzJumpBtn = t.closest("[data-qz-jump]");
    if (qzJumpBtn) {
      quizIndex = Number(qzJumpBtn.dataset.qzJump);
      quizSummaryOpen = false;
      render();
      recordStudyAction(quizOrder[quizIndex]);
      return;
    }
    if (t.id === "btn-qz-shuffle") {
      quizShuffled = !quizShuffled;
      const baseIds = getFilteredMcqIds(sub);
      quizOrder = quizShuffled ? shuffle(baseIds) : baseIds;
      quizIndex = 0;
      quizSummaryOpen = false;
      render();
      showToast(quizShuffled ? "Đã bật xáo trộn câu hỏi!" : "Đã chuyển về thứ tự gốc");
      return;
    }
    if (t.id === "btn-qz-summary" || t.id === "btn-qz-summary-last") {
      quizSummaryOpen = true;
      render();
      return;
    }
    if (t.id === "btn-qz-back") {
      quizSummaryOpen = false;
      render();
      return;
    }
    if (t.id === "btn-qz-retry-wrong") {
      quizFilter = "wrong";
      const baseIds = getFilteredMcqIds(sub);
      for (const id of baseIds) delete st.mcqAnswers[id];
      quizOrder = quizShuffled ? shuffle(baseIds) : baseIds;
      quizIndex = 0;
      quizSummaryOpen = false;
      saveState(false);
      render();
      showToast("Đã lọc riêng các câu sai để làm lại!");
      return;
    }
    if (t.id === "btn-qz-clear") {
      for (const id of quizOrder) delete st.mcqAnswers[id];
      saveState(false);
      quizIndex = 0;
      quizSummaryOpen = false;
      render();
      showToast("Đã xóa đáp án lượt này");
      return;
    }
    const optBtn = t.closest("[data-opt-idx]");
    if (optBtn) {
      const q = sub.mcq.find(x => x.id === quizOrder[quizIndex]);
      if (typeof st.mcqAnswers[q.id] === "number") return;
      const idx = Number(optBtn.dataset.optIdx);
      st.mcqAnswers[q.id] = idx;
      if (idx === q.answer) {
        delete st.wrongMcq[q.id];
        st.mastered[q.id] = true;
        clearReminder(sub.id, q.id);
      } else {
        st.wrongMcq[q.id] = true;
        delete st.mastered[q.id];
        queueWrongReminder(sub, q.id, `Câu ${q.num}`, q.question, q.cue || q.options[q.answer]);
      }
      saveState(true);
      render();
      recordStudyAction(q.id);
      return;
    }
    if (t.id === "btn-qz-prev" && quizIndex > 0) { quizIndex--; render(); recordStudyAction(quizOrder[quizIndex]); return; }
    if (t.id === "btn-qz-next" && quizIndex < quizOrder.length - 1) { quizIndex++; render(); recordStudyAction(quizOrder[quizIndex]); return; }

    // True/False
    const tfBtn = t.closest("[data-tf-key]");
    if (tfBtn) {
      const tfKey = tfBtn.dataset.tfKey;
      const val = tfBtn.dataset.tfVal === "true";
      st.tfAnswers[tfKey] = val;
      for (const group of (sub.trueFalse || [])) {
        for (const it of group.items) {
          if (`${group.id}_${it.k}` === tfKey) {
            if (val === it.ans) {
              clearReminder(sub.id, tfKey);
            } else {
              const cue = `${it.ans ? "Đúng" : "Sai"}${it.why ? " — " + it.why.replace(/^(Đúng|Sai)\s*[—–-]?\s*/i, "") : ""}`;
              queueWrongReminder(sub, tfKey, `Câu ${group.num}${it.k}`, it.text, cue);
            }
          }
        }
      }
      saveState(true);
      render();
      recordStudyAction(tfKey);
      return;
    }
    const tfResetBtn = t.closest("[data-tf-reset]");
    if (tfResetBtn) {
      const gid = tfResetBtn.dataset.tfReset;
      Object.keys(st.tfAnswers).forEach(k => { if (k.startsWith(`${gid}_`)) delete st.tfAnswers[k]; });
      Object.keys(state.reminders || {}).forEach(k => { if (k.startsWith(`${sub.id}:${gid}_`)) delete state.reminders[k]; });
      saveState(false);
      render();
      return;
    }

    // Audio playback speed
    const speedBtn = t.closest(".speed-btn");
    if (speedBtn) {
      const audEl = document.getElementById(speedBtn.dataset.aud);
      if (audEl) {
        audEl.playbackRate = Number(speedBtn.dataset.speed) || 1;
        const row = speedBtn.closest(".speed-row");
        if (row) row.querySelectorAll(".speed-btn").forEach(b => b.classList.toggle("active", b === speedBtn));
        showToast(`Tốc độ phát: ${speedBtn.dataset.speed}×`);
      }
      return;
    }

    // Short & Essay cloze
    if (t.id === "btn-toggle-cloze") {
      clozeHidden = !clozeHidden;
      document.querySelectorAll(".cloze").forEach(el => el.classList.toggle("revealed", !clozeHidden));
      t.textContent = clozeHidden ? "Hiện hết từ khóa" : "Che hết để tự nhẩm";
      return;
    }
    const clozeEl = t.closest(".cloze");
    if (clozeEl) { clozeEl.classList.toggle("revealed"); return; }
    const masterBtn = t.closest("[data-toggle-master]");
    if (masterBtn) {
      const id = masterBtn.dataset.toggleMaster;
      if (st.mastered[id]) { delete st.mastered[id]; showToast("Đã bỏ đánh dấu"); }
      else { st.mastered[id] = true; clearReminder(sub.id, id); showToast("Đã đánh dấu thuộc ✓"); }
      saveState(true);
      render();
    }
  });

  // Keyboard shortcuts for desktop Flashcards
  window.addEventListener("keydown", e => {
    const sub = getCurrentSubject();
    if (!sub || activeTab !== "flashcards" || examState) return;
    if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    if (e.code === "Space") {
      e.preventDefault();
      document.getElementById("btn-fc-flip")?.click();
    } else if (e.key === "ArrowLeft") {
      document.getElementById("btn-fc-prev")?.click();
    } else if (e.key === "ArrowRight") {
      document.getElementById("btn-fc-next")?.click();
    } else if (e.key === "1") {
      document.getElementById("btn-fc-again")?.click();
    } else if (e.key === "2") {
      document.getElementById("btn-fc-know")?.click();
    }
  });

  window.addEventListener("hashchange", () => {
    stopExamTimer();
    examState = null;
    parseHash();
    render();
  });

  // Temporary persistence: count exits (max 3), wipe after exceeding limit
  function handleAppLeave() {
    if (countedAway || !hasSavedProgress(state)) return;
    countedAway = true;
    state.exitCount = (Number(state.exitCount) || 0) + 1;
    if (state.exitCount > MAX_EXITS) {
      clearStoredKeys();
      state = freshState();
      wipedOnReturn = true;
    } else {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(state));
      } catch (_) {}
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      handleAppLeave();
    } else {
      countedAway = false;
      if (wipedOnReturn) {
        wipedOnReturn = false;
        stopExamTimer();
        examState = null;
        hideReminderBanner();
        const curSub = getCurrentSubject();
        if (curSub) resetPerSubjectFilters(curSub);
        render();
        showToast("Đã thoát quá 3 lần — tự động làm mới kết quả!");
      } else {
        const pill = document.querySelector(".temp-save-pill");
        if (pill && hasSavedProgress(state)) {
          pill.outerHTML = renderTempSavePill();
        }
      }
    }
  });

  window.addEventListener("pagehide", handleAppLeave);
  window.addEventListener("pageshow", () => { countedAway = false; });

  // Gentle periodic check so missed questions occasionally pop up while reading
  setInterval(() => {
    maybeShowReminderBanner("", true);
  }, 15000);

  // Re-typeset MathJax once async script finishes loading
  window._onMathJaxReady = () => {
    const s = getCurrentSubject();
    if (s && s.hasMath) typesetMath(document.getElementById("app-content"));
  };

  // Boot
  parseHash();
  render();
  if (wipedOnBoot) {
    showToast("Đã thoát quá 3 lần — tự động làm mới kết quả!");
  }
})();
