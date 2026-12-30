(() => {
  const SUBJECTS = window.SUBJECTS || [];
  const STORE_KEY = "on_tap_8_hub_v1";
  const LEGACY_KEY = "on_tap_su_dia_8_v1";
  const THEME_KEY = "on_tap_8_theme_v1";
  const GOALS_KEY = "on_tap_8_goals_v1";
  const REMIND_KEY = "on_tap_8_schedule_v1";
  const PUSH_KEY = "on_tap_8_push_v1";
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

  function getThemePref() {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === "light" || t === "dark") return t;
    } catch (_) {}
    return "auto";
  }

  function applyThemePref(pref) {
    const root = document.documentElement;
    if (pref === "light" || pref === "dark") root.dataset.theme = pref;
    else delete root.dataset.theme;
    const mc = document.querySelector && document.querySelector('meta[name="theme-color"]');
    if (mc && mc.setAttribute) {
      mc.setAttribute("content", isDark() ? "#312e81" : "#4338ca");
    }
  }

  function cycleThemePref() {
    const order = ["auto", "light", "dark"];
    const next = order[(order.indexOf(getThemePref()) + 1) % order.length];
    try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    applyThemePref(next);
    const label = next === "light" ? "Sáng" : next === "dark" ? "Tối" : "Tự động";
    render();
    showToast(`Giao diện: ${label}`);
  }

  function themeBtnMeta(pref) {
    if (pref === "light") {
      return {
        title: "Nền Sáng (chạm đổi)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`
      };
    }
    if (pref === "dark") {
      return {
        title: "Nền Tối (chạm đổi)",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"/></svg>`
      };
    }
    return {
      title: "Nền Tự động (chạm đổi)",
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/></svg>`
    };
  }

  const isDark = () => {
    const t = document.documentElement && document.documentElement.dataset && document.documentElement.dataset.theme;
    if (t === "dark") return true;
    if (t === "light") return false;
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  };

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  const DEFAULT_EXAM_DATE = "2027-01-04";
  const EXAM_SCHEDULE_EARLY = "28/12 – 31/12/2026: GDTC, Nghệ thuật (Mĩ thuật, Âm nhạc), HĐTN, GDĐP & Tiếng Anh (Speaking).";
  const EXAM_SCHEDULE_HK1 = [
    {
      date: "2027-01-04",
      dayLabel: "Thứ Hai · 04/01",
      items: [
        { subId: null, name: "Ngữ văn", duration: 90, gather: "07:15", handOut: "07:25", time: "07:30 – 09:00" },
        { subId: "gdcd-8", name: "GDCD", duration: 45, gather: "09:15", handOut: "09:25", time: "09:30 – 10:15" }
      ]
    },
    {
      date: "2027-01-05",
      dayLabel: "Thứ Ba · 05/01",
      items: [
        { subId: "toan-8", name: "Toán", duration: 90, gather: "07:15", handOut: "07:25", time: "07:30 – 09:00" },
        { subId: "cong-nghe-8", name: "Công nghệ", duration: 45, gather: "09:15", handOut: "09:25", time: "09:30 – 10:15" }
      ]
    },
    {
      date: "2027-01-06",
      dayLabel: "Thứ Tư · 06/01",
      items: [
        { subId: "su-dia-8", name: "Lịch sử & Địa lí", duration: 60, gather: "07:15", handOut: "07:25", time: "07:30 – 08:30" },
        { subId: "tin-hoc-8", name: "Tin học", duration: 45, gather: "08:45", handOut: "08:55", time: "09:00 – 09:45" }
      ]
    },
    {
      date: "2027-01-07",
      dayLabel: "Thứ Năm · 07/01",
      items: [
        { subId: "khtn-8", name: "Khoa học tự nhiên", duration: 60, gather: "07:15", handOut: "07:25", time: "07:30 – 08:30" },
        { subId: "tieng-anh-8", name: "Tiếng Anh", duration: 60, gather: "08:45", handOut: "08:55", time: "09:00 – 10:00" }
      ]
    }
  ];

  function getSubjectExamInfo(subId) {
    if (!subId) return null;
    for (const day of EXAM_SCHEDULE_HK1) {
      for (const it of day.items) {
        if (it.subId === subId) {
          const cd = getExamCountdownInfo(day.date);
          return { date: day.date, dayLabel: day.dayLabel, ...it, diffDays: cd ? cd.diffDays : null, fmtDate: cd ? cd.fmt : day.date };
        }
      }
    }
    return null;
  }

  function loadGoals() {
    const today = todayStr();
    const base = { examDate: DEFAULT_EXAM_DATE, dailyGoal: 20, daily: { date: today, count: 0 } };
    try {
      const raw = localStorage.getItem(GOALS_KEY);
      if (!raw) return base;
      const p = JSON.parse(raw);
      if (!p || typeof p !== "object") return base;
      const daily = (p.daily && p.daily.date === today) ? { date: today, count: Number(p.daily.count) || 0 } : { date: today, count: 0 };
      const goal = [10, 20, 30, 50].includes(Number(p.dailyGoal)) ? Number(p.dailyGoal) : 20;
      const examDate = /^\d{4}-\d{2}-\d{2}$/.test(String(p.examDate || "")) ? String(p.examDate) : DEFAULT_EXAM_DATE;
      return { examDate, dailyGoal: goal, daily };
    } catch (_) {
      return base;
    }
  }

  let goals = loadGoals();

  function saveGoals() {
    try { localStorage.setItem(GOALS_KEY, JSON.stringify(goals)); } catch (_) {}
  }

  function bumpDailyGoal(n = 1) {
    const today = todayStr();
    if (!goals.daily || goals.daily.date !== today) goals.daily = { date: today, count: 0 };
    const prev = goals.daily.count;
    goals.daily.count += Math.max(0, Number(n) || 0);
    saveGoals();
    if (prev < goals.dailyGoal && goals.daily.count >= goals.dailyGoal) {
      showToast(`🎉 Đạt mục tiêu hôm nay (${goals.dailyGoal} câu)! Tuyệt vời!`);
      launchConfetti();
    }
  }

  function getExamCountdownInfo(dateStr) {
    if (!dateStr) return null;
    const parts = dateStr.split("-").map(Number);
    if (parts.length !== 3) return null;
    const target = new Date(parts[0], parts[1] - 1, parts[2]);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round((target.getTime() - today.getTime()) / 86400000);
    const fmt = `${String(parts[2]).padStart(2, "0")}/${String(parts[1]).padStart(2, "0")}/${parts[0]}`;
    return { diffDays, fmt };
  }

  function openGoalModal() {
    const presets = [10, 20, 30, 50];
    openModal("🎯 Ngày thi HK1 & Mục tiêu ngày", `
      <div style="display:flex; flex-direction:column; gap:0.85rem;">
        <div>
          <label for="goal-date-input" style="display:block; font-size:0.85rem; font-weight:700; color:var(--text-strong); margin-bottom:0.35rem;">Ngày thi dự kiến</label>
          <input type="date" id="goal-date-input" class="goal-date-input" value="${escapeHtml(goals.examDate || "")}" />
        </div>
        <div>
          <div style="font-size:0.85rem; font-weight:700; color:var(--text-strong); margin-bottom:0.35rem;">Mục tiêu câu mỗi ngày</div>
          <div class="filter-strip" id="goal-preset-strip">
            ${presets.map(n => `<button type="button" class="chip-btn ${goals.dailyGoal === n ? "active" : ""}" data-goal-preset="${n}">${n} câu/ngày</button>`).join("")}
          </div>
        </div>
        <div class="modal-actions">
          ${goals.examDate ? `<button type="button" class="btn" id="btn-goal-clear-date">Xóa ngày thi</button>` : ""}
          <button type="button" class="btn" id="btn-goal-cancel">Đóng</button>
          <button type="button" class="btn btn-primary" id="btn-goal-save">Lưu cài đặt</button>
        </div>
      </div>
    `);
    let chosenGoal = goals.dailyGoal;
    document.getElementById("goal-preset-strip").onclick = ev => {
      const b = ev.target.closest("[data-goal-preset]");
      if (!b) return;
      chosenGoal = Number(b.dataset.goalPreset);
      document.querySelectorAll("#goal-preset-strip .chip-btn").forEach(x => x.classList.toggle("active", x === b));
    };
    const clearBtn = document.getElementById("btn-goal-clear-date");
    if (clearBtn) {
      clearBtn.onclick = () => {
        goals.examDate = "";
        goals.dailyGoal = chosenGoal;
        saveGoals();
        closeModal();
        render();
        showToast("Đã xóa ngày thi");
      };
    }
    document.getElementById("btn-goal-cancel").onclick = closeModal;
    document.getElementById("btn-goal-save").onclick = () => {
      const val = document.getElementById("goal-date-input").value || "";
      goals.examDate = /^\d{4}-\d{2}-\d{2}$/.test(val) ? val : "";
      goals.dailyGoal = chosenGoal;
      saveGoals();
      closeModal();
      render();
      showToast("Đã lưu mục tiêu ôn tập!");
    };
  }

  function defaultSubjectState() {
    return { mastered: {}, wrongMcq: {}, mcqAnswers: {}, tfAnswers: {}, bookmarks: {}, examHistory: [] };
  }

  function freshState() {
    return { subjects: {}, streak: { lastDate: "", count: 0 }, reminders: {}, exitCount: 0, lastStudy: null };
  }

  function touchLastStudy(subId, tab) {
    if (!subId) return;
    state.lastStudy = { subId, tab: tab || "overview", ts: Date.now() };
  }

  function applySubjectAccent(sub) {
    const st = document.documentElement && document.documentElement.style;
    if (!st || !st.setProperty) return;
    const accent = (sub && sub.accent) ? sub.accent : "#4f46e5";
    st.setProperty("--cur-accent", accent);
    st.setProperty("--cur-rgb", hexToRgb(accent));
  }

  function ringSvg(pct, size = 46, stroke = 4.5, color = "var(--sub-accent)", innerHtml = null) {
    const p = Math.max(0, Math.min(100, Number(pct) || 0));
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - p / 100);
    const body = innerHtml !== null ? innerHtml : `<span style="font-size:${Math.round(size * 0.25)}px;">${Math.round(p)}%</span>`;
    return `<span class="ring-wrap" style="width:${size}px;height:${size}px;">
      <svg class="ring-svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
        <circle class="ring-bg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"></circle>
        <circle class="ring-fg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" stroke="${color}" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"></circle>
      </svg>
      <span class="ring-txt">${body}</span>
    </span>`;
  }

  function launchConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.getElementById("confetti-layer");
    if (!layer) return;
    layer.innerHTML = "";
    const colors = ["#4f46e5", "#10b981", "#fbbf24", "#f43f5e", "#38bdf8", "#a855f7"];
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      const left = Math.random() * 100;
      const delay = Math.random() * 0.45;
      const dur = 1.8 + Math.random() * 0.9;
      const drift = (Math.random() - 0.5) * 140;
      const rot = (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 360);
      piece.style.cssText = `left:${left.toFixed(1)}%;background:${colors[i % colors.length]};--delay:${delay.toFixed(2)}s;--dur:${dur.toFixed(2)}s;--drift:${drift.toFixed(0)}px;--rot:${rot.toFixed(0)}deg;`;
      layer.appendChild(piece);
    }
    clearTimeout(launchConfetti._t);
    launchConfetti._t = setTimeout(() => { layer.innerHTML = ""; }, 3200);
  }

  function renderScoreSummary(scoreNum, total, right, wrong, subTitle, subText, actionsHtml) {
    const scoreStr = Number(scoreNum).toFixed(1);
    const pct = total > 0 ? (right / total) * 100 : 0;
    const skipped = Math.max(0, total - right - wrong);
    const skipPct = total > 0 ? (skipped / total) * 100 : 0;
    const errPct = total > 0 ? (wrong / total) * 100 : 0;
    const ringColor = Number(scoreNum) >= 8 ? "#10b981" : Number(scoreNum) >= 6.5 ? "#6366f1" : "#f59e0b";
    const emoji = Number(scoreNum) >= 8.5 ? "🏆" : Number(scoreNum) >= 6.5 ? "🎉" : "💪";
    const cheer = Number(scoreNum) >= 8.5
      ? "Xuất sắc quá! Giữ vững phong độ này nhé!"
      : Number(scoreNum) >= 6.5
        ? "Khá tốt! Xem lại vài câu sai là lên điểm cao ngay!"
        : "Cố lên! Bấm ‘Chỉ làm lại câu sai’ để nắm chắc bài hơn.";
    const gauge = ringSvg(pct, 120, 10, ringColor, `<span class="score-big">${scoreStr}</span><span class="score-denom">/ 10 điểm</span>`);
    return `
      <div class="summary-card">
        <div class="score-gauge-wrap">
          ${gauge}
          <span class="score-gauge-emoji" aria-hidden="true">${emoji}</span>
        </div>
        <h2>${subTitle}</h2>
        <p class="sum-sub">${subText || cheer}</p>
        <div class="sum-grid">
          <div class="sum-box"><div class="sum-lbl">Độ chính xác</div><div class="sum-val">${Math.round(pct)}%</div></div>
          <div class="sum-box ok"><div class="sum-lbl">Số câu đúng</div><div class="sum-val">${right}</div></div>
          <div class="sum-box err"><div class="sum-lbl">Số câu sai</div><div class="sum-val">${wrong}</div></div>
        </div>
        <div class="acc-bar-wrap">
          <div class="acc-bar">
            <div class="acc-seg-ok" style="width:${pct.toFixed(1)}%"></div>
            <div class="acc-seg-skip" style="width:${skipPct.toFixed(1)}%"></div>
            <div class="acc-seg-err" style="width:${errPct.toFixed(1)}%"></div>
          </div>
          <div class="acc-meta">
            <span>Đúng ${right}</span>
            ${skipped > 0 ? `<span>Bỏ trống ${skipped}</span>` : ""}
            <span>Sai ${wrong}</span>
          </div>
        </div>
        <div class="sum-actions">${actionsHtml}</div>
      </div>
    `;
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
      if (Object.keys(sub.bookmarks || {}).length > 0) return true;
      if (Array.isArray(sub.examHistory) && sub.examHistory.length > 0) return true;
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
    const wt = (sub.writingTopics || []).map(w => ({
      id: w.id,
      kind: "essay",
      label: `Writing · ${w.title}`,
      subjectTag: w.subject,
      front: w.prompt || w.title,
      back: w.sampleText || "",
      tip: w.mnemonic ? `Khung nhớ nhanh: ${w.mnemonic}` : ""
    }));
    return [...mcq, ...sa, ...es, ...wt, ...aud];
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
  let fcMode = "flip"; // "flip" | "match"
  let tfFilter = "all"; // "all" | "todo"
  let essayFilter = "all"; // "all" | "unmastered" | "mastered"

  const MATCH_BEST_KEY = "on_tap_8_match_best_v1";
  let matchBest = (() => {
    try { return JSON.parse(localStorage.getItem(MATCH_BEST_KEY) || "{}") || {}; } catch (_) { return {}; }
  })();
  let matchGame = null; // { subId, tiles, matchedIds, selectedIdx, wrongPair, moves, startMs, endMs, timerId, totalPairs }

  function stopMatchTimer() {
    if (matchGame && matchGame.timerId) {
      clearInterval(matchGame.timerId);
      matchGame.timerId = null;
    }
  }

  function startMatchGame(sub) {
    stopMatchTimer();
    const deck = getFilteredDeck(sub);
    const pool = deck.length >= 2 ? deck : buildDeck(sub);
    // Prefer crisp short cards for fast matching
    const sorted = pool.slice().sort((a, b) => {
      const la = (a.front || "").length + (a.back || "").length;
      const lb = (b.front || "").length + (b.back || "").length;
      return (la < 240 ? 0 : 1) - (lb < 240 ? 0 : 1);
    });
    const chosen = shuffle(sorted.slice(0, Math.min(sorted.length, 24))).slice(0, Math.min(6, sorted.length));
    const tiles = [];
    chosen.forEach(c => {
      tiles.push({ pairId: c.id, kind: "q", text: shortText(c.front, 96) });
      tiles.push({ pairId: c.id, kind: "a", text: shortText(c.back, 90) });
    });
    matchGame = {
      subId: sub.id,
      tiles: shuffle(tiles),
      matchedIds: {},
      selectedIdx: null,
      wrongPair: [],
      moves: 0,
      startMs: Date.now(),
      endMs: 0,
      totalPairs: chosen.length,
      timerId: setInterval(() => {
        if (!matchGame || matchGame.endMs) return stopMatchTimer();
        const el = document.getElementById("match-clock");
        if (el) el.textContent = formatTime(Math.floor((Date.now() - matchGame.startMs) / 1000));
      }, 1000)
    };
  }

  let quizFilter = "all";
  let quizOrder = [];
  let quizOptOrders = {};
  let quizIndex = 0;
  let quizShuffled = false;
  let quizSummaryOpen = false;

  const EXAM_DEFAULTS = {
    "cong-nghe-8":  { count: 28, minutes: 45, presets: [15, 28, 40] },
    "toan-8":       { count: 20, minutes: 90, presets: [12, 20, 30] },
    "su-dia-8":     { count: 24, minutes: 60, presets: [12, 18, 24] },
    "tin-hoc-8":    { count: 24, minutes: 45, presets: [12, 18, 24] },
    "khtn-8":       { count: 28, minutes: 60, presets: [15, 28, 40] },
    "tieng-anh-8":  { count: 32, minutes: 60, presets: [20, 32, 40] },
    "gdcd-8":       { count: 28, minutes: 45, presets: [15, 28, 40] }
  };
  let examSetupBySub = {};
  let examState = null; // { subId, ids, optOrders, index, answers, totalSec, secLeft, elapsedSec, untimed, finished, timerId }
  let clozeHidden = true;
  let confirmReset = false;
  let pendingQuizPreset = null; // { subId, filter?, qid? }

  // ==================== STUDY REMINDERS & ICS CALENDAR EXPORT ====================
  const REMINDER_PRESETS = [
    "Không học đi, coi TikTok hoài à? 👀",
    "Đề cương không tự học thuộc đâu nha! Ôn 15 phút thôi 😤",
    "Đối thủ đang cày đề kia, còn bạn đang lướt gì đó? 🔥",
    "Làm 10 câu trắc nghiệm rồi chơi tiếp cũng chưa muộn mà 😎",
    "Ngày thi không chờ ai đâu! Vào quét lại mấy câu sai nào ⚡",
    "Còn nhớ công thức không hay bay mất hết rồi? Check liền 🧠",
    "1 lượt Flashcard 5 phút trước khi ngủ là sáng mai nhớ dai! 🌙",
    "Uống ngụm nước rồi vô ôn bài nhẹ nhàng nha 💧"
  ];
  const DAY_META = [
    { d: 1, lbl: "T2", ics: "MO" },
    { d: 2, lbl: "T3", ics: "TU" },
    { d: 3, lbl: "T4", ics: "WE" },
    { d: 4, lbl: "T5", ics: "TH" },
    { d: 5, lbl: "T6", ics: "FR" },
    { d: 6, lbl: "T7", ics: "SA" },
    { d: 0, lbl: "CN", ics: "SU" }
  ];

  function loadReminders() {
    try {
      const raw = localStorage.getItem(REMIND_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.filter(x => x && typeof x === "object" && /^\d{2}:\d{2}$/.test(String(x.time || ""))) : [];
    } catch (_) {
      return [];
    }
  }

  let studyReminders = loadReminders();
  let remDraft = {
    time: "19:30",
    days: [1, 2, 3, 4, 5, 6, 0],
    subId: "",
    message: REMINDER_PRESETS[0],
    nagEnabled: false,
    nagIntervalMin: 2,
    nagMaxCount: 5
  };

  const NAG_PREFIXES = [
    "Vẫn chưa chịu học hả? ",
    "Lần nhắc này gắt hơn nha! ",
    "Alo alo, đề cương đang đợi kìa! ",
    "Đừng lướt nữa, vô ôn 5 phút đi! ",
    "Điện thoại giận luôn rồi đó 😤 "
  ];

  // Custom notification sound state (Android internal file OR browser IndexedDB)
  const SFX_DB_NAME = "on_tap_8_sfx_db";
  let customSoundName = "";
  let customSoundBlobUrl = "";
  let activeBrowserNag = null; // { remId, title, msg, subId, intervalMin, maxCount, step, nextAtMs }

  function openSfxDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") return reject(new Error("no idb"));
      const req = indexedDB.open(SFX_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("sounds")) db.createObjectStore("sounds");
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function loadCustomSoundMeta() {
    if (isNativeAndroid()) {
      try {
        customSoundName = (typeof window.AndroidNotify.getSoundName === "function" ? window.AndroidNotify.getSoundName() : "") || "";
      } catch (_) {}
      return;
    }
    openSfxDb()
      .then(db => new Promise(resolve => {
        const tx = db.transaction("sounds", "readonly");
        const req = tx.objectStore("sounds").get("custom_ringtone");
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      }))
      .then(rec => {
        if (rec && rec.blob) {
          if (customSoundBlobUrl) { try { URL.revokeObjectURL(customSoundBlobUrl); } catch (_) {} }
          customSoundBlobUrl = URL.createObjectURL(rec.blob);
          customSoundName = rec.name || "Nhạc chuông tự thêm";
          if (remindersMode) render();
        }
      })
      .catch(() => {});
  }

  function saveBrowserCustomSound(file) {
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      showToast("File âm thanh vượt quá 15MB — chọn file ngắn hơn nhé!");
      return;
    }
    const name = file.name || "Nhạc chuông tự thêm";
    openSfxDb()
      .then(db => new Promise((resolve, reject) => {
        const tx = db.transaction("sounds", "readwrite");
        tx.objectStore("sounds").put({ name, blob: file }, "custom_ringtone");
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      }))
      .then(() => {
        if (customSoundBlobUrl) { try { URL.revokeObjectURL(customSoundBlobUrl); } catch (_) {} }
        customSoundBlobUrl = URL.createObjectURL(file);
        customSoundName = name;
        render();
        showToast(`Đã lưu nhạc chuông: ${name}`);
      })
      .catch(() => showToast("Không lưu được file âm thanh trên trình duyệt này"));
  }

  function clearCustomSoundPref() {
    if (isNativeAndroid() && typeof window.AndroidNotify.clearSound === "function") {
      try { window.AndroidNotify.clearSound(); } catch (_) {}
      customSoundName = "";
      render();
      showToast("Đã chuyển về chuông mặc định");
      return;
    }
    if (customSoundBlobUrl) { try { URL.revokeObjectURL(customSoundBlobUrl); } catch (_) {} }
    customSoundBlobUrl = "";
    customSoundName = "";
    openSfxDb()
      .then(db => new Promise(resolve => {
        const tx = db.transaction("sounds", "readwrite");
        tx.objectStore("sounds").delete("custom_ringtone");
        tx.oncomplete = () => resolve();
      }))
      .catch(() => {});
    render();
    showToast("Đã chuyển về chuông mặc định");
  }

  function playBrowserCustomSound() {
    if (!customSoundBlobUrl) return;
    try {
      const a = new Audio(customSoundBlobUrl);
      a.volume = 0.9;
      a.play().catch(() => {});
      setTimeout(() => { try { a.pause(); a.currentTime = 0; } catch (_) {} }, 18000);
    } catch (_) {}
  }

  window._onAndroidSoundPicked = name => {
    customSoundName = String(name || "");
    render();
  };

  function ackAllNags(silent = true) {
    const hadLocal = !!activeBrowserNag;
    activeBrowserNag = null;
    if (isNativeAndroid() && typeof window.AndroidNotify.stopNag === "function") {
      try { window.AndroidNotify.stopNag(); } catch (_) {}
    }
    if (pushCfg.enabled && pushCfg.workerUrl) {
      fetch(`${pushCfg.workerUrl}/ack`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deviceId: pushCfg.deviceId })
      }).catch(() => {});
    }
    if (!silent) {
      showToast("Đã tắt thông báo làm phiền! Học tốt nhé 💪");
      render();
    } else if (hadLocal && remindersMode) {
      render();
    }
  }

  function checkOnlineWebUpdate() {
    showToast("Đang kiểm tra bản mới online...");
    const doneReload = () => {
      try {
        const sep = location.search ? "&" : "?";
        location.replace(`${location.pathname}${location.search}${sep}u=${Date.now()}${location.hash}`);
      } catch (_) {
        location.reload();
      }
    };
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
      navigator.serviceWorker.getRegistration()
        .then(reg => (reg ? reg.update().then(() => reg) : null))
        .then(() => {
          showToast("Đã cập nhật bản mới nhất — đang tải lại!");
          setTimeout(doneReload, 500);
        })
        .catch(() => doneReload());
    } else {
      doneReload();
    }
  }

  function isNativeAndroid() {
    return !!(window.AndroidNotify && typeof window.AndroidNotify.isNative === "function" && window.AndroidNotify.isNative());
  }

  function loadPushCfg() {
    try {
      const raw = localStorage.getItem(PUSH_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === "object") {
          return {
            workerUrl: String(p.workerUrl || "").replace(/\/+$/, ""),
            deviceId: String(p.deviceId || `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`),
            enabled: !!p.enabled,
            subscription: p.subscription || null
          };
        }
      }
    } catch (_) {}
    return {
      workerUrl: "",
      deviceId: `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
      enabled: false,
      subscription: null
    };
  }

  let pushCfg = loadPushCfg();

  function savePushCfg() {
    try { localStorage.setItem(PUSH_KEY, JSON.stringify(pushCfg)); } catch (_) {}
  }

  function urlBase64ToUint8Array(base64String) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const rawData = atob(base64);
    const out = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; i++) out[i] = rawData.charCodeAt(i);
    return out;
  }

  function buildSyncPayloadReminders() {
    return studyReminders.map(r => {
      const subObj = r.subId ? SUBJECTS.find(s => s.id === r.subId) : null;
      return {
        id: r.id,
        time: r.time,
        days: Array.isArray(r.days) ? r.days : [1, 2, 3, 4, 5, 6, 0],
        subId: r.subId || "",
        title: subObj ? `Nhắc học ${subObj.title} 🔔` : "Nhắc học lớp 8 🔔",
        message: r.message || REMINDER_PRESETS[0],
        url: getReminderTargetUrl(r.subId || ""),
        enabled: !!r.enabled,
        nagEnabled: !!r.nagEnabled,
        nagIntervalMin: Math.max(1, Math.min(30, Number(r.nagIntervalMin) || 2)),
        nagMaxCount: Math.max(1, Math.min(30, Number(r.nagMaxCount) || 5)),
        lastFired: r.lastFiredDate || ""
      };
    });
  }

  function syncNativeAndroidReminders() {
    if (!isNativeAndroid() || typeof window.AndroidNotify.syncReminders !== "function") return;
    try { window.AndroidNotify.syncReminders(JSON.stringify(buildSyncPayloadReminders())); } catch (_) {}
  }

  function syncWebPushReminders(silent = true) {
    if (!pushCfg.enabled || !pushCfg.workerUrl || !pushCfg.subscription) return Promise.resolve(false);
    return fetch(`${pushCfg.workerUrl}/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        deviceId: pushCfg.deviceId,
        tzOffsetMin: new Date().getTimezoneOffset(),
        subscription: pushCfg.subscription,
        reminders: buildSyncPayloadReminders()
      })
    })
      .then(r => r.json())
      .then(d => {
        if (!silent) showToast(d && d.ok ? "Đã đồng bộ lịch nhắc lên Cloudflare Push ✓" : "Đồng bộ thất bại — kiểm tra URL Worker!");
        return !!(d && d.ok);
      })
      .catch(() => {
        if (!silent) showToast("Không kết nối được Worker — kiểm tra lại URL!");
        return false;
      });
  }

  function enableWebPush() {
    const cleanUrl = String(pushCfg.workerUrl || "").trim().replace(/\/+$/, "");
    if (!/^https?:\/\/.+/.test(cleanUrl)) {
      showToast("Nhập URL Cloudflare Worker trước (vd: https://on-tap-8-push.xxx.workers.dev)");
      return;
    }
    pushCfg.workerUrl = cleanUrl;
    savePushCfg();
    if (!("serviceWorker" in navigator) || typeof Notification === "undefined" || !("PushManager" in window)) {
      showToast("Trình duyệt này chưa hỗ trợ Web Push (iPhone cần Thêm vào Màn hình chính trước!)");
      return;
    }
    Notification.requestPermission().then(perm => {
      if (perm !== "granted") {
        showToast("Bạn chưa cấp quyền thông báo!");
        render();
        return;
      }
      return fetch(`${cleanUrl}/vapid-public-key`)
        .then(r => r.json())
        .then(d => {
          if (!d || !d.publicKey) throw new Error("Worker thiếu VAPID_PUBLIC_KEY");
          return navigator.serviceWorker.ready.then(reg =>
            reg.pushManager.getSubscription().then(existing =>
              existing || reg.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(d.publicKey)
              })
            )
          );
        })
        .then(subObj => {
          pushCfg.subscription = subObj.toJSON ? subObj.toJSON() : subObj;
          pushCfg.enabled = true;
          savePushCfg();
          return syncWebPushReminders(true);
        })
        .then(ok => {
          render();
          showToast(ok ? "🎉 Đã bật Push đóng web thành công!" : "Đã lưu đăng ký nhưng chưa sync được Worker.");
        });
    }).catch(err => {
      showToast(`Lỗi bật Push: ${(err && err.message) || "kiểm tra Worker URL"}`);
    });
  }

  function sendTestWebPush() {
    if (!pushCfg.enabled || !pushCfg.workerUrl || !pushCfg.subscription) {
      showToast("Hãy bật Push đóng web trước nhé!");
      return;
    }
    const msg = String(remDraft.message || "").trim() || REMINDER_PRESETS[0];
    fetch(`${pushCfg.workerUrl}/test`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subscription: pushCfg.subscription,
        title: "Nhắc học lớp 8 🔔",
        body: msg,
        url: getReminderTargetUrl(remDraft.subId || "")
      })
    })
      .then(r => r.json())
      .then(d => showToast(d && d.ok ? "Đã gửi Push thử — kiểm tra thanh thông báo điện thoại!" : `Gửi thất bại (${(d && (d.status || d.error)) || "lỗi"})`))
      .catch(() => showToast("Không gọi được Worker /test"));
  }

  function disableWebPush() {
    const oldUrl = pushCfg.workerUrl;
    const oldId = pushCfg.deviceId;
    pushCfg.enabled = false;
    pushCfg.subscription = null;
    savePushCfg();
    if (oldUrl) {
      fetch(`${oldUrl}/delete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deviceId: oldId })
      }).catch(() => {});
    }
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      navigator.serviceWorker.ready.then(reg => reg.pushManager.getSubscription()).then(s => { if (s) s.unsubscribe(); }).catch(() => {});
    }
    render();
    showToast("Đã tắt Push đóng web");
  }

  function saveReminders() {
    try { localStorage.setItem(REMIND_KEY, JSON.stringify(studyReminders)); } catch (_) {}
    syncNativeAndroidReminders();
    syncWebPushReminders(true);
  }

  function formatDaysLabel(days) {
    const arr = Array.isArray(days) ? days : [];
    if (arr.length === 7) return "Mỗi ngày";
    const sorted = DAY_META.filter(m => arr.includes(m.d));
    if (sorted.length === 5 && !arr.includes(0) && !arr.includes(6)) return "T2–T6";
    if (sorted.length === 2 && arr.includes(0) && arr.includes(6)) return "Cuối tuần";
    return sorted.map(m => m.lbl).join(", ") || "Chưa chọn ngày";
  }

  function getBaseWebUrl() {
    if (location.protocol && location.protocol.startsWith("http")) {
      return `${location.origin}${location.pathname}`;
    }
    return "https://nam38447.github.io/on-tap-8/";
  }

  function getReminderTargetUrl(subId) {
    const base = getBaseWebUrl();
    return subId ? `${base}#/${subId}/overview` : `${base}#/`;
  }

  function escapeIcs(s) {
    return String(s || "")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }

  function pad2(n) { return String(n).padStart(2, "0"); }

  function buildIcsCalendar(list) {
    const now = new Date();
    const dtStamp = `${now.getUTCFullYear()}${pad2(now.getUTCMonth() + 1)}${pad2(now.getUTCDate())}T${pad2(now.getUTCHours())}${pad2(now.getUTCMinutes())}${pad2(now.getUTCSeconds())}Z`;
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//OnTap8//StudyReminder//VI",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-CALNAME:Nhắc học lớp 8"
    ];
    list.forEach(rem => {
      const [hh, mm] = String(rem.time || "19:30").split(":").map(Number);
      const validDays = (Array.isArray(rem.days) && rem.days.length) ? rem.days : [1, 2, 3, 4, 5, 6, 0];
      // Pick the nearest matching date from today forward
      const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh || 19, mm || 30, 0);
      for (let i = 0; i < 8; i++) {
        const cand = new Date(start.getTime() + i * 86400000);
        if (validDays.includes(cand.getDay()) && cand.getTime() > now.getTime() - 60000) {
          start.setTime(cand.getTime());
          break;
        }
      }
      const end = new Date(start.getTime() + 15 * 60000);
      const dtStart = `${start.getFullYear()}${pad2(start.getMonth() + 1)}${pad2(start.getDate())}T${pad2(start.getHours())}${pad2(start.getMinutes())}00`;
      const dtEnd = `${end.getFullYear()}${pad2(end.getMonth() + 1)}${pad2(end.getDate())}T${pad2(end.getHours())}${pad2(end.getMinutes())}00`;
      const rrule = validDays.length === 7
        ? "RRULE:FREQ=DAILY"
        : `RRULE:FREQ=WEEKLY;BYDAY=${DAY_META.filter(m => validDays.includes(m.d)).map(m => m.ics).join(",")}`;
      const subObj = rem.subId ? SUBJECTS.find(s => s.id === rem.subId) : null;
      const targetUrl = getReminderTargetUrl(rem.subId);
      const desc = `Nhắc học Ôn tập tổng hợp lớp 8${subObj ? ` — Môn ${subObj.title}` : ""}\nMở ôn ngay: ${targetUrl}`;
      lines.push(
        "BEGIN:VEVENT",
        `UID:${rem.id}@on-tap-8.local`,
        `DTSTAMP:${dtStamp}`,
        `DTSTART:${dtStart}`,
        `DTEND:${dtEnd}`,
        rrule,
        `SUMMARY:${escapeIcs(rem.message || REMINDER_PRESETS[0])}`,
        `DESCRIPTION:${escapeIcs(desc)}`,
        `URL:${targetUrl}`,
        "BEGIN:VALARM",
        "TRIGGER:-PT0M",
        "ACTION:DISPLAY",
        `DESCRIPTION:${escapeIcs(rem.message || REMINDER_PRESETS[0])}`,
        "END:VALARM",
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR", "");
    return lines.join("\r\n");
  }

  function downloadIcsReminders(list, filename = "nhac-hoc-lop-8.ics") {
    if (!list || !list.length) { showToast("Chưa có lịch nhắc nào để xuất!"); return; }
    const content = buildIcsCalendar(list);
    try {
      const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast("Đã tải file .ics! Mở file để thêm vào Lịch điện thoại 📅");
    } catch (_) {
      showToast("Trình duyệt không hỗ trợ tải file — thử sao chép nội dung!");
    }
  }

  function getNotifPerm() {
    if (typeof Notification === "undefined") return "unsupported";
    return Notification.permission || "default";
  }

  function fireSystemNotification(title, body, subId = "", isNag = false) {
    if (isNativeAndroid() && typeof window.AndroidNotify.testNotification === "function") {
      try { window.AndroidNotify.testNotification(title, body, subId || ""); } catch (_) {}
      showToast(`🔔 ${body}`);
      return;
    }
    const targetUrl = getReminderTargetUrl(subId);
    showToast(`🔔 ${body}`);
    playBrowserCustomSound();
    if (getNotifPerm() !== "granted") return;
    const opts = {
      body,
      icon: "icon.svg",
      badge: "icon.svg",
      tag: isNag ? `on-tap-8-nag-${Date.now()}` : "on-tap-8-schedule",
      renotify: true,
      vibrate: isNag ? [260, 110, 260, 110, 260] : [220, 120, 220],
      data: { url: targetUrl }
    };
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      navigator.serviceWorker.ready
        .then(reg => reg.showNotification(title, opts))
        .catch(() => { try { new Notification(title, { body, icon: "icon.svg" }); } catch (_) {} });
    } else {
      try { new Notification(title, { body, icon: "icon.svg" }); } catch (_) {}
    }
  }

  function requestNotifPermission() {
    if (typeof Notification === "undefined") {
      showToast("Trình duyệt này chưa hỗ trợ Notification API — hãy dùng Xuất Lịch (.ics)!");
      return;
    }
    try {
      Notification.requestPermission().then(res => {
        if (res === "granted") {
          showToast("Đã bật thông báo trình duyệt! 🔔");
          fireSystemNotification("Ôn tập lớp 8 🔔", "Thông báo đã sẵn sàng! (Nhớ xuất thêm file .ics để báo cả khi đóng web)");
        } else if (res === "denied") {
          showToast("Bạn đã chặn quyền thông báo — vẫn dùng Xuất Lịch (.ics) ngon lành!");
        }
        render();
      }).catch(() => {});
    } catch (_) {}
  }

  function checkStudyReminders() {
    const nowMs = Date.now();
    if (activeBrowserNag && nowMs >= activeBrowserNag.nextAtMs) {
      const n = activeBrowserNag;
      const step = n.step;
      const dispTitle = `[Lần ${step + 1}] ${n.title}`;
      const dispBody = `${NAG_PREFIXES[step % NAG_PREFIXES.length]}${n.msg}`;
      fireSystemNotification(dispTitle, dispBody, n.subId || "", true);
      if (step + 1 < n.maxCount) {
        n.step = step + 1;
        n.nextAtMs = nowMs + n.intervalMin * 60000;
      } else {
        activeBrowserNag = null;
      }
      if (remindersMode) render();
    }
    if (!studyReminders.length) return;
    const now = new Date();
    const hhmm = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
    const day = now.getDay();
    const today = todayStr();
    let changed = false;
    studyReminders.forEach(rem => {
      if (!rem.enabled) return;
      if (rem.time !== hhmm) return;
      if (!Array.isArray(rem.days) || !rem.days.includes(day)) return;
      if (rem.lastFiredDate === today) return;
      rem.lastFiredDate = today;
      changed = true;
      const subObj = rem.subId ? SUBJECTS.find(s => s.id === rem.subId) : null;
      const title = subObj ? `Nhắc học ${subObj.title} 🔔` : "Nhắc học lớp 8 🔔";
      const msg = rem.message || REMINDER_PRESETS[0];
      fireSystemNotification(title, msg, rem.subId || "", !!rem.nagEnabled);
      if (rem.nagEnabled && !isNativeAndroid()) {
        const intervalMin = Math.max(1, Math.min(30, Number(rem.nagIntervalMin) || 2));
        const maxCount = Math.max(1, Math.min(30, Number(rem.nagMaxCount) || 5));
        if (maxCount > 1) {
          activeBrowserNag = { remId: rem.id, title, msg, subId: rem.subId || "", intervalMin, maxCount, step: 1, nextAtMs: nowMs + intervalMin * 60000 };
        }
      }
    });
    if (changed) saveReminders();
  }

  // Cross-subject wrong, saved & all-practice review state
  let allWrongMode = false;
  let allSavedMode = false;
  let allPracticeMode = false;
  let sprintMode = false;
  let remindersMode = false;

  let apSetup = { order: "seq", kind: "both", subId: "all" }; // order: "seq" | "shuffle"; kind: "both" | "mcq" | "tf"
  let apSession = null; // { items: [{ type, subId, qid?, gid?, itemK?, optOrder? }], index, answers: {}, summaryOpen, order, kind, subId }

  function getAllPracticePool(kind = "both", subFilter = "all") {
    const items = [];
    const targetSubs = subFilter && subFilter !== "all"
      ? SUBJECTS.filter(s => s.id === subFilter)
      : SUBJECTS;
    for (const s of targetSubs) {
      if (kind === "both" || kind === "mcq") {
        for (const q of (s.mcq || [])) {
          items.push({ type: "mcq", subId: s.id, qid: q.id, key: `${s.id}:mcq:${q.id}` });
        }
      }
      if (kind === "both" || kind === "tf") {
        for (const g of (s.trueFalse || [])) {
          for (const it of (g.items || [])) {
            items.push({ type: "tf", subId: s.id, gid: g.id, itemK: it.k, key: `${s.id}:tf:${g.id}_${it.k}` });
          }
        }
      }
    }
    return items;
  }

  function startAllPractice(orderMode, kindMode = apSetup.kind, subFilter = apSetup.subId) {
    apSetup.order = orderMode === "shuffle" ? "shuffle" : "seq";
    apSetup.kind = kindMode;
    apSetup.subId = subFilter;
    let items = getAllPracticePool(apSetup.kind, apSetup.subId);
    const doShuffle = apSetup.order === "shuffle";
    if (doShuffle) items = shuffle(items);
    items = items.map(it => {
      if (it.type === "mcq") {
        const s = SUBJECTS.find(x => x.id === it.subId);
        const q = s && s.mcq.find(x => x.id === it.qid);
        return { ...it, optOrder: q ? buildOptOrder(q, doShuffle) : null };
      }
      return it;
    });
    apSession = {
      items,
      index: 0,
      answers: {},
      summaryOpen: false,
      order: apSetup.order,
      kind: apSetup.kind,
      subId: apSetup.subId
    };
  }
  let allSavedQueue = []; // [{ subId, id, kind, card, mcq, optOrder }]
  let allSavedIndex = 0;
  let allSavedFlipped = false;
  let allSavedAnswers = {}; // key `${subId}:${id}` -> origIdx

  function buildAllSavedQueue() {
    const items = [];
    for (const s of SUBJECTS) {
      const st = getSubState(s.id);
      const bm = st.bookmarks || {};
      const deck = buildDeck(s);
      for (const c of deck) {
        if (!bm[c.id]) continue;
        const mcqObj = c.kind === "mcq" ? (s.mcq || []).find(q => q.id === c.id) : null;
        items.push({
          subId: s.id,
          id: c.id,
          kind: mcqObj ? "mcq" : "card",
          card: c,
          mcq: mcqObj,
          optOrder: mcqObj ? buildOptOrder(mcqObj, false) : null
        });
      }
    }
    allSavedQueue = items;
    allSavedIndex = 0;
    allSavedFlipped = false;
    allSavedAnswers = {};
  }
  let allWrongQueue = []; // [{ subId, qid, optOrder }]
  let allWrongIndex = 0;
  let allWrongAnswers = {}; // key `${subId}:${qid}` -> origIdx

  // Writing studio per-topic UI state
  const wtStateById = {};
  function getWtState(id) {
    if (!wtStateById[id]) {
      wtStateById[id] = { mode: "memo", memLevel: "cloze", draft: "", checked: false, hintSent: 0, showSample: false };
    }
    return wtStateById[id];
  }

  // Essay self-write keyword grader per-essay UI state
  const ewStateById = {};
  function getEwState(id) {
    if (!ewStateById[id]) {
      ewStateById[id] = { open: false, draft: "", checked: false, peek: false };
    }
    return ewStateById[id];
  }

  // Clean Cheat Sheet / Print view toggles
  const sheetSections = { clusters: true, mcq: true, tf: true, essay: true, writing: true };

  function normPlain(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[“”"'`’‘]/g, "")
      .replace(/[.,;:!?()\[\]{}]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normFold(s) {
    return normPlain(s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function normFormula(s) {
    return String(s || "").toLowerCase().replace(/\s+/g, "");
  }

  function extractEssayKeywords(es) {
    const raw = (es.bullets || []).join(" \n ");
    const seen = new Set();
    const list = [];
    const re = /\{\{(.+?)\}\}/g;
    let m;
    while ((m = re.exec(raw)) !== null) {
      const cleaned = m[1].replace(/^[\s.,;:!?–-]+|[\s.,;:!?–-]+$/g, "").trim();
      const key = normFold(cleaned);
      if (cleaned && key && !seen.has(key)) {
        seen.add(key);
        list.push(cleaned);
      }
    }
    return list;
  }

  function gradeEssayDraft(es, draft) {
    const keywords = extractEssayKeywords(es);
    const dFormula = normFormula(draft);
    const dPlain = normPlain(draft);
    const dFold = normFold(draft);
    const stopWords = new Set(["va", "cua", "la", "cac", "co", "duoc", "cho", "trong", "khong", "den", "tu", "o", "khi", "voi", "mot", "nhung", "se", "the", "a", "an", "to", "of", "in", "on", "for", "and", "is", "are", "with"]);
    const dWordSet = new Set(dFold.split(" ").filter(Boolean));
    const results = keywords.map(kw => {
      const isFormula = /[=*$/]/.test(kw) && !/\s{1,}[a-zà-ỹ]{3,}/i.test(kw);
      let ok = false;
      if (isFormula) {
        ok = dFormula.includes(normFormula(kw));
      } else {
        const kPlain = normPlain(kw);
        const kFold = normFold(kw);
        if (kPlain && (dPlain.includes(kPlain) || dFold.includes(kFold))) {
          ok = true;
        } else {
          const toks = kFold.split(" ").filter(t => t.length >= 2 && !stopWords.has(t));
          const checkToks = toks.length > 0 ? toks : kFold.split(" ").filter(Boolean);
          if (checkToks.length > 0) {
            const matched = checkToks.filter(t => dWordSet.has(t)).length;
            ok = (matched / checkToks.length) >= 0.65;
          }
        }
      }
      return { kw, ok };
    });
    const matched = results.filter(r => r.ok).length;
    const total = results.length;
    const pct = total ? Math.round((matched / total) * 100) : 0;
    return { results, matched, total, pct };
  }

  function getWeakTopics(sub) {
    const st = getSubState(sub.id);
    const entries = Object.entries(sub.tags || {});
    if (!entries.length) return [];
    return entries.map(([key, info]) => {
      const mcqs = (sub.mcq || []).filter(q => q.subject === key);
      const mcqDone = mcqs.filter(q => typeof st.mcqAnswers[q.id] === "number").length;
      const mcqRight = mcqs.filter(q => st.mcqAnswers[q.id] === q.answer).length;
      const mcqWrong = mcqs.filter(q => st.wrongMcq && st.wrongMcq[q.id]).length;
      const tfGroups = (sub.trueFalse || []).filter(g => g.subject === key);
      let tfDone = 0, tfRight = 0, tfWrong = 0;
      tfGroups.forEach(g => {
        g.items.forEach(it => {
          const k = `${g.id}_${it.k}`;
          if (typeof st.tfAnswers[k] === "boolean") {
            tfDone++;
            if (st.tfAnswers[k] === it.ans) tfRight++;
            else tfWrong++;
          }
        });
      });
      const done = mcqDone + tfDone;
      const right = mcqRight + tfRight;
      const wrong = mcqWrong + tfWrong;
      const acc = done > 0 ? Math.round((right / done) * 100) : null;
      return { key, label: info.label, mcqTotal: mcqs.length, done, right, wrong, acc };
    }).filter(t => t.mcqTotal > 0 || t.done > 0);
  }

  function buildAllWrongQueue() {
    const items = [];
    for (const s of SUBJECTS) {
      const st = getSubState(s.id);
      for (const q of (s.mcq || [])) {
        if (st.wrongMcq && st.wrongMcq[q.id]) {
          items.push({ subId: s.id, qid: q.id, optOrder: buildOptOrder(q, true) });
        }
      }
    }
    allWrongQueue = shuffle(items);
    allWrongIndex = 0;
    allWrongAnswers = {};
  }

  function pickBalancedExamQuestions(sub, pool, count) {
    const tags = Object.keys(sub.tags || {});
    if (tags.length <= 1 || count >= pool.length) return shuffle(pool).slice(0, count);
    const groups = tags.map(t => shuffle(pool.filter(q => q.subject === t))).filter(g => g.length > 0);
    if (groups.length <= 1) return shuffle(pool).slice(0, count);
    const picked = [];
    const totalPool = pool.length;
    const quotas = groups.map(g => Math.min(g.length, Math.max(1, Math.floor((g.length / totalPool) * count))));
    groups.forEach((g, i) => {
      for (let k = 0; k < quotas[i] && k < g.length && picked.length < count; k++) picked.push(g[k]);
    });
    const usedIds = new Set(picked.map(q => q.id));
    const rest = shuffle(pool.filter(q => !usedIds.has(q.id)));
    for (const q of rest) {
      if (picked.length >= count) break;
      picked.push(q);
    }
    return shuffle(picked);
  }

  function getExamDefault(sub) {
    const total = (sub && sub.mcq ? sub.mcq.length : 0);
    const custom = (sub && sub.examConfig) || EXAM_DEFAULTS[sub && sub.id] || {};
    const defCount = Math.min(total, Math.max(4, custom.count || Math.min(20, total)));
    const defMin = typeof custom.minutes === "number" ? custom.minutes : Math.max(10, Math.round(defCount * 0.75));
    const rawPresets = Array.isArray(custom.presets) ? custom.presets : [10, 20, 30];
    const presets = [...new Set(rawPresets.filter(n => n >= 4 && n < total))];
    return { count: defCount, minutes: defMin, presets, total };
  }

  function getExamPool(sub, tagKey = "all") {
    const list = sub.mcq || [];
    if (tagKey && tagKey !== "all") return list.filter(q => q.subject === tagKey);
    return list;
  }

  function getExamTfGroups(sub, tagKey = "all") {
    const list = sub.trueFalse || [];
    if (tagKey && tagKey !== "all") return list.filter(g => g.subject === tagKey);
    return list;
  }

  function getExamConfig(sub) {
    const def = getExamDefault(sub);
    const hasTf = (sub.trueFalse || []).length > 0;
    if (!examSetupBySub[sub.id]) {
      examSetupBySub[sub.id] = { count: def.count, minutes: def.minutes, tag: "all", shuffle: true, includeTf: hasTf };
    }
    const cfg = examSetupBySub[sub.id];
    if (typeof cfg.includeTf !== "boolean") cfg.includeTf = hasTf;
    const poolLen = getExamPool(sub, cfg.tag).length || def.total;
    if (cfg.count > poolLen) cfg.count = poolLen;
    if (cfg.count < Math.min(4, poolLen)) cfg.count = Math.min(4, poolLen);
    return cfg;
  }

  const FIXED_OPT_REF_RE = /(cả\s+[abcd]|^[abcd]\s+và\s+[abcd]|tất cả\s+(các\s+)?(đáp án|phương án|ý\s+trên|đều đúng)|không có\s+(đáp án|phương án|ý)\s+nào\s+(đúng|trên))/i;

  function buildOptOrder(q, doShuffle) {
    const base = (q.options || []).map((_, i) => i);
    if (!doShuffle || base.length <= 1) return base;
    if (q.options.some(o => FIXED_OPT_REF_RE.test(String(o || "").trim()))) return base;
    return shuffle(base);
  }

  function getMcqOptOrder(q) {
    if (!quizShuffled) return (q.options || []).map((_, i) => i);
    if (!quizOptOrders[q.id] || quizOptOrders[q.id].length !== (q.options || []).length) {
      quizOptOrders[q.id] = buildOptOrder(q, true);
    }
    return quizOptOrders[q.id];
  }

  function rebuildQuizOrder(sub, doShuffle) {
    const baseIds = getFilteredMcqIds(sub);
    quizOptOrders = {};
    if (doShuffle) {
      quizOrder = shuffle(baseIds);
      (sub.mcq || []).forEach(q => { quizOptOrders[q.id] = buildOptOrder(q, true); });
    } else {
      quizOrder = baseIds;
    }
  }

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
    if ((sub.mcq || []).length > 0) tabs.push({ id: "mcq", label: "Ôn trắc nghiệm" });
    if ((sub.mcq || []).length >= 4) tabs.push({ id: "exam", label: "⏱ Thi thử" });
    if ((sub.trueFalse || []).length > 0) tabs.push({ id: "tf", label: "Đúng / Sai" });
    if ((sub.shortAnswers || []).length > 0 || (sub.essays || []).length > 0 || (sub.writingTopics || []).length > 0) {
      tabs.push({ id: "essay", label: "Ngắn & Tự luận" });
    }
    return tabs;
  }

  function getCurrentSubject() {
    return SUBJECTS.find(s => s.id === currentSubId) || null;
  }

  function parseHash() {
    const raw = (location.hash || "").replace(/^#\/?/, "");
    allWrongMode = false;
    allSavedMode = false;
    allPracticeMode = false;
    sprintMode = false;
    remindersMode = false;
    stopMatchTimer();
    if (!raw) {
      currentSubId = null;
      return;
    }
    if (raw === "all/practice") {
      currentSubId = null;
      allPracticeMode = true;
      return;
    }
    if (raw === "all/practice/seq") {
      currentSubId = null;
      allPracticeMode = true;
      startAllPractice("seq", "both", "all");
      return;
    }
    if (raw === "all/practice/shuffle") {
      currentSubId = null;
      allPracticeMode = true;
      startAllPractice("shuffle", "both", "all");
      return;
    }
    if (raw === "all/wrong") {
      currentSubId = null;
      allWrongMode = true;
      buildAllWrongQueue();
      return;
    }
    if (raw === "all/saved") {
      currentSubId = null;
      allSavedMode = true;
      buildAllSavedQueue();
      return;
    }
    if (raw === "sprint") {
      currentSubId = null;
      sprintMode = true;
      return;
    }
    if (raw === "reminders") {
      currentSubId = null;
      remindersMode = true;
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
    activeTab = tab === "sheet" ? "sheet" : (tabs.includes(tab) ? tab : "overview");
    if (activeTab !== "sheet") touchLastStudy(sub.id, activeTab);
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
    fcMode = "flip";
    tfFilter = "all";
    essayFilter = "all";
    stopMatchTimer();
    matchGame = null;
    quizFilter = "all";
    quizShuffled = false;
    quizSummaryOpen = false;
    quizOrder = (sub.mcq || []).map(q => q.id);
    quizOptOrders = {};
    quizIndex = 0;
    confirmReset = false;
    if (pendingQuizPreset && pendingQuizPreset.subId === sub.id) {
      const pre = pendingQuizPreset;
      pendingQuizPreset = null;
      if (pre.filter === "wrong") {
        quizFilter = "wrong";
        quizOrder = getFilteredMcqIds(sub);
      } else if (pre.filter && pre.filter.startsWith("tag:")) {
        quizFilter = pre.filter;
        quizOrder = getFilteredMcqIds(sub);
      } else if (pre.qid) {
        const pos = quizOrder.indexOf(pre.qid);
        if (pos >= 0) quizIndex = pos;
      }
    }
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

  // Header renderer (gradient + glass + theme toggle + SVG icons)
  function renderHeader() {
    const header = document.getElementById("app-header");
    const sub = getCurrentSubject();
    applySubjectAccent(sub);
    const themeMeta = themeBtnMeta(getThemePref());
    const shareSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49"/></svg>`;
    const themeBtn = `<button type="button" class="hdr-btn hdr-btn-ghost hdr-btn-icon" id="btn-hdr-theme" aria-label="${escapeHtml(themeMeta.title)}" title="${escapeHtml(themeMeta.title)}">${themeMeta.svg}</button>`;
    const shareBtn = `<button type="button" class="hdr-btn hdr-btn-ghost" id="btn-hdr-share" aria-label="Chia sẻ">${shareSvg}<span class="hdr-share-lbl">Chia sẻ</span></button>`;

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
            ${themeBtn}
            ${shareBtn}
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
          ${themeBtn}
          ${shareBtn}
          <button type="button" class="hdr-btn hdr-btn-amber" id="btn-hdr-reset">Làm lại</button>
        </div>
      </div>
      <div class="header-tabs-wrap">
        <nav class="tabs" id="tabs" aria-label="Chế độ học">
          ${tabs.map(t => `<button type="button" class="tab-btn ${activeTab === t.id ? "active" : ""}" data-tab="${t.id}">${escapeHtml(t.label)}</button>`).join("")}
        </nav>
      </div>
      <div class="header-progress"><div class="header-progress-fill" style="width:${pct}%"></div></div>
    `;
  }

  function renderBottomNav() {
    const nav = document.getElementById("bottom-nav");
    if (!nav) return;
    const sub = getCurrentSubject();
    if (!sub || activeTab === "sheet" || (examState && examState.subId === sub.id)) {
      nav.classList.add("hidden");
      nav.innerHTML = "";
      document.body.classList.remove("has-bottom-nav");
      return;
    }
    const meta = {
      overview: { short: "Mẹo", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.74c.58.4 1 1.07 1 1.78V17h6v-.48c0-.71.42-1.38 1-1.78A7 7 0 0 0 12 2Z"/></svg>` },
      audio: { short: "Nghe", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3ZM3 19a2 2 0 0 0 2 2h1v-6H3Z"/></svg>` },
      flashcards: { short: "Thẻ", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="16" height="14" rx="2.5"/><path d="M7 6V4.5A2 2 0 0 1 9 2.5h6a2 2 0 0 1 2 2V6"/></svg>` },
      mcq: { short: "Ôn TN", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>` },
      exam: { short: "Thi thử", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6M12 2v3"/></svg>` },
      tf: { short: "Đ/S", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h6M4 17h6M14 7l6 0M14 14l2 2 4-4"/></svg>` },
      essay: { short: "Tự luận", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>` }
    };
    const tabs = getAvailableTabs(sub);
    nav.innerHTML = tabs.map(t => {
      const m = meta[t.id] || { short: t.label, svg: "" };
      return `<button type="button" class="bnav-btn ${activeTab === t.id ? "active" : ""}" data-tab="${t.id}" aria-label="${escapeHtml(t.label)}">${m.svg}<span>${escapeHtml(m.short)}</span></button>`;
    }).join("");
    nav.classList.remove("hidden");
    document.body.classList.add("has-bottom-nav");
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
    let totalAll = 0;
    let masteredAll = 0;
    let mcqAll = 0;
    let tfAll = 0;
    let esAll = 0;
    let totalWrong = 0;
    let totalSaved = 0;
    let worstWrongSub = null;
    let worstWrongCount = 0;
    SUBJECTS.forEach(s => {
      const st = getSubjectStats(s);
      totalAll += st.total;
      masteredAll += st.mastered;
      mcqAll += st.mcqTotal;
      tfAll += st.tfTotal;
      esAll += st.esTotal;
      const subSt = getSubState(s.id);
      const wc = (s.mcq || []).filter(q => subSt.wrongMcq[q.id]).length;
      totalWrong += wc;
      if (wc > worstWrongCount) { worstWrongCount = wc; worstWrongSub = s; }
      const bm = subSt.bookmarks || {};
      totalSaved += buildDeck(s).filter(c => bm[c.id]).length;
    });
    const overallPct = totalAll ? Math.round((masteredAll / totalAll) * 100) : 0;
    const streak = state.streak && state.streak.count ? state.streak.count : 0;

    let continueSub = null;
    let continueTab = "overview";
    if (state.lastStudy && SUBJECTS.some(s => s.id === state.lastStudy.subId)) {
      continueSub = SUBJECTS.find(s => s.id === state.lastStudy.subId);
      const avail = getAvailableTabs(continueSub).map(t => t.id);
      continueTab = avail.includes(state.lastStudy.tab) ? state.lastStudy.tab : "overview";
    } else {
      const inProgress = SUBJECTS.map(s => ({ s, st: getSubjectStats(s) }))
        .filter(x => x.st.mastered > 0 && x.st.mastered < x.st.total)
        .sort((a, b) => b.st.mastered - a.st.mastered);
      if (inProgress.length) { continueSub = inProgress[0].s; continueTab = "mcq"; }
    }
    const tabNames = { overview: "Mẹo nhớ", audio: "Nghe & Nói", flashcards: "Flashcard", mcq: "Ôn trắc nghiệm", exam: "Thi thử", tf: "Đúng / Sai", essay: "Ngắn & Tự luận" };
    const continueHtml = continueSub ? (() => {
      const cst = getSubjectStats(continueSub);
      const cacc = continueSub.accent || "#4f46e5";
      return `
        <button type="button" class="continue-card" data-continue-sub="${escapeHtml(continueSub.id)}" data-continue-tab="${escapeHtml(continueTab)}" style="--sub-accent:${escapeHtml(cacc)}; --sub-rgb:${hexToRgb(cacc)};">
          <div class="continue-left">
            <div class="subject-icon">${escapeHtml(continueSub.icon || "📘")}</div>
            <div style="min-width:0;">
              <div class="continue-kicker">Tiếp tục học</div>
              <div class="continue-title">${escapeHtml(continueSub.title)}</div>
              <div class="continue-sub">${escapeHtml(tabNames[continueTab] || "Ôn tập")} • Đã thuộc ${cst.mastered}/${cst.total}</div>
            </div>
          </div>
          <span class="continue-go">Học tiếp →</span>
        </button>`;
    })() : "";
    const wrongQuickHtml = totalWrong > 0 ? `
      <button type="button" class="continue-card wrong-quick-card" data-open-all-wrong="1">
        <div class="continue-left">
          <div class="subject-icon" style="--sub-rgb:244, 63, 94;">⚡</div>
          <div style="min-width:0;">
            <div class="continue-kicker">Ôn sai toàn bộ</div>
            <div class="continue-title">${totalWrong} câu từng làm sai</div>
            <div class="continue-sub">${worstWrongSub ? `Nhiều nhất: ${escapeHtml(worstWrongSub.title)} (${worstWrongCount} câu)` : "Gom từ mọi môn để quét lại"}</div>
          </div>
        </div>
        <span class="continue-go">Quét ngay →</span>
      </button>` : "";
    const savedQuickHtml = totalSaved > 0 ? `
      <button type="button" class="continue-card saved-quick-card" data-open-all-saved="1">
        <div class="continue-left">
          <div class="subject-icon" style="--sub-rgb:245, 158, 11;">⭐</div>
          <div style="min-width:0;">
            <div class="continue-kicker">Đã lưu khó</div>
            <div class="continue-title">${totalSaved} câu gắn sao</div>
            <div class="continue-sub">Gom mọi môn để xem lại 1 lượt</div>
          </div>
        </div>
        <span class="continue-go">Ôn ngay →</span>
      </button>` : "";
    const stripCount = (continueHtml ? 1 : 0) + (wrongQuickHtml ? 1 : 0) + (savedQuickHtml ? 1 : 0);
    const stripCls = stripCount >= 3 ? "has-three" : (stripCount === 2 ? "has-both" : "");
    const stripHtml = stripCount > 0
      ? `<div class="continue-strip ${stripCls}">${continueHtml}${wrongQuickHtml}${savedQuickHtml}</div>`
      : "";

    const activeCards = SUBJECTS.map((sub, i) => {
      const st = getSubjectStats(sub);
      const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
      const accent = sub.accent || "#4f46e5";
      const rgb = hexToRgb(accent);
      const ringColor = pct === 100 ? "#10b981" : accent;
      const exInfo = getSubjectExamInfo(sub.id);
      let exPill = "";
      if (exInfo) {
        const shortDate = exInfo.fmtDate.slice(0, 5);
        let cls = "sub-exam-pill";
        let txt = `Thi ${shortDate}`;
        if (exInfo.diffDays === 0) { cls += " urgent"; txt = `🔥 Hôm nay thi (${exInfo.time.slice(0, 5)})`; }
        else if (exInfo.diffDays === 1) { cls += " urgent"; txt = `🔥 Ngày mai thi (${shortDate})`; }
        else if (exInfo.diffDays > 1 && exInfo.diffDays <= 4) { cls += " soon"; txt = `⏳ Thi ${shortDate} · còn ${exInfo.diffDays} ngày`; }
        else if (exInfo.diffDays > 4) { txt = `📅 Thi ${shortDate} · còn ${exInfo.diffDays} ngày`; }
        else if (exInfo.diffDays < 0) { cls += " done"; txt = `✓ Đã thi (${shortDate})`; }
        exPill = `<span class="${cls}">${escapeHtml(txt)}</span>`;
      }
      return `
        <button class="subject-card" data-open-sub="${escapeHtml(sub.id)}" style="--sub-accent:${escapeHtml(accent)}; --sub-rgb:${rgb}; --card-i:${i};">
          <div class="subject-card-top">
            <div class="subject-head-left">
              <div class="subject-icon">${escapeHtml(sub.icon || "📘")}</div>
              <div style="min-width:0;">
                <h3 class="subject-name">${escapeHtml(sub.title)}</h3>
                <p class="subject-desc">${escapeHtml(sub.term || "Đang ôn tập")}</p>
                ${exPill}
              </div>
            </div>
            ${ringSvg(pct, 46, 4.5, ringColor)}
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
      ${renderGoalCard()}
      <div class="ap-banner">
        <div class="ap-banner-left">
          <div class="ap-banner-ico" aria-hidden="true">🎯</div>
          <div style="min-width:0;">
            <div class="ap-banner-title">Ôn tất cả (${mcqAll + tfAll} câu: ${mcqAll} TN + ${tfAll} Đ/S)</div>
            <div class="ap-banner-sub">Luyện toàn bộ trắc nghiệm &amp; đúng/sai đã cho — theo thứ tự hoặc đảo lộn hết!</div>
          </div>
        </div>
        <div class="ap-banner-actions">
          <button type="button" class="btn btn-sm" data-open-all-practice="seq">📋 Theo thứ tự</button>
          <button type="button" class="btn btn-sm btn-primary" data-open-all-practice="shuffle">🔀 Đảo lộn</button>
          <button type="button" class="chip-btn" data-open-all-practice="setup">Tùy chọn</button>
        </div>
      </div>
      ${stripHtml}

      <div class="search-wrap">
        <svg class="search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7"></circle>
          <path d="m20 20-3.5-3.5"></path>
        </svg>
        <input class="search-input" id="global-search" type="search" placeholder="Tìm nhanh câu hỏi ở mọi môn (vd: Mê Công, Giêm Oát...)" value="${escapeHtml(searchQuery)}" />
        <button class="search-clear ${searchQuery ? "" : "hidden"}" id="btn-clear-search" aria-label="Xóa tìm kiếm">×</button>
      </div>
      <div id="search-results-slot">${searchResultsHtml}</div>

      ${renderExamScheduleCard()}

      <div class="section-heading">
        <h3 class="section-title">Môn đã sẵn sàng (${SUBJECTS.length})</h3>
      </div>
      <div class="subject-grid">${activeCards}</div>
    `;
  }

  function renderExamScheduleCard() {
    const daysHtml = EXAM_SCHEDULE_HK1.map(day => {
      const cd = getExamCountdownInfo(day.date);
      const d = cd ? cd.diffDays : 99;
      let boxCls = "sched-day-box";
      let pillCls = "sched-cd-pill";
      let pillTxt = "";
      if (d < 0) { boxCls += " done"; pillCls += " done"; pillTxt = "✓ Đã thi"; }
      else if (d === 0) { boxCls += " today"; pillCls += " urgent"; pillTxt = "Hôm nay!"; }
      else if (d === 1) { boxCls += " soon"; pillCls += " urgent"; pillTxt = "Ngày mai"; }
      else if (d <= 3) { boxCls += " soon"; pillCls += " soon"; pillTxt = `Còn ${d} ngày`; }
      else { pillTxt = `Còn ${d} ngày`; }

      const itemsHtml = day.items.map(it => {
        const inner = `
          <div style="min-width:0;">
            <div class="sched-item-name">${escapeHtml(it.name)}${!it.subId ? ` <span class="small-muted" style="font-weight:500;">(chưa có đề)</span>` : ""}</div>
            <div class="sched-item-meta">Làm bài <strong>${escapeHtml(it.time)}</strong> · Tập trung ${escapeHtml(it.gather)} · Phát đề ${escapeHtml(it.handOut)}</div>
          </div>
          <span class="sched-dur">${it.duration}p</span>
        `;
        return it.subId
          ? `<button type="button" class="sched-item" data-open-sub="${escapeHtml(it.subId)}">${inner}</button>`
          : `<div class="sched-item">${inner}</div>`;
      }).join("");

      return `
        <div class="${boxCls}">
          <div class="sched-day-head">
            <span>${escapeHtml(day.dayLabel)}</span>
            <span class="${pillCls}">${escapeHtml(pillTxt)}</span>
          </div>
          ${itemsHtml}
        </div>
      `;
    }).join("");

    return `
      <details class="sched-card" open>
        <summary class="sched-summary">
          <div class="sched-summary-left">
            <span class="sched-title">📋 Lịch kiểm tra cuối HK1 — Khối 8 (Buổi sáng)</span>
            <span class="sched-sub">Trường THCS và THPT Kiến Văn · 04/01 – 07/01/2027 (chạm môn để ôn ngay)</span>
          </div>
          <span class="sched-caret">Thu / Mở</span>
        </summary>
        <div class="sched-body">
          <div class="sched-early"><strong>Đợt sớm:</strong> ${escapeHtml(EXAM_SCHEDULE_EARLY)}</div>
          <div class="sched-days">${daysHtml}</div>
        </div>
      </details>
    `;
  }

  function renderGoalCard() {
    const today = todayStr();
    const doneToday = (goals.daily && goals.daily.date === today) ? (Number(goals.daily.count) || 0) : 0;
    const target = goals.dailyGoal || 20;
    const pct = Math.min(100, Math.round((doneToday / Math.max(1, target)) * 100));
    const cd = getExamCountdownInfo(goals.examDate);
    let badgeHtml = `<div class="goal-cd-badge"><strong>📅</strong><span>Chưa đặt</span></div>`;
    let titleHtml = `Đặt ngày thi HK1`;
    let subHtml = `Chạm để hẹn ngày thi &amp; mục tiêu mỗi ngày`;
    if (cd) {
      if (cd.diffDays > 0) {
        badgeHtml = `<div class="goal-cd-badge ${cd.diffDays <= 3 ? "urgent" : ""}"><strong>${cd.diffDays}</strong><span>ngày nữa</span></div>`;
        titleHtml = cd.diffDays <= 3 ? `Sắp thi HK1 rồi! 🔥` : `Đếm ngược thi HK1`;
        subHtml = `Ngày thi: ${escapeHtml(cd.fmt)}`;
      } else if (cd.diffDays === 0) {
        badgeHtml = `<div class="goal-cd-badge urgent"><strong>0</strong><span>hôm nay</span></div>`;
        titleHtml = `Hôm nay thi HK1 — Bình tĩnh, tự tin! 💪`;
        subHtml = `Ngày thi: ${escapeHtml(cd.fmt)}`;
      } else {
        badgeHtml = `<div class="goal-cd-badge"><strong>✓</strong><span>đã qua</span></div>`;
        titleHtml = `Đã qua ngày thi (${escapeHtml(cd.fmt)})`;
        subHtml = `Chạm để đổi ngày thi mới`;
      }
    }
    const isOfflineReady = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
    const activeRemCount = studyReminders.filter(r => r.enabled).length;
    return `
      <div class="goal-card">
        <button type="button" class="goal-left" id="btn-open-goals" style="background:none;border:0;padding:0;text-align:left;cursor:pointer;font:inherit;">
          ${badgeHtml}
          <div style="min-width:0;">
            <div class="goal-title">${titleHtml}</div>
            <div class="goal-sub">${subHtml}</div>
            ${isOfflineReady ? `<span class="goal-offline-pill" style="margin-top:4px;">📶 Sẵn sàng học offline</span>` : ""}
          </div>
        </button>
        <div class="goal-right">
          <div class="goal-right-top">
            <span>🎯 Hôm nay: ${doneToday} / ${target} câu</span>
            <div class="goal-mini-actions">
              <button type="button" class="chip-btn" id="btn-open-sprint" style="padding:3px 9px;font-size:0.74rem;">🚀 Nước rút</button>
              <button type="button" class="chip-btn" id="btn-open-reminders" style="padding:3px 9px;font-size:0.74rem;">🔔 ${activeRemCount > 0 ? `${activeRemCount} lịch nhắc` : "Nhắc học"}</button>
              <button type="button" class="chip-btn" id="btn-open-goals-cfg" style="padding:3px 9px;font-size:0.74rem;">Cài đặt</button>
            </div>
          </div>
          <div class="goal-bar-track"><div class="goal-bar-fill ${pct >= 100 ? "done" : ""}" style="width:${pct}%"></div></div>
          <div class="small-muted">${pct >= 100 ? "🎉 Đã đạt mục tiêu hôm nay!" : `Còn ${Math.max(0, target - doneToday)} câu để xong mục tiêu ngày.`}</div>
        </div>
      </div>
    `;
  }

  function renderRemindersPage() {
    const perm = getNotifPerm();
    const permBadge = perm === "granted"
      ? `<span class="badge badge-ok">✓ Đã bật TB trình duyệt</span>`
      : perm === "denied"
        ? `<span class="badge badge-warn">Đang chặn TB trình duyệt</span>`
        : perm === "unsupported"
          ? `<span class="badge badge-muted">Trình duyệt chưa hỗ trợ Push</span>`
          : `<span class="badge badge-muted">Chưa cấp quyền TB</span>`;

    const activeList = studyReminders.filter(r => r.enabled);
    const nativeVer = (isNativeAndroid() && typeof window.AndroidNotify.getAppVersion === "function")
      ? (() => { try { return window.AndroidNotify.getAppVersion(); } catch (_) { return "1.0.0"; } })()
      : "";
    const listHtml = studyReminders.length ? studyReminders.map(rem => {
      const subObj = rem.subId ? SUBJECTS.find(s => s.id === rem.subId) : null;
      const nagTag = rem.nagEnabled
        ? `<span class="rem-badge-nag">😠 Lặp ${Number(rem.nagIntervalMin) || 2}p × ${Number(rem.nagMaxCount) || 5}</span>`
        : "";
      return `
        <div class="rem-item ${rem.enabled ? "" : "off"}">
          <div class="rem-item-top">
            <div style="min-width:0;">
              <div class="rem-time">${escapeHtml(rem.time)}${nagTag}</div>
              <div class="rem-msg">${escapeHtml(rem.message)}</div>
              <div class="rem-meta">${escapeHtml(formatDaysLabel(rem.days))} · ${subObj ? escapeHtml(`${subObj.icon || ""} ${subObj.title}`) : "Trang chủ (Tất cả môn)"}</div>
            </div>
            <button type="button" class="rem-toggle-btn ${rem.enabled ? "on" : ""}" data-rem-toggle="${escapeHtml(rem.id)}">${rem.enabled ? "Đang bật" : "Đang tắt"}</button>
          </div>
          <div class="rem-item-actions">
            <button type="button" class="btn btn-sm" data-rem-test="${escapeHtml(rem.id)}">🧪 Thử báo</button>
            <button type="button" class="btn btn-sm ${rem.nagEnabled ? "btn-amber" : ""}" data-rem-nag-toggle="${escapeHtml(rem.id)}">${rem.nagEnabled ? "😠 Đang làm phiền" : "Bật làm phiền"}</button>
            <button type="button" class="btn btn-sm btn-primary" data-rem-ics="${escapeHtml(rem.id)}">📅 Lịch (.ics)</button>
            <button type="button" class="btn btn-sm" data-rem-copy="${escapeHtml(rem.id)}">📋 Chép</button>
            <button type="button" class="btn btn-sm" data-rem-del="${escapeHtml(rem.id)}">🗑 Xóa</button>
          </div>
        </div>
      `;
    }).join("") : `<p class="small-muted" style="margin:0;">Chưa có lịch nhắc nào. Thêm ở khung trên rồi bật báo thức gốc (trên app Android) hoặc xuất <strong>.ics</strong> / <strong>Push</strong> nhé!</p>`;

    return `
      <div class="rem-page">
        <div class="rem-hero">
          <div>
            <h2>🔔 Hẹn giờ nhắc học</h2>
            <p>Tự gõ lời nhắc cà khịa/động viên hoặc chọn mẫu có sẵn — báo ngay cả khi đóng hẳn web qua Lịch điện thoại (.ics).</p>
          </div>
          <button type="button" class="btn btn-sm" data-go-home-btn="1">← Trang chủ</button>
        </div>

        <div class="rem-info-box">
          <strong>Cách báo cả khi tắt hẳn web / khóa máy (miễn phí 100%):</strong><br/>
          ${isNativeAndroid()
            ? `✅ <strong>App Android đã sẵn sàng!</strong> Mọi lịch nhắc bạn tạo/bật bên dưới đều tự động nạp vào <strong>báo thức gốc của Android</strong> — nổ banner trượt từ trên màn hình kèm tiếng &amp; rung giống Messenger/TikTok kể cả khi <strong>tắt hẳn app &amp; mất mạng</strong>!`
            : `Bấm <strong>📅 Thêm vào Lịch (.ics)</strong> để dùng Lịch điện thoại, <em>hoặc</em> cấu hình <strong>☁️ Push khi đóng hẳn web</strong> bên dưới để nhận banner kiểu Messenger/TikTok trực tiếp.`}
          <div class="rem-perm-row">
            <div>${isNativeAndroid() ? `<span class="badge badge-ok">📱 Báo thức gốc Android ${nativeVer ? `v${escapeHtml(nativeVer)}` : ""}</span>` : `${permBadge} <span class="small-muted">(báo thêm khi web đang mở nền)</span>`}</div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              ${!isNativeAndroid() && perm === "default" ? `<button type="button" class="btn btn-sm btn-primary" id="btn-rem-perm">Bật TB trình duyệt</button>` : ""}
              ${isNativeAndroid() ? `<button type="button" class="btn btn-sm" id="btn-rem-exact-perm">Quyền báo đúng giờ</button>` : ""}
              <button type="button" class="btn btn-sm" id="btn-rem-check-update">🔄 Cập nhật online</button>
              <button type="button" class="btn btn-sm" id="btn-rem-test-draft">🧪 Bắn thử ngay</button>
            </div>
          </div>
        </div>

        ${activeBrowserNag ? `
          <div class="rem-active-nag">
            <span>😠 Đang ở chế độ làm phiền (lần ${activeBrowserNag.step}/${activeBrowserNag.maxCount})</span>
            <button type="button" class="btn btn-sm btn-primary" id="btn-rem-stop-nag">Tôi đang học rồi! (Tắt)</button>
          </div>
        ` : ""}

        <div class="card">
          <div class="rem-sound-row">
            <div style="min-width:0;">
              <h3 class="section-title" style="margin:0;">🎵 Nhạc chuông thông báo tự thêm</h3>
              <div class="rem-meta">Hiện tại: <span class="rem-sound-name">${customSoundName ? escapeHtml(customSoundName) : "Chuông mặc định của máy"}</span>${isNativeAndroid() ? " · phát kể cả khi đóng app" : " · phát khi trình duyệt mở"}</div>
            </div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" id="btn-rem-pick-sound">📁 Chọn file MP3/WAV</button>
              ${customSoundName ? `<button type="button" class="btn btn-sm" id="btn-rem-clear-sound">Về mặc định</button>` : ""}
            </div>
          </div>
        </div>

        ${isNativeAndroid() ? "" : `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.45rem;">
              <h3 class="section-title" style="margin:0;">☁️ Push kiểu Messenger / TikTok (Cloudflare Worker)</h3>
              <span class="badge ${pushCfg.enabled ? "badge-ok" : "badge-muted"}">${pushCfg.enabled ? "✓ Đang bật" : "Chưa bật"}</span>
            </div>
            <p class="small-muted" style="margin:0 0 0.6rem;">Dán URL Cloudflare Worker miễn phí (thư mục <code>on-tap-8-push/</code>) để nhận banner đẩy thẳng từ trên màn hình khi <strong>đóng hẳn trình duyệt / khóa máy</strong>.</p>
            <input type="url" id="rem-worker-url" class="rem-input" placeholder="https://on-tap-8-push.<ten-ban>.workers.dev" value="${escapeHtml(pushCfg.workerUrl)}" />
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:0.6rem;">
              ${pushCfg.enabled
                ? `<button type="button" class="btn btn-sm btn-primary" id="btn-push-test">🧪 Gửi Push thử</button>
                   <button type="button" class="btn btn-sm" id="btn-push-sync">🔄 Đồng bộ lịch</button>
                   <button type="button" class="btn btn-sm" id="btn-push-disable">Tắt Push</button>`
                : `<button type="button" class="btn btn-sm btn-primary" id="btn-push-enable">🔔 Bật Push đóng web</button>`}
            </div>
          </div>
        `}

        <div class="card">
          <h3 class="section-title" style="margin-bottom:0.75rem;">➕ Tạo lịch nhắc mới</h3>
          <div class="rem-form-grid">
            <div>
              <label class="rem-label" for="rem-time-input">Giờ nhắc</label>
              <input type="time" id="rem-time-input" class="rem-input" value="${escapeHtml(remDraft.time)}" />
            </div>
            <div>
              <label class="rem-label" for="rem-sub-input">Mở thẳng môn (khi bấm vào lịch)</label>
              <select id="rem-sub-input" class="rem-select">
                <option value="" ${!remDraft.subId ? "selected" : ""}>Trang chủ (Tất cả môn)</option>
                ${SUBJECTS.map(s => `<option value="${escapeHtml(s.id)}" ${remDraft.subId === s.id ? "selected" : ""}>${escapeHtml(s.icon || "📘")} ${escapeHtml(s.title)}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="margin-top:0.75rem;">
            <span class="rem-label">Lặp lại vào thứ</span>
            <div class="rem-days">
              ${DAY_META.map(m => `<button type="button" class="rem-day-btn ${remDraft.days.includes(m.d) ? "active" : ""}" data-rem-day="${m.d}">${m.lbl}</button>`).join("")}
            </div>
          </div>

          <div style="margin-top:0.75rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.3rem;">
              <label class="rem-label" for="rem-msg-input" style="margin:0;">Nội dung nhắc học</label>
              <button type="button" class="chip-btn" id="btn-rem-random-preset" style="padding:2px 9px;font-size:0.72rem;">🎲 Đổi mẫu vui</button>
            </div>
            <textarea id="rem-msg-input" class="rem-textarea" maxlength="160" placeholder="Ví dụ: Không học đi, coi TikTok hoài à? 👀">${escapeHtml(remDraft.message)}</textarea>
          </div>

          <div style="margin-top:0.65rem;">
            <span class="rem-label">Mẫu vui có sẵn (chạm để điền nhanh)</span>
            <div class="rem-presets">
              ${REMINDER_PRESETS.map((p, idx) => `<button type="button" class="rem-preset-chip" data-rem-preset="${idx}">${escapeHtml(p)}</button>`).join("")}
            </div>
          </div>

          <div class="rem-nag-box ${remDraft.nagEnabled ? "on" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <div>
                <div style="font-size:0.86rem;font-weight:800;color:var(--text-strong);">😠 Chế độ thông báo liên tục làm phiền</div>
                <div class="small-muted">Tự động bắn nhắc dồn dập cho tới khi bạn chịu mở app học (tự tắt khi vào app).</div>
              </div>
              <button type="button" class="rem-toggle-btn ${remDraft.nagEnabled ? "on" : ""}" id="btn-rem-draft-nag">${remDraft.nagEnabled ? "Đang bật" : "Đang tắt"}</button>
            </div>
            ${remDraft.nagEnabled ? `
              <div class="rem-nag-opts">
                <div class="rem-nag-row">
                  <span>Nhắc lại sau:</span>
                  ${[1, 2, 5, 10].map(m => `<button type="button" class="chip-btn ${remDraft.nagIntervalMin === m ? "active" : ""}" data-rem-nag-int="${m}">${m} phút</button>`).join("")}
                </div>
                <div class="rem-nag-row">
                  <span>Tối đa:</span>
                  ${[3, 5, 10, 20].map(c => `<button type="button" class="chip-btn ${remDraft.nagMaxCount === c ? "active" : ""}" data-rem-nag-max="${c}">${c} lần</button>`).join("")}
                </div>
              </div>
            ` : ""}
          </div>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.95rem;">
            <button type="button" class="btn btn-primary" id="btn-rem-add">💾 Lưu lịch nhắc</button>
            <button type="button" class="btn btn-emerald" id="btn-rem-export-draft">📅 Xuất nhanh vào Lịch (.ics)</button>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.7rem;">
            <h3 class="section-title" style="margin:0;">📋 Lịch nhắc đã lưu (${studyReminders.length})</h3>
            ${activeList.length >= 2 ? `<button type="button" class="btn btn-sm btn-primary" id="btn-rem-export-all">📅 Xuất tất cả (${activeList.length}) ra .ics</button>` : ""}
          </div>
          <div class="rem-list">${listHtml}</div>
        </div>
      </div>
    `;
  }

  function renderTopicStatsCard(sub) {
    const rows = getWeakTopics(sub);
    if (!rows.length) return "";
    rows.sort((a, b) => {
      if (b.wrong !== a.wrong) return b.wrong - a.wrong;
      const aa = a.acc === null ? 101 : a.acc;
      const bb = b.acc === null ? 101 : b.acc;
      return aa - bb;
    });
    const html = rows.map(r => {
      const pct = r.acc === null ? 0 : r.acc;
      const isWeak = r.wrong > 0 || (r.acc !== null && r.acc < 70);
      const barCls = r.acc === null ? "" : (r.acc >= 80 ? "" : (r.acc >= 60 ? "mid" : "low"));
      return `
        <div class="topic-row ${isWeak ? "weak" : ""}">
          <div class="topic-row-top">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              ${tagBadge(sub, r.key)}
              ${isWeak ? `<span class="badge badge-warn">⚠️ Cần ôn</span>` : (r.done > 0 && r.acc >= 80 ? `<span class="badge badge-ok">Vững</span>` : "")}
            </div>
            <div class="topic-row-meta">
              <span>${r.done > 0 ? `Đúng ${r.acc}% (${r.right}/${r.done})` : "Chưa làm"}${r.wrong > 0 ? ` · Sai ${r.wrong}` : ""}</span>
              ${r.mcqTotal > 0 ? `<button type="button" class="chip-btn" style="padding:2px 8px;font-size:0.72rem;" data-weak-topic="${escapeHtml(r.key)}">Luyện →</button>` : ""}
            </div>
          </div>
          <div class="topic-bar"><div class="topic-bar-fill ${barCls}" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");
    return `
      <div class="card">
        <h3 class="section-title" style="margin-bottom:0.6rem;">📊 Phân tích chuyên đề &amp; điểm yếu</h3>
        <div class="topic-stats">${html}</div>
      </div>
    `;
  }

  function renderCheatSheet(sub) {
    const letters = ["A", "B", "C", "D", "E"];
    const hasClusters = (sub.clusters || []).length > 0;
    const hasMcq = (sub.mcq || []).length > 0;
    const hasTf = (sub.trueFalse || []).length > 0;
    const hasEssay = (sub.shortAnswers || []).length > 0 || (sub.essays || []).length > 0;
    const hasWt = (sub.writingTopics || []).length > 0;
    const fmtKw = s => escapeHtml(String(s || "")).replace(/\{\{(.+?)\}\}/g, '<span class="sheet-kw">$1</span>');
    const secToggle = (key, label, show) => show
      ? `<button type="button" class="chip-btn ${sheetSections[key] ? "active" : ""}" data-sheet-sec="${key}">${sheetSections[key] ? "✓ " : ""}${label}</button>`
      : "";

    const blocks = [];
    if (hasClusters && sheetSections.clusters) {
      blocks.push(`
        <section class="sheet-block">
          <h3>Cụm từ khóa trọng tâm</h3>
          ${(sub.clusters || []).map(cl => `
            <div class="sheet-item">
              <strong>${escapeHtml(cl.title)}</strong>
              <ul>${cl.items.map(it => `<li>${escapeHtml(it)}</li>`).join("")}</ul>
            </div>
          `).join("")}
        </section>
      `);
    }
    if (hasMcq && sheetSections.mcq) {
      blocks.push(`
        <section class="sheet-block">
          <h3>Bảng đáp án nhanh Trắc nghiệm (${sub.mcq.length} câu)</h3>
          <table class="sheet-table">
            <thead><tr><th style="width:48px;">Câu</th><th>Nội dung &amp; Mẹo nhớ</th><th style="width:36%;">Đáp án đúng</th></tr></thead>
            <tbody>
              ${sub.mcq.map(q => `
                <tr>
                  <td><strong>${escapeHtml(q.num)}</strong></td>
                  <td>${escapeHtml(q.question)}${q.tip ? `<div class="sheet-tip">Mẹo: ${escapeHtml(q.tip)}</div>` : ""}</td>
                  <td><strong>${letters[q.answer] || ""}.</strong> ${escapeHtml(q.options[q.answer] || "")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `);
    }
    if (hasTf && sheetSections.tf) {
      blocks.push(`
        <section class="sheet-block">
          <h3>Đúng / Sai (${sub.trueFalse.length} câu)</h3>
          ${sub.trueFalse.map(g => `
            <div class="sheet-item">
              <strong>${escapeHtml(g.title)}</strong>
              <ul>
                ${g.items.map(it => `<li><strong>${escapeHtml(it.k)})</strong> ${escapeHtml(it.text)} — <span class="${it.ans ? "sheet-ans-ok" : "sheet-ans-err"}">${it.ans ? "ĐÚNG" : "SAI"}</span>${it.why ? ` <span class="sheet-tip">(${escapeHtml(it.why)})</span>` : ""}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </section>
      `);
    }
    if (hasEssay && sheetSections.essay) {
      blocks.push(`
        <section class="sheet-block">
          <h3>Trả lời ngắn &amp; Tự luận</h3>
          ${(sub.shortAnswers || []).filter(s => !s.missing).map(s => `
            <div class="sheet-item">
              <strong>Câu ${escapeHtml(s.num)}:</strong> ${escapeHtml(s.question)}
              <div style="margin-top:3px;"><strong>→</strong> ${fmtKw(s.answerHtml)}</div>
            </div>
          `).join("")}
          ${(sub.essays || []).map(e => `
            <div class="sheet-item">
              <strong>Câu ${escapeHtml(e.num)}${e.pts ? ` (${escapeHtml(e.pts)})` : ""}:</strong> ${escapeHtml(e.question)}
              ${e.mnemonic ? `<div class="sheet-tip"><strong>Khung nhớ:</strong> ${escapeHtml(e.mnemonic)}</div>` : ""}
              <ul>${(e.bullets || []).map(b => `<li>${fmtKw(b)}</li>`).join("")}</ul>
            </div>
          `).join("")}
        </section>
      `);
    }
    if (hasWt && sheetSections.writing) {
      blocks.push(`
        <section class="sheet-block">
          <h3>Đoạn văn mẫu (Writing)</h3>
          ${(sub.writingTopics || []).map(w => `
            <div class="sheet-item">
              <strong>${escapeHtml(w.title)}</strong>
              <p style="margin:4px 0 0;">${escapeHtml(w.sampleText || "")}</p>
            </div>
          `).join("")}
        </section>
      `);
    }

    return `
      <div class="sheet-toolbar">
        <div class="sheet-toolbar-row">
          <button type="button" class="btn btn-sm" id="btn-sheet-back">← Quay lại ${escapeHtml(sub.title)}</button>
          <button type="button" class="btn btn-sm btn-primary" id="btn-sheet-print">🖨️ In / Lưu PDF</button>
        </div>
        <div class="sheet-checks">
          ${secToggle("clusters", "Cụm từ khóa", hasClusters)}
          ${secToggle("mcq", "Trắc nghiệm", hasMcq)}
          ${secToggle("tf", "Đúng/Sai", hasTf)}
          ${secToggle("essay", "Ngắn & Tự luận", hasEssay)}
          ${secToggle("writing", "Bài văn mẫu", hasWt)}
        </div>
      </div>
      <article class="sheet-doc">
        <div class="sheet-head">
          <div>
            <h2>${escapeHtml(sub.title)} — Tóm tắt ôn thi (${escapeHtml(sub.term || "Cuối kì 1")})</h2>
            <p>Ôn tập tổng hợp lớp 8 • In sạch, nền trắng, tối ưu lưu PDF</p>
          </div>
          <span class="small-muted" style="color:#475569;">${escapeHtml(todayStr())}</span>
        </div>
        ${blocks.length ? blocks.join("") : `<p style="color:#64748b;">Chưa chọn mục nào để hiển thị.</p>`}
      </article>
    `;
  }

  // Subject views
  function renderOverview(sub) {
    const st = getSubjectStats(sub);
    const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
    const clustersHtml = (sub.clusters || []).map(cl => `
      <div class="cluster-box">
        <h4>${tagBadge(sub, cl.subject)} ${escapeHtml(cl.title)}</h4>
        <ul>${cl.items.map(it => `<li>${escapeHtml(it)}</li>`).join("")}</ul>
      </div>
    `).join("");

    return `
      ${sub.notice ? `<div class="notice">${sub.notice}</div>` : ""}
      ${renderTempSavePill()}

      <div class="overview-banner">
        <div class="overview-banner-left">
          <div class="overview-icon">${escapeHtml(sub.icon || "📘")}</div>
          <div style="min-width:0;">
            <h2 class="overview-title">${escapeHtml(sub.title)} · ${escapeHtml(sub.term || "Cuối kì 1")}</h2>
            <p class="overview-desc">${escapeHtml(sub.description || "Tổng hợp mẹo nhớ, trắc nghiệm và tự luận trọng tâm.")}</p>
            ${(() => {
              const ex = getSubjectExamInfo(sub.id);
              if (!ex) return "";
              const cls = ex.diffDays === 0 || ex.diffDays === 1 ? "urgent" : (ex.diffDays > 1 && ex.diffDays <= 4 ? "soon" : (ex.diffDays < 0 ? "done" : ""));
              const tail = ex.diffDays === 0 ? "Hôm nay thi!" : ex.diffDays === 1 ? "Ngày mai thi!" : ex.diffDays > 1 ? `còn ${ex.diffDays} ngày` : "đã thi";
              return `<div style="margin-top:6px;"><span class="sub-exam-pill ${cls}">📅 Lịch thi: ${escapeHtml(ex.dayLabel)} (${escapeHtml(ex.time)} · ${ex.duration}p) — ${escapeHtml(tail)}</span></div>`;
            })()}
          </div>
        </div>
        ${ringSvg(pct, 58, 5.5, pct === 100 ? "#10b981" : "var(--cur-accent)")}
      </div>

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

      ${renderTopicStatsCard(sub)}

      <div class="card">
        <h3 class="section-title" style="margin-bottom:12px;">Lộ trình học thuộc nhanh (3 bước)</h3>
        <div class="plan-timeline">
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
        </div>
        <div style="display:flex; gap:8px; margin-top:14px; flex-wrap:wrap;">
          ${st.audioTotal ? `<button class="btn btn-primary" data-jump="audio">🎧 Nghe &amp; Nói (${st.audioTotal} MP3)</button>` : ""}
          <button class="btn ${st.audioTotal ? "" : "btn-primary"}" data-jump="flashcards">Bắt đầu Flashcard</button>
          ${st.mcqTotal >= 4 ? `<button class="btn" data-jump="mcq">✅ Ôn trắc nghiệm</button>` : ""}
          ${st.mcqTotal >= 4 ? `<button class="btn btn-amber" data-jump="exam">⏱ Thi thử (${getExamDefault(sub).count} câu)</button>` : ""}
          <button type="button" class="btn" data-open-sheet="${escapeHtml(sub.id)}">🖨️ Tờ tóm tắt / In PDF</button>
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
    const bm = st.bookmarks || {};
    const deck = buildDeck(sub);
    return deck.filter(c => {
      if (fcFilter === "unmastered") return !st.mastered[c.id];
      if (fcFilter === "bookmarked") return !!bm[c.id];
      if (fcFilter === "essay") return c.kind === "essay" || c.kind === "sa";
      if (fcFilter.startsWith("tag:")) return c.subjectTag === fcFilter.slice(4);
      return true;
    });
  }

  function renderFlashcards(sub) {
    const st = getSubState(sub.id);
    const bm = st.bookmarks || {};
    const deck = buildDeck(sub);
    const filtered = getFilteredDeck(sub);
    const validSet = new Set(filtered.map(c => c.id));
    fcOrder = fcOrder.filter(id => validSet.has(id));
    if (fcOrder.length === 0 && filtered.length > 0) fcOrder = filtered.map(c => c.id);
    if (fcIndex >= fcOrder.length) fcIndex = 0;

    const masteredCount = deck.filter(c => st.mastered[c.id]).length;
    const bmCount = deck.filter(c => bm[c.id]).length;
    const tagEntries = Object.entries(sub.tags || {});
    const filterList = [
      ["all", `Tất cả (${deck.length})`],
      ["unmastered", `Chưa thuộc (${deck.length - masteredCount})`],
      ["bookmarked", `⭐ Đã lưu (${bmCount})`],
      ...tagEntries.map(([k, v]) => [`tag:${k}`, v.label]),
      ...(deck.some(c => c.kind === "essay" || c.kind === "sa") ? [["essay", "Ngắn & Tự luận"]] : [])
    ];
    const chips = filterList.map(([k, lbl]) =>
      `<button class="chip-btn ${fcFilter === k ? "active" : ""}" data-fc-filter="${escapeHtml(k)}">${escapeHtml(lbl)}</button>`
    ).join("");

    const modeBar = `
      <div class="fc-mode-switch" role="tablist" aria-label="Chế độ Flashcard">
        <button type="button" class="fc-mode-btn ${fcMode === "flip" ? "active" : ""}" data-fc-mode="flip">🗂 Thẻ lật</button>
        <button type="button" class="fc-mode-btn ${fcMode === "match" ? "active" : ""}" data-fc-mode="match">🧩 Ghép cặp nhanh</button>
      </div>
    `;

    if (fcMode === "match") {
      if (!matchGame || matchGame.subId !== sub.id) startMatchGame(sub);
      const matchedCount = Object.keys(matchGame.matchedIds).length;
      const elapsedSec = Math.floor(((matchGame.endMs || Date.now()) - matchGame.startMs) / 1000);
      const bestSec = matchBest[sub.id];
      const done = matchedCount >= matchGame.totalPairs && matchGame.totalPairs > 0;
      const wrongSet = new Set(matchGame.wrongPair || []);
      return `
        ${modeBar}
        <div class="filter-strip" style="margin-bottom:0.85rem;">${chips}</div>
        <div class="match-stats">
          <span>⏱ <strong id="match-clock">${formatTime(elapsedSec)}</strong></span>
          <span>Cặp: <strong>${matchedCount}/${matchGame.totalPairs}</strong> · Lượt: <strong>${matchGame.moves}</strong></span>
          <span>${Number.isFinite(bestSec) ? `🏆 Kỷ lục: <strong>${formatTime(bestSec)}</strong>` : "Chưa có kỷ lục"}</span>
          <button type="button" class="btn btn-sm btn-primary" id="btn-match-restart">🔄 Ván mới</button>
        </div>
        ${done ? `
          <div class="summary-card">
            <div class="summary-emoji">🎉</div>
            <h2>Ghép xong ${matchGame.totalPairs}/${matchGame.totalPairs} cặp trong ${formatTime(elapsedSec)}!</h2>
            <p class="sum-sub">Số lượt chọn: <strong>${matchGame.moves}</strong>${Number.isFinite(bestSec) && elapsedSec <= bestSec ? " · 🏆 Phá kỷ lục mới!" : ""}</p>
            <div class="sum-actions" style="margin-top:1rem;">
              <button type="button" class="btn btn-primary" id="btn-match-restart">Chơi ván mới</button>
              <button type="button" class="btn" data-fc-mode="flip">Quay lại thẻ lật</button>
            </div>
          </div>
        ` : `
          <p class="small-muted" style="margin:0 0 0.65rem;">Chạm 1 ô <strong>Câu hỏi</strong> rồi chạm đúng ô <strong>Đáp án</strong> tương ứng!</p>
          <div class="match-grid">
            ${matchGame.tiles.map((tl, idx) => {
              const isMatched = !!matchGame.matchedIds[tl.pairId];
              const isSel = matchGame.selectedIdx === idx;
              const isWrong = wrongSet.has(idx);
              const cls = `match-tile kind-${tl.kind}${isMatched ? " matched" : ""}${isSel ? " selected" : ""}${isWrong ? " wrong" : ""}`;
              return `<button type="button" class="${cls}" data-match-idx="${idx}" ${isMatched ? "disabled" : ""}>
                <span class="match-tile-kind">${tl.kind === "q" ? "❓ Câu hỏi" : "✅ Đáp án"}</span>
                <span>${escapeHtml(tl.text)}</span>
              </button>`;
            }).join("")}
          </div>
        `}
      `;
    }

    if (!fcOrder.length) {
      return `
        ${modeBar}
        <div class="filter-strip" style="margin-bottom:0.85rem;">${chips}</div>
        <div class="card empty-state">
          <p style="font-size:16px; font-weight:700; color:var(--ok-fg);">${fcFilter === "bookmarked" ? "Chưa có thẻ nào được đánh dấu ⭐!" : "Bạn đã thuộc hết nhóm thẻ này!"}</p>
          <button class="btn btn-primary" data-fc-filter="all">Xem lại toàn bộ</button>
        </div>
      `;
    }

    const card = deck.find(c => c.id === fcOrder[fcIndex]);
    const isMastered = !!st.mastered[card.id];
    const isStar = !!bm[card.id];

    return `
      ${modeBar}
      <div class="filter-strip" style="margin-bottom:0.85rem;">
        ${chips}
        <button class="chip-btn" id="btn-fc-shuffle">Xáo trộn</button>
      </div>

      <div class="fc-meta">
        <span>Thẻ <strong>${fcIndex + 1}</strong> / ${fcOrder.length}</span>
        <span style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="star-btn ${isStar ? "on" : ""}" data-toggle-star="${escapeHtml(card.id)}">${isStar ? "⭐ Đã lưu" : "☆ Lưu"}</button>
          ${isMastered ? `<span class="badge badge-ok">Đã thuộc</span>` : `<span class="badge badge-warn">Đang học</span>`}
        </span>
      </div>
      <div class="fc-progress"><div class="fc-progress-fill" style="width:${Math.round(((fcIndex + 1) / fcOrder.length) * 100)}%"></div></div>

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
      <div class="fc-kbd">
        <span><kbd>Space</kbd> Lật thẻ</span>
        <span><kbd>←</kbd> <kbd>→</kbd> Chuyển thẻ</span>
        <span><kbd>1</kbd> Chưa thuộc</span>
        <span><kbd>2</kbd> Đã thuộc</span>
      </div>
    `;
  }

  function getFilteredMcqIds(sub) {
    const st = getSubState(sub.id);
    const bm = st.bookmarks || {};
    const list = sub.mcq || [];
    if (quizFilter === "wrong") return list.filter(q => st.wrongMcq[q.id]).map(q => q.id);
    if (quizFilter === "unmastered") return list.filter(q => !st.mastered[q.id]).map(q => q.id);
    if (quizFilter === "bookmarked") return list.filter(q => bm[q.id]).map(q => q.id);
    if (quizFilter.startsWith("tag:")) return list.filter(q => q.subject === quizFilter.slice(4)).map(q => q.id);
    return list.map(q => q.id);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderExamSetup(sub) {
    const def = getExamDefault(sub);
    const cfg = getExamConfig(sub);
    const st = getSubState(sub.id);
    const pool = getExamPool(sub, cfg.tag);
    const poolLen = pool.length;
    const tagEntries = Object.entries(sub.tags || {});
    const presets = [...new Set(def.presets.filter(n => n >= 4 && n < poolLen))];
    if (poolLen >= 4 && !presets.includes(def.count) && def.count < poolLen) presets.push(def.count);
    presets.sort((a, b) => a - b);
    const timePresets = [15, 30, 45, 60, 90, 0];
    const timeLabel = cfg.minutes === 0 ? "Không giới hạn giờ" : `${cfg.minutes} phút`;
    const last = st.lastExam;
    const exInfo = getSubjectExamInfo(sub.id);

    return `
      <div class="card exam-setup-card">
        <div class="exam-setup-head">
          <div>
            <h2>⏱ Phòng thi thử ${escapeHtml(sub.title)}</h2>
            <p>Cấu hình đề thi riêng cho môn học — mặc định <strong>${def.count} câu / ${def.minutes} phút</strong>${exInfo ? ` (khớp giờ thi thật: ${escapeHtml(exInfo.dayLabel)}, ${escapeHtml(exInfo.time)})` : ""}.</p>
          </div>
          ${last ? `<span class="exam-last-pill">Lần gần nhất: ${Number(last.score).toFixed(1)}/10 (${last.right}/${last.total})</span>` : `<span class="badge">Chế độ kiểm tra</span>`}
        </div>

        <div class="exam-rule-box">
          <strong>Khác với tab Ôn trắc nghiệm:</strong> Khi đang làm bài thi thử, web sẽ <strong>ẩn hoàn toàn đáp án đúng/sai và gợi ý</strong>. Bạn có thể đổi đáp án thoải mái và chỉ chấm điểm khi bấm <strong>Nộp bài &amp; Xem điểm</strong> (hoặc khi hết giờ).
        </div>

        ${tagEntries.length > 1 ? `
          <div class="exam-group">
            <div class="exam-group-label">
              <span>Phạm vi kiến thức</span>
              <span class="sub">Hiện có ${poolLen} câu</span>
            </div>
            <div class="filter-strip">
              <button type="button" class="chip-btn ${cfg.tag === "all" ? "active" : ""}" data-ex-tag="all">Tất cả (${def.total})</button>
              ${tagEntries.map(([k, v]) => {
                const cnt = getExamPool(sub, k).length;
                if (cnt < 4) return "";
                return `<button type="button" class="chip-btn ${cfg.tag === k ? "active" : ""}" data-ex-tag="${escapeHtml(k)}">${escapeHtml(v.label)} (${cnt})</button>`;
              }).join("")}
            </div>
          </div>
        ` : ""}

        <div class="exam-group">
          <div class="exam-group-label">
            <span>Số câu hỏi</span>
            <span class="sub">Từ 4 đến ${poolLen} câu</span>
          </div>
          <div class="filter-strip">
            ${presets.map(n => `<button type="button" class="chip-btn ${cfg.count === n ? "active" : ""}" data-ex-count="${n}">${n} câu</button>`).join("")}
            <button type="button" class="chip-btn ${cfg.count === poolLen ? "active" : ""}" data-ex-count="${poolLen}">Tất cả (${poolLen})</button>
          </div>
          <div class="exam-custom-row">
            <label for="exam-custom-count">Tự nhập số câu:</label>
            <input type="number" class="exam-num-input" id="exam-custom-count" min="4" max="${poolLen}" value="${cfg.count}" />
            <span>/ ${poolLen} câu</span>
          </div>
        </div>

        <div class="exam-group">
          <div class="exam-group-label">
            <span>Thời gian làm bài</span>
            <span class="sub">${cfg.minutes === 0 ? "Tự do căn giờ" : `TB ~${Math.round((cfg.minutes * 60) / Math.max(1, cfg.count))} giây/câu`}</span>
          </div>
          <div class="filter-strip">
            ${timePresets.map(m => `<button type="button" class="chip-btn ${cfg.minutes === m ? "active" : ""}" data-ex-min="${m}">${m === 0 ? "Không giới hạn" : `${m} phút`}</button>`).join("")}
          </div>
        </div>

        <div class="exam-group">
          <div class="exam-group-label">
            <span>Đảo đề</span>
            <span class="sub">Vừa đảo thứ tự câu hỏi vừa đảo đáp án A–D</span>
          </div>
          <div class="filter-strip">
            <button type="button" class="chip-btn ${cfg.shuffle ? "chip-toggle-on" : ""}" id="btn-exam-shuffle">🔀 Đảo câu hỏi &amp; đáp án: ${cfg.shuffle ? "Bật" : "Tắt"}</button>
          </div>
        </div>

        ${(() => {
          const tfPool = getExamTfGroups(sub, cfg.tag);
          const tfItemCnt = tfPool.reduce((s, g) => s + g.items.length, 0);
          if (!(sub.trueFalse || []).length || tfPool.length === 0) return "";
          return `
            <div class="exam-group">
              <div class="exam-group-label">
                <span>Phần Đúng / Sai</span>
                <span class="sub">Có ${tfPool.length} câu (${tfItemCnt} ý) — chấm chung thang điểm 10</span>
              </div>
              <div class="filter-strip">
                <button type="button" class="chip-btn ${cfg.includeTf ? "chip-toggle-on" : ""}" id="btn-exam-tf">☑ Kèm Đúng/Sai (${tfPool.length} câu · ${tfItemCnt} ý): ${cfg.includeTf ? "Bật" : "Tắt"}</button>
              </div>
            </div>
          `;
        })()}

        <div class="exam-start-bar">
          ${(() => {
            const tfOnCnt = cfg.includeTf ? getExamTfGroups(sub, cfg.tag).length : 0;
            const labelCnt = tfOnCnt > 0 ? `${cfg.count} TN + ${tfOnCnt} Đ/S` : `${cfg.count} câu`;
            return `<button type="button" class="btn btn-primary exam-start-btn" id="btn-exam-begin">🚀 Bắt đầu thi thử (${labelCnt} · ${timeLabel})</button>`;
          })()}
          <button type="button" class="btn" data-jump="mcq">Sang Ôn trắc nghiệm</button>
        </div>

        ${Array.isArray(st.examHistory) && st.examHistory.length > 0 ? `
          <div class="exam-history-box">
            <div class="exam-group-label" style="margin-bottom:0.25rem;">
              <span>📊 Lịch sử ${st.examHistory.length} lần thi gần nhất</span>
              <span class="sub">Tốt nhất: ${Math.max(...st.examHistory.map(h => Number(h.score) || 0)).toFixed(1)}/10</span>
            </div>
            <div class="exam-history-list">
              ${st.examHistory.map(h => {
                const sc = Number(h.score) || 0;
                const cls = sc >= 8 ? "good" : sc >= 6.5 ? "mid" : "low";
                return `<span class="exam-hist-chip ${cls}">${sc.toFixed(1)}/10 · ${h.right}/${h.total} (${formatTime(h.spentSec || 0)})</span>`;
              }).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  function renderExam(sub) {
    if (!examState || examState.subId !== sub.id) return renderExamSetup(sub);
    const letters = ["A", "B", "C", "D", "E"];
    const items = examState.items || examState.ids.map(id => ({ type: "mcq", id }));
    const tfGroupIds = examState.tfGroupIds || [];
    const tfAnswers = examState.tfAnswers || {};
    let mcqRight = 0, mcqWrong = 0, mcqAnswered = 0;
    examState.ids.forEach(id => {
      const qq = sub.mcq.find(x => x.id === id);
      const p = examState.answers[id];
      if (typeof p === "number") {
        mcqAnswered++;
        if (qq && p === qq.answer) mcqRight++;
        else mcqWrong++;
      }
    });
    let tfTotalItems = 0, tfRightItems = 0, tfWrongItems = 0, tfAnsweredItems = 0;
    tfGroupIds.forEach(gid => {
      const g = (sub.trueFalse || []).find(x => x.id === gid);
      if (!g) return;
      g.items.forEach(it => {
        tfTotalItems++;
        const v = tfAnswers[`${gid}_${it.k}`];
        if (typeof v === "boolean") {
          tfAnsweredItems++;
          if (v === it.ans) tfRightItems++;
          else tfWrongItems++;
        }
      });
    });
    const totalUnits = examState.ids.length + tfTotalItems;
    const answeredUnits = mcqAnswered + tfAnsweredItems;
    const rightUnits = mcqRight + tfRightItems;
    const wrongUnits = mcqWrong + tfWrongItems;

    let tfNumSeq = 0;
    const sidebarHtml = `
      <aside class="quiz-aside">
        <div class="nav-card">
          <div class="nav-card-head">
            <h3>Danh sách câu hỏi</h3>
            <span>${examState.finished ? "Đã chấm điểm" : `${answeredUnits}/${totalUnits} mục đã chọn`}</span>
          </div>
          <div class="question-grid custom-scroll">
            ${items.map((it, i) => {
              if (it.type === "tf") {
                tfNumSeq++;
                const g = (sub.trueFalse || []).find(x => x.id === it.id);
                const tot = g ? g.items.length : 0;
                const doneCnt = g ? g.items.filter(x => typeof tfAnswers[`${g.id}_${x.k}`] === "boolean").length : 0;
                const okCnt = g ? g.items.filter(x => tfAnswers[`${g.id}_${x.k}`] === x.ans).length : 0;
                let cls = "q-num-btn tf-chip";
                if (!examState.finished && i === examState.index) cls += " current";
                else if (examState.finished) {
                  if (doneCnt === 0) cls += "";
                  else cls += (okCnt === tot ? " right" : (okCnt === 0 ? " wrong" : " partial"));
                } else if (doneCnt === tot && tot > 0) cls += " picked";
                else if (doneCnt > 0) cls += " partial";
                return `<button type="button" class="${cls}" data-ex-jump="${i}" title="Đúng/Sai ${tfNumSeq}">ĐS${tfNumSeq}</button>`;
              }
              const qq = sub.mcq.find(x => x.id === it.id);
              const p = examState.answers[it.id];
              let cls = "q-num-btn";
              if (!examState.finished && i === examState.index) cls += " current";
              else if (examState.finished) {
                if (typeof p === "number") cls += (qq && p === qq.answer ? " right" : " wrong");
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
            <button type="button" class="btn btn-dark" style="margin-top:1rem;" id="btn-exam-reconfig">Đổi cấu hình đề</button>
          ` : `
            <button type="button" class="btn btn-dark" style="margin-top:1rem;" id="btn-ex-submit-now">Nộp bài &amp; Xem điểm</button>
          `}
        </div>
      </aside>
    `;

    if (examState.finished) {
      const reviewRows = examState.ids.map((id, i) => {
        const q = sub.mcq.find(x => x.id === id);
        const ord = examState.optOrders[id] || q.options.map((_, k) => k);
        const pickedOrig = examState.answers[id];
        const ok = pickedOrig === q.answer;
        const pickedDisp = typeof pickedOrig === "number" ? ord.indexOf(pickedOrig) : -1;
        const rightDisp = ord.indexOf(q.answer);
        return `
          <div class="exam-review-row ${ok ? "ok" : (typeof pickedOrig === "number" ? "err" : "")}">
            <div class="small-muted"><strong>Câu ${i + 1}</strong> (Đề cương: Câu ${escapeHtml(q.num)})</div>
            <div style="font-weight:700; color:var(--text-strong); margin:3px 0 4px;">${escapeHtml(q.question)}</div>
            <div class="small-muted" style="color:${ok ? "var(--ok-strong)" : "var(--err-strong)"}; font-weight:600;">
              ${ok
                ? `✅ Bạn chọn ${letters[pickedDisp]}. ${escapeHtml(q.options[pickedOrig])} — Chính xác!`
                : `❌ Bạn chọn: ${pickedDisp >= 0 ? `${letters[pickedDisp]}. ${escapeHtml(q.options[pickedOrig])}` : "Bỏ trống"} · Đáp án đúng: <strong>${letters[rightDisp]}. ${escapeHtml(q.options[q.answer])}</strong>`}
            </div>
            ${q.tip ? `<div class="exam-review-tip"><strong>Giải thích:</strong> ${escapeHtml(q.tip)}</div>` : ""}
          </div>
        `;
      }).join("");
      const tfReviewRows = tfGroupIds.map((gid, gi) => {
        const g = (sub.trueFalse || []).find(x => x.id === gid);
        if (!g) return "";
        return `
          <div class="exam-review-row" style="margin-top:0.5rem;">
            <div class="small-muted"><strong>Đúng/Sai ${gi + 1}</strong> — ${escapeHtml(g.title)}</div>
            ${g.items.map(it => {
              const v = tfAnswers[`${g.id}_${it.k}`];
              const ok = v === it.ans;
              const pickedLbl = typeof v === "boolean" ? (v ? "Đúng" : "Sai") : "Bỏ trống";
              return `
                <div style="margin-top:6px; padding-left:8px; border-left:3px solid ${ok ? "var(--ok-strong)" : "var(--err-strong)"};">
                  <div style="font-size:0.86rem; color:var(--text-strong);"><strong>${escapeHtml(it.k)})</strong> ${escapeHtml(it.text)}</div>
                  <div class="small-muted" style="color:${ok ? "var(--ok-strong)" : "var(--err-strong)"}; font-weight:600;">
                    ${ok ? `✅ Bạn chọn ${pickedLbl} — Chính xác!` : `❌ Bạn chọn: ${pickedLbl} · Đáp án: <strong>${it.ans ? "Đúng" : "Sai"}</strong>`}
                  </div>
                  ${it.why ? `<div class="exam-review-tip">${escapeHtml(it.why)}</div>` : ""}
                </div>
              `;
            }).join("")}
          </div>
        `;
      }).join("");
      const scoreNum = totalUnits ? (rightUnits / totalUnits) * 10 : 0;
      const spentSec = examState.untimed ? (examState.elapsedSec || 0) : Math.max(0, examState.totalSec - examState.secLeft);
      const timeMeta = examState.untimed
        ? `Thời gian làm: ${formatTime(spentSec)}`
        : `Hoàn thành trong ${formatTime(spentSec)} / ${formatTime(examState.totalSec)}`;
      const splitMeta = tfTotalItems > 0 ? ` • TN: ${mcqRight}/${examState.ids.length} · Đ/S: ${tfRightItems}/${tfTotalItems} ý` : "";
      const summaryHtml = renderScoreSummary(
        scoreNum,
        totalUnits,
        rightUnits,
        wrongUnits,
        "Kết quả bài thi thử",
        `${timeMeta}${splitMeta}`,
        `<button type="button" class="btn btn-primary" id="btn-start-exam">Thi lại (đề mới)</button>
         ${mcqWrong > 0 ? `<button type="button" class="btn btn-amber" id="btn-exam-review-wrong">Ôn lại câu TN sai (${mcqWrong})</button>` : ""}
         <button type="button" class="btn" id="btn-exam-reconfig">Đổi cấu hình đề</button>`
      );
      return `
        <div class="quiz-layout">
          <section class="quiz-main">
            ${summaryHtml}
            <div class="card">
              <h3 class="section-title" style="margin-bottom:0.75rem;">Đáp án chi tiết từng câu</h3>
              ${reviewRows}
              ${tfReviewRows ? `<h3 class="section-title" style="margin:1.1rem 0 0.5rem;">Phần Đúng / Sai</h3>${tfReviewRows}` : ""}
            </div>
          </section>
          ${sidebarHtml}
        </div>
      `;
    }

    const curItem = items[examState.index] || items[0];
    const isLast = examState.index === items.length - 1;
    const clockText = examState.untimed ? `⏱ ${formatTime(examState.elapsedSec || 0)}` : `⏱ ${formatTime(Math.max(0, examState.secLeft))}`;
    let cardBody = "";
    if (curItem.type === "tf") {
      const g = (sub.trueFalse || []).find(x => x.id === curItem.id);
      const tfPos = tfGroupIds.indexOf(curItem.id) + 1;
      const topicLabel = (sub.tags && sub.tags[g.subject] && sub.tags[g.subject].label) || "Đúng / Sai";
      cardBody = `
        <div class="q-card-head">
          <span class="q-badge">Đúng/Sai ${tfPos} / ${tfGroupIds.length} (Đề cương: Câu ${escapeHtml(g.num)})</span>
          <span class="q-topic">${escapeHtml(topicLabel)}</span>
        </div>
        <h2 class="q-stem">${escapeHtml(g.title)}</h2>
        ${g.quote ? `<div class="passage-text" style="margin-top:0.35rem; border:1px solid var(--border); background:var(--surface-2); border-radius:0.7rem; padding:0.65rem 0.8rem;">${escapeHtml(g.quote)}</div>` : ""}
        <div class="exam-tf-list">
          ${g.items.map(it => {
            const key = `${g.id}_${it.k}`;
            const val = tfAnswers[key];
            return `
              <div class="exam-tf-item">
                <div class="exam-tf-text"><strong>${escapeHtml(it.k)})</strong> ${escapeHtml(it.text)}</div>
                <div class="exam-tf-btns">
                  <button type="button" class="exam-tf-btn ${val === true ? "selected" : ""}" data-ex-tf-key="${escapeHtml(key)}" data-ex-tf-val="true">Đúng</button>
                  <button type="button" class="exam-tf-btn ${val === false ? "selected" : ""}" data-ex-tf-key="${escapeHtml(key)}" data-ex-tf-val="false">Sai</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else {
      const q = sub.mcq.find(x => x.id === curItem.id);
      const ord = examState.optOrders[q.id] || q.options.map((_, k) => k);
      const pickedOrig = examState.answers[q.id];
      const topicLabel = q.topic || (sub.tags && sub.tags[q.subject] && sub.tags[q.subject].label) || "Thi thử";
      cardBody = `
        <div class="q-card-head">
          <span class="q-badge">Câu ${examState.index + 1} / ${examState.ids.length}${examState.shuffled ? " · Đã đảo" : ` (Đề cương: Câu ${escapeHtml(q.num)})`}</span>
          <span class="q-topic">${escapeHtml(topicLabel)}</span>
        </div>
        ${q.passage ? `<details class="passage-box"><summary>📖 Xem đoạn văn / bài đọc</summary><div class="passage-text">${escapeHtml(q.passage)}</div></details>` : ""}
        <h2 class="q-stem">${escapeHtml(q.question)}</h2>
        <div class="opt-list">
          ${ord.map((origIdx, dispIdx) => `
            <button type="button" class="opt-btn ${pickedOrig === origIdx ? "selected" : ""}" data-exam-opt="${dispIdx}">
              <span class="opt-letter">${letters[dispIdx]}</span>
              <span class="opt-text">${escapeHtml(q.options[origIdx])}</span>
            </button>
          `).join("")}
        </div>
      `;
    }
    return `
      <div class="quiz-layout">
        <section class="quiz-main">
          <div class="stats-bar">
            <div class="stats-inline">
              <div><span class="lbl">Đã chọn:</span><span class="val">${answeredUnits}/${totalUnits}</span></div>
              <div><span class="lbl">Chưa làm:</span><span class="val">${totalUnits - answeredUnits}</span></div>
            </div>
            <div class="stats-bar-actions">
              <span class="timer-pill ${!examState.untimed && examState.secLeft <= 60 ? "danger" : ""}" id="exam-timer">${clockText}</span>
              <button type="button" class="chip-btn" id="btn-exit-exam">Thoát</button>
            </div>
          </div>

          <div class="card">
            ${cardBody}
            <div class="q-nav">
              <button type="button" class="btn" id="btn-ex-prev" ${examState.index <= 0 ? "disabled" : ""}>← Câu trước</button>
              ${isLast
                ? `<button type="button" class="btn btn-emerald" id="btn-ex-submit">Nộp bài &amp; Xem điểm</button>`
                : `<button type="button" class="btn btn-primary" id="btn-ex-next">Câu tiếp →</button>`}
            </div>
          </div>
        </section>
        ${sidebarHtml}
      </div>
    `;
  }

  function renderMcq(sub) {
    const st = getSubState(sub.id);
    const valid = new Set(getFilteredMcqIds(sub));
    quizOrder = quizOrder.filter(id => valid.has(id));
    if (quizOrder.length === 0 && valid.size > 0) quizOrder = getFilteredMcqIds(sub);
    if (quizIndex >= quizOrder.length) quizIndex = 0;

    const bm = st.bookmarks || {};
    const wrongCount = (sub.mcq || []).filter(q => st.wrongMcq[q.id]).length;
    const unmasteredCount = (sub.mcq || []).filter(q => !st.mastered[q.id]).length;
    const bmCount = (sub.mcq || []).filter(q => bm[q.id]).length;
    const tagEntries = Object.entries(sub.tags || {});
    const filterList = [
      ["all", `Tất cả (${(sub.mcq || []).length})`],
      ["unmastered", `Chưa thuộc (${unmasteredCount})`],
      ["wrong", `Câu sai (${wrongCount})`],
      ["bookmarked", `⭐ Đã lưu (${bmCount})`],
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
          <div class="summary-emoji">${quizFilter === "bookmarked" ? "⭐" : "🎉"}</div>
          <h2>${quizFilter === "bookmarked" ? "Chưa có câu hỏi nào được lưu!" : (quizFilter === "unmastered" ? "Bạn đã thuộc sạch toàn bộ câu trắc nghiệm!" : "Không còn câu nào làm sai!")}</h2>
          <p class="sum-sub">${quizFilter === "bookmarked" ? "Bấm nút ☆ Lưu ở góc câu hỏi khó để gom riêng ra ôn nhanh trước giờ thi." : (quizFilter === "unmastered" ? "Xuất sắc! Chuyển sang Thi thử để chốt điểm hoặc xem lại toàn bộ." : "Bạn đã xử lý xong toàn bộ câu sai của môn này.")}</p>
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
          <button type="button" class="btn btn-dark" style="margin-top:1rem;" id="btn-qz-summary">Xem thống kê lượt ôn</button>
        </div>
      </aside>
    `;

    if (quizSummaryOpen) {
      const total = quizOrder.length;
      const scoreNum = total > 0 ? (correctInSet / total) * 10 : 0;
      const summaryHtml = renderScoreSummary(
        scoreNum,
        total,
        correctInSet,
        wrongInSet,
        "Thống kê lượt ôn trắc nghiệm",
        "Đây là thống kê phần ôn luyện (chấm ngay). Muốn kiểm tra thật hãy sang tab Thi thử!",
        `<button type="button" class="btn btn-primary" id="btn-qz-clear">Làm lại toàn bộ ${total} câu</button>
         ${wrongCount > 0 ? `<button type="button" class="btn btn-amber" id="btn-qz-retry-wrong">Chỉ làm lại câu sai (${wrongCount})</button>` : ""}
         ${(sub.mcq || []).length >= 4 ? `<button type="button" class="btn btn-emerald" data-jump="exam">⏱ Vào Thi thử</button>` : ""}
         <button type="button" class="btn" id="btn-qz-back">Xem lại bài ôn</button>`
      );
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
            ${summaryHtml}
          </section>
          ${sidebarHtml}
        </div>
      `;
    }

    const q = sub.mcq.find(x => x.id === quizOrder[quizIndex]);
    const ord = getMcqOptOrder(q);
    const picked = st.mcqAnswers[q.id];
    const hasPicked = typeof picked === "number";
    const rightDispIdx = ord.indexOf(q.answer);
    const isLast = quizIndex === quizOrder.length - 1;
    const topicLabel = q.topic || (sub.tags && sub.tags[q.subject] && sub.tags[q.subject].label) || "Ôn trắc nghiệm";

    const optsHtml = ord.map((origIdx, dispIdx) => {
      let cls = "opt-btn";
      if (hasPicked) {
        if (origIdx === q.answer) cls += " correct";
        else if (origIdx === picked && picked !== q.answer) cls += " wrong";
        else cls += " dimmed";
      }
      return `
        <button type="button" class="${cls}" data-opt-idx="${dispIdx}">
          <span class="opt-letter">${letters[dispIdx]}</span>
          <span class="opt-text">${escapeHtml(q.options[origIdx])}</span>
        </button>
      `;
    }).join("");

    return `
      <div class="quiz-layout">
        <section class="quiz-main">
          <div class="stats-bar">
            <div class="stats-inline">
              <div><span class="lbl">Đã ôn:</span><span class="val">${answeredInSet}/${quizOrder.length}</span></div>
              <div><span class="lbl">Đúng:</span><span class="val val-ok">${correctInSet}</span></div>
              <div><span class="lbl">Sai:</span><span class="val val-err">${wrongInSet}</span></div>
            </div>
            <div class="stats-bar-actions">
              <button type="button" class="chip-btn ${quizShuffled ? "chip-toggle-on" : ""}" id="btn-qz-shuffle">🔀 Đảo đề &amp; đáp án: ${quizShuffled ? "Bật" : "Tắt"}</button>
              ${(sub.mcq || []).length >= 4 ? `<button type="button" class="chip-btn" data-jump="exam">⏱ Sang Thi thử →</button>` : ""}
            </div>
          </div>

          <div class="filter-strip">${chips}</div>

          <div class="card">
            <div class="q-card-head">
              <span class="q-badge">Câu ${quizIndex + 1} / ${quizOrder.length} (Đề cương: Câu ${escapeHtml(q.num)})</span>
              <span style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="q-topic">${escapeHtml(topicLabel)}</span>
                <button type="button" class="master-pill ${st.mastered[q.id] ? "on" : ""}" data-toggle-master-mcq="${escapeHtml(q.id)}">${st.mastered[q.id] ? "✓ Đã thuộc" : "○ Thuộc"}</button>
                <button type="button" class="star-btn ${bm[q.id] ? "on" : ""}" data-toggle-star="${escapeHtml(q.id)}">${bm[q.id] ? "⭐ Đã lưu" : "☆ Lưu"}</button>
              </span>
            </div>
            ${q.passage ? `<details class="passage-box" open><summary>📖 Đoạn văn / bài đọc (chạm để thu gọn)</summary><div class="passage-text">${escapeHtml(q.passage)}</div></details>` : ""}
            <h2 class="q-stem">${escapeHtml(q.question)}</h2>
            <div class="opt-list">${optsHtml}</div>
            ${hasPicked ? `
              <div class="explain-box ${picked === q.answer ? "ok" : "err"}">
                <div class="explain-title">${picked === q.answer ? "✅ Chính xác!" : `❌ Chưa đúng. Đáp án đúng là ${letters[rightDispIdx]}.`}</div>
                <div>${escapeHtml(q.tip || "")}</div>
              </div>
            ` : ""}
            <div class="q-nav">
              <button type="button" class="btn" id="btn-qz-prev" ${quizIndex <= 0 ? "disabled" : ""}>← Câu trước</button>
              ${isLast
                ? `<button type="button" class="btn btn-emerald" id="btn-qz-summary-last">Tổng kết lượt ôn</button>`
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
    const groups = sub.trueFalse || [];
    let totalAll = 0, doneAll = 0, rightAll = 0;
    groups.forEach(g => g.items.forEach(it => {
      totalAll++;
      const p = st.tfAnswers[`${g.id}_${it.k}`];
      if (typeof p === "boolean") { doneAll++; if (p === it.ans) rightAll++; }
    }));
    const todoCount = totalAll - rightAll;
    const pct = totalAll ? Math.round((rightAll / totalAll) * 100) : 0;

    const filterBar = `
      <div class="section-filter-bar">
        <div class="filter-strip">
          <button type="button" class="chip-btn ${tfFilter === "all" ? "active" : ""}" data-tf-filter="all">Tất cả (${totalAll} ý)</button>
          <button type="button" class="chip-btn ${tfFilter === "todo" ? "active" : ""}" data-tf-filter="todo">Chưa đúng (${todoCount})</button>
        </div>
        <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <span class="small-muted">Đạt: <strong>${rightAll}/${totalAll}</strong> (${pct}%)</span>
          ${doneAll > 0 ? `<button type="button" class="btn btn-sm" id="btn-tf-reset-all">Làm lại hết</button>` : ""}
        </div>
      </div>
    `;

    const cardsHtml = groups.map(group => {
      const done = group.items.filter(it => typeof st.tfAnswers[`${group.id}_${it.k}`] === "boolean").length;
      const right = group.items.filter(it => st.tfAnswers[`${group.id}_${it.k}`] === it.ans).length;
      const shownItems = tfFilter === "todo"
        ? group.items.filter(it => st.tfAnswers[`${group.id}_${it.k}`] !== it.ans)
        : group.items;
      if (!shownItems.length) return "";

      const rowsHtml = shownItems.map(it => {
        const key = `${group.id}_${it.k}`;
        const picked = st.tfAnswers[key];
        const answered = typeof picked === "boolean";
        const isCorrect = answered && picked === it.ans;
        const dCls = answered && picked === true ? (it.ans === true ? "picked-ok" : "picked-err") : "";
        const sCls = answered && picked === false ? (it.ans === false ? "picked-ok" : "picked-err") : "";

        return `
          <div class="tf-row ${answered ? (isCorrect ? "is-ok" : "is-err") : ""}">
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

    if (!cardsHtml) {
      return `${filterBar}<div class="card empty-state"><p style="font-size:16px;font-weight:700;color:var(--ok-fg);">🎉 Bạn đã làm đúng sạch toàn bộ ý Đúng / Sai!</p><button type="button" class="btn btn-primary" data-tf-filter="all">Xem lại tất cả</button></div>`;
    }
    return filterBar + cardsHtml;
  }

  // ==================== WRITING STUDIO (ENGLISH PARAGRAPHS) ====================
  function wtCountWords(text) {
    const clean = String(text || "").trim();
    return clean ? clean.split(/\s+/).length : 0;
  }

  function wtNormWord(w) {
    return String(w || "").toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/gi, "");
  }

  function wtSplitSentences(text) {
    return String(text || "").split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
  }

  function wtHighlightConnectors(text) {
    const esc = escapeHtml(text);
    return esc.replace(/\b(Firstly|Secondly|Thirdly|Finally|For example|Moreover|However|Therefore|To sum up|In conclusion|Nowadays)\b/g, m => `<span class="wt-conn">${m}</span>`);
  }

  function wtFirstLetterCue(text) {
    return String(text || "").split(/\s+/).map(tok => {
      const m = tok.match(/^([A-Za-z0-9’']+)(.*)$/);
      if (!m) return escapeHtml(tok);
      const word = m[1], punct = m[2];
      if (word.length <= 2) return escapeHtml(tok);
      return `${escapeHtml(word[0])}${"_".repeat(Math.min(7, word.length - 1))}${escapeHtml(punct)}`;
    }).join(" ");
  }

  function wtDiffTokens(sampleText, userText) {
    const refRaw = String(sampleText || "").trim().split(/\s+/).filter(Boolean);
    const usrRaw = String(userText || "").trim().split(/\s+/).filter(Boolean);
    const refNorm = refRaw.map(wtNormWord);
    const usrNorm = usrRaw.map(wtNormWord);
    const m = refNorm.length, n = usrNorm.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (refNorm[i] && refNorm[i] === usrNorm[j]) dp[i][j] = 1 + dp[i + 1][j + 1];
        else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const out = [];
    let i = 0, j = 0, matched = 0;
    while (i < m && j < n) {
      if (refNorm[i] && refNorm[i] === usrNorm[j]) {
        out.push(`<span class="wt-w-ok">${escapeHtml(refRaw[i])}</span>`);
        matched++; i++; j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        out.push(`<span class="wt-w-miss">${escapeHtml(refRaw[i])}</span>`);
        i++;
      } else {
        out.push(`<span class="wt-w-extra">${escapeHtml(usrRaw[j])}</span>`);
        j++;
      }
    }
    while (i < m) { out.push(`<span class="wt-w-miss">${escapeHtml(refRaw[i])}</span>`); i++; }
    while (j < n) { out.push(`<span class="wt-w-extra">${escapeHtml(usrRaw[j])}</span>`); j++; }
    const pct = m > 0 ? Math.round((matched / m) * 100) : 0;
    return { html: out.join(" "), matched, total: m, pct };
  }

  function renderWritingStudio(sub) {
    const list = sub.writingTopics || [];
    if (!list.length) return "";
    const st = getSubState(sub.id);
    const cards = list.map(w => {
      const ws = getWtState(w.id);
      const done = !!st.mastered[w.id];
      const sents = wtSplitSentences(w.sampleText);
      const [minW, maxW] = w.targetWords || [80, 100];
      const wc = wtCountWords(ws.draft);
      const wcCls = wc >= minW && wc <= maxW ? "ok" : (wc > maxW ? "warn" : "");

      let bodyHtml = "";
      if (ws.mode === "memo") {
        let contentHtml = "";
        if (ws.memLevel === "cloze") {
          contentHtml = `<div class="wt-para-box">${renderClozeHtml(w.clozeText || w.sampleText)}</div>`;
        } else if (ws.memLevel === "sentences") {
          contentHtml = `<div class="wt-sent-list">${sents.map((s, idx) => `<div class="wt-sent-row"><span class="wt-sent-num">${idx + 1}</span><span>${wtHighlightConnectors(s)}</span></div>`).join("")}</div>`;
        } else if (ws.memLevel === "first") {
          contentHtml = `<div class="wt-para-box wt-first-cue">${wtFirstLetterCue(w.sampleText)}</div>`;
        } else {
          contentHtml = `<div class="wt-para-box">${wtHighlightConnectors(w.sampleText)}</div>`;
        }
        bodyHtml = `
          <div class="wt-mem-levels">
            <button type="button" class="chip-btn ${ws.memLevel === "cloze" ? "active" : ""}" data-wt-level="cloze" data-wt-id="${escapeHtml(w.id)}">Che từ khóa</button>
            <button type="button" class="chip-btn ${ws.memLevel === "sentences" ? "active" : ""}" data-wt-level="sentences" data-wt-id="${escapeHtml(w.id)}">Chia câu (${sents.length})</button>
            <button type="button" class="chip-btn ${ws.memLevel === "first" ? "active" : ""}" data-wt-level="first" data-wt-id="${escapeHtml(w.id)}">Chữ cái đầu</button>
            <button type="button" class="chip-btn ${ws.memLevel === "full" ? "active" : ""}" data-wt-level="full" data-wt-id="${escapeHtml(w.id)}">Bài đầy đủ</button>
          </div>
          ${contentHtml}
          ${w.translation ? `<details class="wt-trans"><summary>🇻🇳 Xem bản dịch tiếng Việt</summary><p>${escapeHtml(w.translation)}</p></details>` : ""}
        `;
      } else if (ws.mode === "write") {
        const diff = ws.checked ? wtDiffTokens(w.sampleText, ws.draft) : null;
        const hintHtml = ws.hintSent > 0
          ? `<div class="wt-hint-box"><strong>Gợi ý ${ws.hintSent}/${sents.length} câu đầu:</strong> ${escapeHtml(sents.slice(0, ws.hintSent).join(" "))}</div>`
          : "";
        bodyHtml = `
          <textarea class="wt-textarea" data-wt-draft="${escapeHtml(w.id)}" placeholder="Tự gõ lại đoạn văn bằng tiếng Anh ở đây (vd: There are many disadvantages of online learning...)"></textarea>
          <div class="wt-write-meta">
            <span class="wt-wc-pill ${wcCls}" id="wt-wc-${escapeHtml(w.id)}">${wc} từ (mục tiêu ${minW}–${maxW})</span>
            <span class="small-muted">Không phân biệt chữ hoa/thường &amp; dấu câu khi chấm</span>
          </div>
          <div class="essay-actions">
            <button type="button" class="btn btn-sm btn-primary" data-wt-check="${escapeHtml(w.id)}">✅ Kiểm tra bài viết</button>
            <button type="button" class="btn btn-sm" data-wt-hint="${escapeHtml(w.id)}">💡 Gợi ý câu tiếp (${ws.hintSent}/${sents.length})</button>
            <button type="button" class="btn btn-sm" data-wt-sample-toggle="${escapeHtml(w.id)}">${ws.showSample ? "Ẩn bài mẫu" : "Xem bài mẫu"}</button>
            <button type="button" class="btn btn-sm" data-wt-clear="${escapeHtml(w.id)}">Xóa gõ lại</button>
          </div>
          ${hintHtml}
          ${ws.showSample ? `<div class="wt-para-box" style="margin-top:0.65rem;">${wtHighlightConnectors(w.sampleText)}</div>` : ""}
          ${diff ? `
            <div class="wt-diff-box">
              <div class="wt-diff-head">
                <strong>Kết quả đối chiếu: ${diff.pct}% khớp (${diff.matched}/${diff.total} từ)</strong>
                <span class="small-muted">Xanh: đúng · Cam gạch: thiếu · Đỏ gạch: dư/sai</span>
              </div>
              <div class="wt-diff-text">${diff.html}</div>
            </div>
          ` : ""}
        `;
      } else {
        bodyHtml = `
          <div class="wt-para-box">${wtHighlightConnectors(w.sampleText)}</div>
          ${w.translation ? `<details class="wt-trans" open><summary>🇻🇳 Bản dịch tiếng Việt</summary><p>${escapeHtml(w.translation)}</p></details>` : ""}
        `;
      }

      return `
        <div class="card wt-card ${done ? "mastered" : ""}" data-wt-card="${escapeHtml(w.id)}">
          <div class="sa-head">
            <div>
              ${tagBadge(sub, w.subject)}
              <span class="small-muted" style="margin-left:6px;">${escapeHtml(w.title)}${w.points ? ` · ${escapeHtml(w.points)}` : ""}</span>
            </div>
            ${done ? `<span class="badge badge-ok">Đã thuộc</span>` : ""}
          </div>
          <p class="wt-prompt">${escapeHtml(w.prompt)}</p>
          ${(w.ideas || []).length ? `
            <div class="wt-ideas">
              <strong>💡 Gợi ý ý tưởng:</strong>
              <ul>${w.ideas.map(it => `<li>${escapeHtml(it)}</li>`).join("")}</ul>
            </div>
          ` : ""}
          ${w.mnemonic ? `<div class="mnemonic-box" style="margin-bottom:0.6rem;"><strong>Khung nhớ nhanh:</strong> ${escapeHtml(w.mnemonic)}</div>` : ""}
          <div class="wt-modes" role="tablist">
            <button type="button" class="wt-mode-btn ${ws.mode === "memo" ? "active" : ""}" data-wt-mode="memo" data-wt-id="${escapeHtml(w.id)}">🧠 Học thuộc</button>
            <button type="button" class="wt-mode-btn ${ws.mode === "write" ? "active" : ""}" data-wt-mode="write" data-wt-id="${escapeHtml(w.id)}">✍️ Tự viết</button>
            <button type="button" class="wt-mode-btn ${ws.mode === "sample" ? "active" : ""}" data-wt-mode="sample" data-wt-id="${escapeHtml(w.id)}">📖 Bài mẫu</button>
          </div>
          ${bodyHtml}
          ${w.note ? `<p class="small-muted" style="margin:0.55rem 0 0;">ℹ ${escapeHtml(w.note)}</p>` : ""}
          <div class="essay-actions">
            <button type="button" class="btn btn-sm ${done ? "btn-ok" : "btn-primary"}" data-toggle-master="${escapeHtml(w.id)}">${done ? "✓ Đã thuộc đoạn văn" : "Đánh dấu đã thuộc"}</button>
          </div>
        </div>
      `;
    }).join("");
    return `<h3 class="section-title" style="padding:0 2px 8px;">✍️ Luyện viết &amp; Học thuộc đoạn văn (${list.length} bài)</h3>${cards}`;
  }

  function renderAllWrong() {
    const letters = ["A", "B", "C", "D", "E"];
    if (!allWrongQueue.length) {
      return `
        <div class="summary-card">
          <div class="summary-emoji">🏆</div>
          <h2>Sạch bóng câu sai trên cả ${SUBJECTS.length} môn!</h2>
          <p class="sum-sub">Tuyệt vời — bạn không còn câu trắc nghiệm nào bị đánh dấu sai nữa.</p>
          <div class="sum-actions" style="margin-top:1.25rem;">
            <button type="button" class="btn btn-primary" data-go-home-btn="1">← Về trang chủ</button>
          </div>
        </div>
      `;
    }
    if (allWrongIndex >= allWrongQueue.length) allWrongIndex = 0;
    const item = allWrongQueue[allWrongIndex];
    const sub = SUBJECTS.find(s => s.id === item.subId);
    const q = sub && (sub.mcq || []).find(x => x.id === item.qid);
    if (!sub || !q) return "";
    const key = `${item.subId}:${item.qid}`;
    const picked = allWrongAnswers[key];
    const hasPicked = typeof picked === "number";
    const ord = item.optOrder || q.options.map((_, i) => i);
    const rightDisp = ord.indexOf(q.answer);
    const resolved = allWrongQueue.filter(it => {
      const s = SUBJECTS.find(x => x.id === it.subId);
      const qq = s && s.mcq.find(x => x.id === it.qid);
      return qq && allWrongAnswers[`${it.subId}:${it.qid}`] === qq.answer;
    }).length;

    return `
      <div class="all-wrong-head">
        <div>
          <h2>⚡ Quét câu sai toàn bộ (${allWrongQueue.length} câu)</h2>
          <span class="small-muted">Đã gỡ đúng trong lượt này: <strong>${resolved}</strong> / ${allWrongQueue.length} câu</span>
        </div>
        <button type="button" class="btn btn-sm" data-go-home-btn="1">← Về trang chủ</button>
      </div>
      <div class="card">
        <div class="q-card-head">
          <span class="q-badge">${escapeHtml(sub.icon || "")} ${escapeHtml(sub.title)} · Câu ${allWrongIndex + 1}/${allWrongQueue.length}</span>
          <span class="q-topic">Đề cương: Câu ${escapeHtml(q.num)}</span>
        </div>
        ${q.passage ? `<details class="passage-box" open><summary>📖 Đoạn văn / bài đọc</summary><div class="passage-text">${escapeHtml(q.passage)}</div></details>` : ""}
        <h2 class="q-stem">${escapeHtml(q.question)}</h2>
        <div class="opt-list">
          ${ord.map((origIdx, dispIdx) => {
            let cls = "opt-btn";
            if (hasPicked) {
              if (origIdx === q.answer) cls += " correct";
              else if (origIdx === picked && picked !== q.answer) cls += " wrong";
              else cls += " dimmed";
            }
            return `
              <button type="button" class="${cls}" data-aw-opt="${dispIdx}">
                <span class="opt-letter">${letters[dispIdx]}</span>
                <span class="opt-text">${escapeHtml(q.options[origIdx])}</span>
              </button>
            `;
          }).join("")}
        </div>
        ${hasPicked ? `
          <div class="explain-box ${picked === q.answer ? "ok" : "err"}">
            <div class="explain-title">${picked === q.answer ? "✅ Chính xác — đã gỡ khỏi danh sách câu sai!" : `❌ Vẫn chưa đúng. Đáp án đúng là ${letters[rightDisp]}.`}</div>
            <div>${escapeHtml(q.tip || "")}</div>
          </div>
        ` : ""}
        <div class="q-nav">
          <button type="button" class="btn" id="btn-aw-prev" ${allWrongIndex <= 0 ? "disabled" : ""}>← Câu trước</button>
          <button type="button" class="btn btn-primary" id="btn-aw-next" ${allWrongIndex >= allWrongQueue.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
        </div>
      </div>
    `;
  }

  function renderAllSaved() {
    const letters = ["A", "B", "C", "D", "E"];
    if (!allSavedQueue.length) {
      return `
        <div class="summary-card">
          <div class="summary-emoji">⭐</div>
          <h2>Chưa có câu nào được gắn sao</h2>
          <p class="sum-sub">Khi ôn Trắc nghiệm hoặc Flashcard, bấm nút <strong>☆ Lưu</strong> ở góc câu khó để gom riêng vào đây ôn nước rút trước giờ thi!</p>
          <div class="sum-actions" style="margin-top:1.25rem;">
            <button type="button" class="btn btn-primary" data-go-home-btn="1">← Về trang chủ</button>
          </div>
        </div>
      `;
    }
    if (allSavedIndex >= allSavedQueue.length) allSavedIndex = 0;
    const item = allSavedQueue[allSavedIndex];
    const sub = SUBJECTS.find(s => s.id === item.subId);
    if (!sub) return "";
    const subSt = getSubState(sub.id);
    const isMastered = !!subSt.mastered[item.id];

    let bodyHtml = "";
    if (item.kind === "mcq" && item.mcq) {
      const q = item.mcq;
      const key = `${item.subId}:${item.id}`;
      const picked = allSavedAnswers[key];
      const hasPicked = typeof picked === "number";
      const ord = item.optOrder || q.options.map((_, i) => i);
      const rightDisp = ord.indexOf(q.answer);
      bodyHtml = `
        ${q.passage ? `<details class="passage-box" open><summary>📖 Đoạn văn / bài đọc</summary><div class="passage-text">${escapeHtml(q.passage)}</div></details>` : ""}
        <h2 class="q-stem">${escapeHtml(q.question)}</h2>
        <div class="opt-list">
          ${ord.map((origIdx, dispIdx) => {
            let cls = "opt-btn";
            if (hasPicked) {
              if (origIdx === q.answer) cls += " correct";
              else if (origIdx === picked && picked !== q.answer) cls += " wrong";
              else cls += " dimmed";
            }
            return `<button type="button" class="${cls}" data-as-opt="${dispIdx}">
              <span class="opt-letter">${letters[dispIdx]}</span>
              <span class="opt-text">${escapeHtml(q.options[origIdx])}</span>
            </button>`;
          }).join("")}
        </div>
        ${hasPicked ? `
          <div class="explain-box ${picked === q.answer ? "ok" : "err"}">
            <div class="explain-title">${picked === q.answer ? "✅ Chính xác!" : `❌ Chưa đúng. Đáp án đúng là ${letters[rightDisp]}.`}</div>
            <div>${escapeHtml(q.tip || "")}</div>
          </div>
        ` : ""}
      `;
    } else {
      const c = item.card;
      bodyHtml = `
        <div class="fc-scene" style="margin:0.5rem 0 0.85rem;">
          <div class="fc-card ${allSavedFlipped ? "flipped" : ""}" id="as-fc-card">
            <div class="fc-face fc-front">
              <div class="fc-top"><span class="small-muted">${escapeHtml(c.label)}</span>${tagBadge(sub, c.subjectTag)}</div>
              <div class="fc-q">${escapeHtml(c.front)}</div>
              <div class="fc-hint">Chạm vào thẻ để xem đáp án</div>
            </div>
            <div class="fc-face fc-back">
              <div class="fc-top"><span class="small-muted">Đáp án</span>${tagBadge(sub, c.subjectTag)}</div>
              <div class="fc-ans">${escapeHtml(c.back)}</div>
              ${c.tip ? `<div class="fc-tip"><strong>Mẹo nhớ:</strong> ${escapeHtml(c.tip)}</div>` : ""}
            </div>
          </div>
        </div>
        <div style="display:flex;justify-content:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.5rem;">
          <button type="button" class="btn btn-sm" id="btn-as-flip">${allSavedFlipped ? "Xem câu hỏi" : "Lật đáp án"}</button>
          <button type="button" class="btn btn-sm ${isMastered ? "btn-ok" : "btn-primary"}" id="btn-as-master">${isMastered ? "✓ Đã thuộc" : "Đánh dấu thuộc"}</button>
        </div>
      `;
    }

    return `
      <div class="all-wrong-head">
        <div>
          <h2>⭐ Câu khó đã lưu (${allSavedQueue.length} mục)</h2>
          <span class="small-muted">Gom toàn bộ ${SUBJECTS.length} môn — lướt nhanh trước khi vào phòng thi.</span>
        </div>
        <button type="button" class="btn btn-sm" data-go-home-btn="1">← Về trang chủ</button>
      </div>
      <div class="card">
        <div class="q-card-head">
          <span class="q-badge">${escapeHtml(sub.icon || "")} ${escapeHtml(sub.title)} · Mục ${allSavedIndex + 1}/${allSavedQueue.length}</span>
          <button type="button" class="star-btn on" id="btn-as-unstar">⭐ Bỏ lưu</button>
        </div>
        ${bodyHtml}
        <div class="q-nav">
          <button type="button" class="btn" id="btn-as-prev" ${allSavedIndex <= 0 ? "disabled" : ""}>← Câu trước</button>
          <button type="button" class="btn btn-primary" id="btn-as-next" ${allSavedIndex >= allSavedQueue.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
        </div>
      </div>
    `;
  }

  function renderAllPractice() {
    const letters = ["A", "B", "C", "D", "E"];
    const totalAllBoth = getAllPracticePool("both", "all").length;
    const totalAllMcq = getAllPracticePool("mcq", "all").length;
    const totalAllTf = getAllPracticePool("tf", "all").length;

    if (!apSession) {
      const pool = getAllPracticePool(apSetup.kind, apSetup.subId);
      const poolMcq = pool.filter(x => x.type === "mcq").length;
      const poolTf = pool.filter(x => x.type === "tf").length;
      const tfSubs = SUBJECTS.filter(s => (s.trueFalse || []).length > 0).map(s => s.title).join(", ");
      return `
        <div class="all-wrong-head">
          <div>
            <h2>🎯 Ôn tất cả (Trắc nghiệm + Đúng/Sai)</h2>
            <span class="small-muted">Tổng hợp toàn bộ ${totalAllBoth} câu (${totalAllMcq} TN + ${totalAllTf} ý Đ/S từ ${escapeHtml(tfSubs)}).</span>
          </div>
          <button type="button" class="btn btn-sm" data-go-home-btn="1">← Trang chủ</button>
        </div>
        <div class="card">
          <div class="exam-group" style="margin-top:0;">
            <div class="exam-group-label">
              <span>1. Chọn dạng ôn (2 chế độ)</span>
              <span class="sub">Chấm ngay kèm giải thích</span>
            </div>
            <div class="ap-mode-grid">
              <button type="button" class="ap-mode-card ${apSetup.order === "seq" ? "active" : ""}" data-ap-order="seq">
                <div class="ap-mode-title">📋 Dạng 1: Theo thứ tự</div>
                <div class="ap-mode-desc">Lần lượt từng môn học, từng câu trắc nghiệm rồi đến từng ý Đúng/Sai đúng thứ tự gốc (giữ nguyên A–D).</div>
              </button>
              <button type="button" class="ap-mode-card ${apSetup.order === "shuffle" ? "active" : ""}" data-ap-order="shuffle">
                <div class="ap-mode-title">🔀 Dạng 2: Đảo lộn toàn bộ</div>
                <div class="ap-mode-desc">Trộn ngẫu nhiên lẫn môn học, lẫn Trắc nghiệm &amp; Đúng/Sai, và đảo luôn vị trí đáp án A–D.</div>
              </button>
            </div>
          </div>

          <div class="exam-group">
            <div class="exam-group-label">
              <span>2. Loại câu hỏi</span>
              <span class="sub">Mặc định ôn cả TN + Đ/S</span>
            </div>
            <div class="filter-strip">
              <button type="button" class="chip-btn ${apSetup.kind === "both" ? "active" : ""}" data-ap-kind="both">Cả TN + Đ/S (${getAllPracticePool("both", apSetup.subId).length})</button>
              <button type="button" class="chip-btn ${apSetup.kind === "mcq" ? "active" : ""}" data-ap-kind="mcq">Chỉ Trắc nghiệm (${getAllPracticePool("mcq", apSetup.subId).length})</button>
              <button type="button" class="chip-btn ${apSetup.kind === "tf" ? "active" : ""}" data-ap-kind="tf">Chỉ Đúng / Sai (${getAllPracticePool("tf", apSetup.subId).length})</button>
            </div>
          </div>

          <div class="exam-group">
            <div class="exam-group-label">
              <span>3. Phạm vi môn học</span>
              <span class="sub">Đang chọn: ${pool.length} câu (${poolMcq} TN · ${poolTf} Đ/S)</span>
            </div>
            <div class="filter-strip">
              <button type="button" class="chip-btn ${apSetup.subId === "all" ? "active" : ""}" data-ap-sub="all">Tất cả ${SUBJECTS.length} môn</button>
              ${SUBJECTS.map(s => {
                const cnt = getAllPracticePool(apSetup.kind, s.id).length;
                if (!cnt) return "";
                return `<button type="button" class="chip-btn ${apSetup.subId === s.id ? "active" : ""}" data-ap-sub="${escapeHtml(s.id)}">${escapeHtml(s.icon || "")} ${escapeHtml(s.title)} (${cnt})</button>`;
              }).join("")}
            </div>
          </div>

          <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button type="button" class="btn btn-primary" id="btn-ap-start" ${pool.length === 0 ? "disabled" : ""}>🚀 Bắt đầu ôn ${pool.length} câu (${apSetup.order === "shuffle" ? "Đảo lộn" : "Theo thứ tự"})</button>
          </div>
        </div>
      `;
    }

    const total = apSession.items.length;
    if (!total) {
      return `<div class="card empty-state"><p>Không có câu nào trong bộ lọc này.</p><button type="button" class="btn btn-primary" id="btn-ap-reconfig">Quay lại tùy chọn</button></div>`;
    }

    let answered = 0, right = 0, wrong = 0;
    apSession.items.forEach(it => {
      const a = apSession.answers[it.key];
      if (a === undefined) return;
      answered++;
      const s = SUBJECTS.find(x => x.id === it.subId);
      if (!s) return;
      if (it.type === "mcq") {
        const q = s.mcq.find(x => x.id === it.qid);
        if (q && a === q.answer) right++;
        else wrong++;
      } else {
        const g = (s.trueFalse || []).find(x => x.id === it.gid);
        const stItem = g && g.items.find(x => x.k === it.itemK);
        if (stItem && a === stItem.ans) right++;
        else wrong++;
      }
    });

    if (apSession.summaryOpen) {
      const scoreNum = total ? (right / total) * 10 : 0;
      const modeLbl = apSession.order === "shuffle" ? "Đảo lộn" : "Theo thứ tự";
      return `
        <div class="all-wrong-head">
          <h2>📊 Tổng kết Ôn tất cả (${modeLbl})</h2>
          <button type="button" class="btn btn-sm" data-go-home-btn="1">← Trang chủ</button>
        </div>
        ${renderScoreSummary(
          scoreNum,
          total,
          right,
          wrong,
          `Kết quả lượt ôn tất cả (${modeLbl})`,
          `Đã trả lời ${answered}/${total} câu • Đúng ${right} • Sai ${wrong}.`,
          `<button type="button" class="btn btn-primary" id="btn-ap-resume">Tiếp tục làm</button>
           <button type="button" class="btn btn-amber" id="btn-ap-restart-shuffle">🔀 Đảo lộn làm lại</button>
           <button type="button" class="btn" id="btn-ap-restart-seq">📋 Theo thứ tự lại</button>
           <button type="button" class="btn" id="btn-ap-reconfig">Đổi cấu hình</button>`
        )}
      `;
    }

    if (apSession.index >= total) apSession.index = 0;
    const cur = apSession.items[apSession.index];
    const sub = SUBJECTS.find(x => x.id === cur.subId);
    if (!sub) return "";
    const subSt = getSubState(sub.id);
    const bm = subSt.bookmarks || {};
    const modeLbl = apSession.order === "shuffle" ? "🔀 Đảo lộn" : "📋 Theo thứ tự";
    const pctDone = Math.round((answered / Math.max(1, total)) * 100);
    const isLast = apSession.index === total - 1;

    let cardBody = "";
    if (cur.type === "mcq") {
      const q = sub.mcq.find(x => x.id === cur.qid);
      if (!q) return "";
      const ord = cur.optOrder || q.options.map((_, i) => i);
      const picked = apSession.answers[cur.key];
      const hasPicked = typeof picked === "number";
      const rightDisp = ord.indexOf(q.answer);
      const topicLabel = q.topic || (sub.tags && sub.tags[q.subject] && sub.tags[q.subject].label) || "Trắc nghiệm";
      cardBody = `
        <div class="q-card-head">
          <span class="q-badge">${escapeHtml(sub.icon || "")} ${escapeHtml(sub.title)} · Câu ${apSession.index + 1}/${total}</span>
          <span style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="ap-type-pill">TN · Đề Câu ${escapeHtml(q.num)}</span>
            <span class="q-topic">${escapeHtml(topicLabel)}</span>
            <button type="button" class="star-btn ${bm[q.id] ? "on" : ""}" id="btn-ap-star">${bm[q.id] ? "⭐ Đã lưu" : "☆ Lưu"}</button>
          </span>
        </div>
        ${q.passage ? `<details class="passage-box" open><summary>📖 Đoạn văn / bài đọc</summary><div class="passage-text">${escapeHtml(q.passage)}</div></details>` : ""}
        <h2 class="q-stem">${escapeHtml(q.question)}</h2>
        <div class="opt-list">
          ${ord.map((origIdx, dispIdx) => {
            let cls = "opt-btn";
            if (hasPicked) {
              if (origIdx === q.answer) cls += " correct";
              else if (origIdx === picked && picked !== q.answer) cls += " wrong";
              else cls += " dimmed";
            }
            return `<button type="button" class="${cls}" data-ap-opt="${dispIdx}">
              <span class="opt-letter">${letters[dispIdx]}</span>
              <span class="opt-text">${escapeHtml(q.options[origIdx])}</span>
            </button>`;
          }).join("")}
        </div>
        ${hasPicked ? `
          <div class="explain-box ${picked === q.answer ? "ok" : "err"}">
            <div class="explain-title">${picked === q.answer ? "✅ Chính xác!" : `❌ Chưa đúng. Đáp án đúng là ${letters[rightDisp]}.`}</div>
            <div>${escapeHtml(q.tip || "")}</div>
          </div>
        ` : ""}
      `;
    } else {
      const g = (sub.trueFalse || []).find(x => x.id === cur.gid);
      const it = g && g.items.find(x => x.k === cur.itemK);
      if (!g || !it) return "";
      const picked = apSession.answers[cur.key];
      const hasPicked = typeof picked === "boolean";
      const ok = hasPicked && picked === it.ans;
      const dCls = hasPicked ? (picked === true ? (it.ans === true ? "correct" : "wrong") : (it.ans === true ? "correct" : "dimmed")) : "";
      const sCls = hasPicked ? (picked === false ? (it.ans === false ? "correct" : "wrong") : (it.ans === false ? "correct" : "dimmed")) : "";
      cardBody = `
        <div class="q-card-head">
          <span class="q-badge">${escapeHtml(sub.icon || "")} ${escapeHtml(sub.title)} · Câu ${apSession.index + 1}/${total}</span>
          <span style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="ap-type-pill tf">Đúng / Sai · Câu ${escapeHtml(g.num)}${escapeHtml(it.k)}</span>
            ${tagBadge(sub, g.subject)}
          </span>
        </div>
        <div class="small-muted" style="font-weight:700;margin-bottom:4px;">${escapeHtml(g.title)}</div>
        ${g.quote ? `<div class="tf-quote">${escapeHtml(g.quote)}</div>` : ""}
        <h2 class="q-stem" style="margin-top:0.35rem;"><strong>${escapeHtml(it.k)})</strong> ${escapeHtml(it.text)}</h2>
        <div class="ap-tf-btns">
          <button type="button" class="ap-tf-btn ${dCls}" data-ap-tf="true">✓ Đúng</button>
          <button type="button" class="ap-tf-btn ${sCls}" data-ap-tf="false">✗ Sai</button>
        </div>
        ${hasPicked ? `
          <div class="explain-box ${ok ? "ok" : "err"}">
            <div class="explain-title">${ok ? "✅ Chính xác!" : `❌ Chưa đúng. Đáp án là ${it.ans ? "Đúng" : "Sai"}.`}</div>
            <div>${escapeHtml(it.why || "")}</div>
          </div>
        ` : ""}
      `;
    }

    return `
      <div class="stats-bar" style="margin-bottom:0.85rem;">
        <div class="stats-inline">
          <div><span class="lbl">Chế độ:</span><span class="val">${modeLbl}</span></div>
          <div><span class="lbl">Đã làm:</span><span class="val">${answered}/${total} (${pctDone}%)</span></div>
          <div><span class="lbl">Đúng:</span><span class="val val-ok">${right}</span></div>
          <div><span class="lbl">Sai:</span><span class="val val-err">${wrong}</span></div>
        </div>
        <div class="stats-bar-actions">
          <button type="button" class="chip-btn" id="btn-ap-toggle-order">${apSession.order === "shuffle" ? "📋 Chuyển Theo thứ tự" : "🔀 Đảo lộn hết"}</button>
          <button type="button" class="chip-btn" id="btn-ap-summary">Tổng kết</button>
          <button type="button" class="chip-btn" id="btn-ap-reconfig">Tùy chọn</button>
        </div>
      </div>
      <div class="fc-progress" style="margin-bottom:0.85rem;"><div class="fc-progress-fill" style="width:${Math.round(((apSession.index + 1) / total) * 100)}%"></div></div>
      <div class="card">
        ${cardBody}
        <div class="q-nav" style="flex-wrap:wrap;gap:0.5rem;">
          <button type="button" class="btn" id="btn-ap-prev" ${apSession.index <= 0 ? "disabled" : ""}>← Câu trước</button>
          <div class="ap-jump-row">
            <span class="small-muted">Đi tới:</span>
            <input type="number" id="ap-jump-input" class="ap-jump-input" min="1" max="${total}" value="${apSession.index + 1}" />
            <button type="button" class="btn btn-sm" id="btn-ap-jump">Tới</button>
          </div>
          ${isLast
            ? `<button type="button" class="btn btn-emerald" id="btn-ap-summary">Tổng kết lượt ôn</button>`
            : `<button type="button" class="btn btn-primary" id="btn-ap-next">Câu tiếp →</button>`}
        </div>
      </div>
      <div class="fc-kbd">
        <span><kbd>1–4</kbd> / <kbd>A–D</kbd> Chọn TN</span>
        <span><kbd>D</kbd> Đúng · <kbd>S</kbd> Sai</span>
        <span><kbd>←</kbd> <kbd>→</kbd> Chuyển câu</span>
      </div>
    `;
  }

  function renderSprintPage() {
    let priorityMarked = false;
    let totalWrongAll = 0;
    let totalSavedAll = 0;
    SUBJECTS.forEach(s => {
      const sst = getSubState(s.id);
      totalWrongAll += (s.mcq || []).filter(q => sst.wrongMcq[q.id]).length;
      totalSavedAll += buildDeck(s).filter(c => (sst.bookmarks || {})[c.id]).length;
    });

    const daysHtml = EXAM_SCHEDULE_HK1.map(day => {
      const cd = getExamCountdownInfo(day.date);
      const diff = cd ? cd.diffDays : 99;
      let isPriority = false;
      if (diff >= 0 && !priorityMarked) { isPriority = true; priorityMarked = true; }
      const pill = diff < 0
        ? `<span class="badge badge-ok">✓ Đã thi</span>`
        : diff === 0
          ? `<span class="badge badge-warn">🔥 Hôm nay thi!</span>`
          : diff === 1
            ? `<span class="badge badge-warn">🔥 Ngày mai thi!</span>`
            : `<span class="badge">${isPriority ? "⭐ Ưu tiên · " : ""}Còn ${diff} ngày</span>`;

      const subsHtml = day.items.map(it => {
        const sub = it.subId ? SUBJECTS.find(s => s.id === it.subId) : null;
        if (!sub) {
          return `
            <div class="sprint-sub-block">
              <div class="sprint-sub-top">
                <span class="sprint-sub-name">📝 ${escapeHtml(it.name)} (${it.duration}p · ${escapeHtml(it.time)})</span>
                <span class="badge badge-muted">Ôn đề giấy</span>
              </div>
              <div class="small-muted">Môn này chưa đưa đề lên web — nhớ dành thời gian xem lại vở/đề cương giấy nhé!</div>
            </div>
          `;
        }
        const sst = getSubState(sub.id);
        const stats = getSubjectStats(sub);
        const pct = stats.total ? Math.round((stats.mastered / stats.total) * 100) : 0;
        const wrongCnt = (sub.mcq || []).filter(q => sst.wrongMcq[q.id]).length;
        const unmasteredEs = (sub.essays || []).filter(e => !sst.mastered[e.id]).length;
        const unmasteredTf = (sub.trueFalse || []).reduce((acc, g) => acc + g.items.filter(x => sst.tfAnswers[`${g.id}_${x.k}`] !== x.ans).length, 0);
        const weakList = getWeakTopics(sub).filter(r => r.wrong > 0 || (r.acc !== null && r.acc < 70));
        weakList.sort((a, b) => b.wrong - a.wrong);
        const topWeak = weakList[0];

        const tasks = [];
        if (wrongCnt > 0) {
          tasks.push(`<button type="button" class="sprint-task-btn warn" data-sprint-sub="${escapeHtml(sub.id)}" data-sprint-tab="mcq" data-sprint-filter="wrong">⚡ Quét ${wrongCnt} câu sai</button>`);
        }
        if (topWeak && topWeak.mcqTotal > 0) {
          tasks.push(`<button type="button" class="sprint-task-btn amber" data-sprint-sub="${escapeHtml(sub.id)}" data-sprint-tab="mcq" data-sprint-filter="tag:${escapeHtml(topWeak.key)}">🎯 Chuyên đề yếu: ${escapeHtml(topWeak.label)}</button>`);
        }
        if (unmasteredTf > 0) {
          tasks.push(`<button type="button" class="sprint-task-btn" data-sprint-sub="${escapeHtml(sub.id)}" data-sprint-tab="tf">☑ Còn ${unmasteredTf} ý Đ/S</button>`);
        }
        if (unmasteredEs > 0) {
          tasks.push(`<button type="button" class="sprint-task-btn" data-sprint-sub="${escapeHtml(sub.id)}" data-sprint-tab="essay">✍️ ${unmasteredEs} Tự luận chưa thuộc</button>`);
        }
        if ((sub.mcq || []).length >= 4) {
          tasks.push(`<button type="button" class="sprint-task-btn ${pct >= 80 && wrongCnt === 0 ? "ok" : ""}" data-sprint-sub="${escapeHtml(sub.id)}" data-sprint-tab="exam">⏱ Thi thử (${getExamDefault(sub).minutes}p)</button>`);
        }
        tasks.push(`<button type="button" class="sprint-task-btn" data-sprint-sub="${escapeHtml(sub.id)}" data-sprint-tab="sheet">🖨️ Tóm tắt</button>`);

        return `
          <div class="sprint-sub-block">
            <div class="sprint-sub-top">
              <div>
                <div class="sprint-sub-name">${escapeHtml(sub.icon || "📘")} ${escapeHtml(sub.title)} · <span class="small-muted">${escapeHtml(it.time)} (${it.duration}p)</span></div>
                <div class="small-muted">Đã thuộc ${stats.mastered}/${stats.total} thẻ (${pct}%)${wrongCnt > 0 ? ` · Sai ${wrongCnt} câu` : ""}</div>
              </div>
              <span class="badge ${pct >= 80 ? "badge-ok" : "badge-warn"}">${pct}%</span>
            </div>
            <div class="sprint-tasks">${tasks.join("")}</div>
          </div>
        `;
      }).join("");

      return `
        <section class="sprint-day-card ${isPriority ? "priority" : ""}">
          <div class="sprint-day-head">
            <span class="sprint-day-title">${escapeHtml(day.dayLabel)}</span>
            ${pill}
          </div>
          ${subsHtml}
        </section>
      `;
    }).join("");

    return `
      <div class="sprint-hero">
        <div>
          <h2>🚀 Lộ trình ôn nước rút HK1</h2>
          <p>Tự sắp thứ tự ưu tiên theo lịch thi 04–07/01/2027 và số câu bạn đang sai / chưa thuộc.</p>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:0.65rem;">
            <button type="button" class="btn btn-sm" data-open-all-practice="shuffle">🎯 Ôn tất cả (Đảo lộn TN + Đ/S)</button>
            ${totalWrongAll > 0 ? `<button type="button" class="btn btn-sm" data-open-all-wrong="1">⚡ Quét ${totalWrongAll} câu sai toàn bộ</button>` : ""}
            ${totalSavedAll > 0 ? `<button type="button" class="btn btn-sm" data-open-all-saved="1">⭐ Ôn ${totalSavedAll} câu đã lưu</button>` : ""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-go-home-btn="1">← Trang chủ</button>
      </div>
      ${daysHtml}
    `;
  }

  function renderShortAndEssay(sub) {
    const st = getSubState(sub.id);
    const shortList = sub.shortAnswers || [];
    const essayList = sub.essays || [];
    const trackableSa = shortList.filter(s => !s.missing);
    const totalCount = trackableSa.length + essayList.length;
    const masteredCount = trackableSa.filter(s => st.mastered[s.id]).length + essayList.filter(e => st.mastered[e.id]).length;
    const unmasteredCount = Math.max(0, totalCount - masteredCount);

    const shownShort = shortList.filter(sa => {
      if (essayFilter === "all" || sa.missing) return essayFilter === "all";
      const done = !!st.mastered[sa.id];
      return essayFilter === "mastered" ? done : !done;
    });
    const shownEssay = essayList.filter(es => {
      if (essayFilter === "all") return true;
      const done = !!st.mastered[es.id];
      return essayFilter === "mastered" ? done : !done;
    });
    const writingHtml = essayFilter === "mastered" ? "" : renderWritingStudio(sub);

    const saHtml = shownShort.map(sa => {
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

    const esHtml = shownEssay.map(es => {
      const done = !!st.mastered[es.id];
      const kws = extractEssayKeywords(es);
      const ew = getEwState(es.id);
      const hideAns = ew.open && !ew.checked && !ew.peek;
      const grade = ew.checked ? gradeEssayDraft(es, ew.draft) : null;
      return `
        <div class="card essay-card ${done ? "mastered" : ""}">
          <div class="sa-head">
            <div>
              ${tagBadge(sub, es.subject)}
              <span class="small-muted" style="margin-left:6px;">Câu ${es.num}${es.pts ? ` (${escapeHtml(es.pts)})` : ""}</span>
            </div>
            ${done ? `<span class="badge badge-ok">Đã thuộc</span>` : ""}
          </div>
          <p class="sa-q" style="margin-top:6px;">${escapeHtml(es.question)}</p>
          ${es.blurNote ? `<div class="small-muted" style="margin-top:3px;">(Khôi phục từ ảnh mờ — nên đối chiếu đề giấy)</div>` : ""}
          ${hideAns ? `<div class="small-muted" style="margin:6px 0; font-style:italic;">🔒 Đang ẩn đáp án để bạn tự nhớ &amp; gõ lại ý chính bên dưới.</div>` : `
            ${es.mnemonic ? `<div class="mnemonic-box"><strong>💡 Khung nhớ nhanh:</strong> ${escapeHtml(es.mnemonic)}</div>` : ""}
            <ul class="essay-list">${(es.bullets || []).map(b => `<li>${renderClozeHtml(b)}</li>`).join("")}</ul>
          `}
          ${ew.open ? `
            <div class="ew-box">
              <textarea class="ew-textarea" data-ew-draft="${escapeHtml(es.id)}" placeholder="Tự gõ lại các ý chính / công thức từ trí nhớ rồi bấm Chấm từ khóa..."></textarea>
              <div class="ew-actions">
                <button type="button" class="btn btn-sm btn-primary" data-ew-check="${escapeHtml(es.id)}">✓ Chấm từ khóa (${kws.length} ý)</button>
                <button type="button" class="btn btn-sm" data-ew-peek="${escapeHtml(es.id)}">${ew.peek ? "Ẩn đáp án" : "👁 Xem đáp án"}</button>
                <button type="button" class="btn btn-sm" data-ew-clear="${escapeHtml(es.id)}">Xóa</button>
                <button type="button" class="btn btn-sm" data-ew-toggle="${escapeHtml(es.id)}">Đóng</button>
              </div>
              ${grade ? `
                <div class="ew-result">
                  <div class="ew-score-row">
                    <span>Kết quả: ${grade.matched}/${grade.total} ý chính (${grade.pct}%)</span>
                    <span class="badge ${grade.pct >= 80 ? "badge-ok" : "badge-warn"}">${grade.pct >= 80 ? "Rất chắc!" : "Bổ sung ý đỏ"}</span>
                  </div>
                  <div class="ew-chips">
                    ${grade.results.map(r => `<span class="ew-chip ${r.ok ? "ok" : "miss"}">${r.ok ? "✅" : "❌"} ${escapeHtml(r.kw)}</span>`).join("")}
                  </div>
                </div>
              ` : ""}
            </div>
          ` : ""}
          <div class="essay-actions">
            <button class="btn btn-sm ${done ? "btn-ok" : "btn-primary"}" data-toggle-master="${escapeHtml(es.id)}">${done ? "✓ Đã thuộc" : "Đánh dấu đã thuộc"}</button>
            ${kws.length > 0 ? `<button type="button" class="btn btn-sm" data-ew-toggle="${escapeHtml(es.id)}">${ew.open ? "Ẩn khung tự viết" : "✍️ Tự viết & chấm ý"}</button>` : ""}
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="section-filter-bar">
        <div class="filter-strip">
          <button type="button" class="chip-btn ${essayFilter === "all" ? "active" : ""}" data-es-filter="all">Tất cả (${totalCount})</button>
          <button type="button" class="chip-btn ${essayFilter === "unmastered" ? "active" : ""}" data-es-filter="unmastered">Chưa thuộc (${unmasteredCount})</button>
          <button type="button" class="chip-btn ${essayFilter === "mastered" ? "active" : ""}" data-es-filter="mastered">Đã thuộc (${masteredCount})</button>
        </div>
        <button class="btn btn-sm btn-primary" id="btn-toggle-cloze">${clozeHidden ? "Hiện hết từ khóa" : "Che hết để tự nhẩm"}</button>
      </div>
      ${writingHtml}
      ${shownShort.length ? `<div class="card"><h3 class="section-title" style="margin-bottom:10px;">Trả lời ngắn</h3>${saHtml}</div>` : ""}
      ${shownEssay.length ? `<h3 class="section-title" style="padding:0 2px 8px;">Tự luận</h3>${esHtml}` : ""}
      ${!shownShort.length && !shownEssay.length && !writingHtml ? `<div class="card empty-state"><p style="font-size:15px;font-weight:700;color:var(--ok-fg);">${essayFilter === "unmastered" ? "🎉 Bạn đã thuộc hết toàn bộ câu Ngắn &amp; Tự luận!" : "Chưa có câu nào trong nhóm này."}</p><button type="button" class="btn btn-primary" data-es-filter="all">Xem tất cả</button></div>` : ""}
    `;
  }

  function renderAudioTopics(sub) {
    const st = getSubState(sub.id);
    const list = sub.audioTopics || [];
    const cardsHtml = list.map(a => {
      const done = !!st.mastered[a.id];
      return `
        <div class="card audio-card ${done ? "mastered" : ""}" data-audio-card="${escapeHtml(a.id)}">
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
                  <div class="qa-q"><span class="qa-part-pill">${escapeHtml(item.part)}</span>${escapeHtml(item.q)}</div>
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
    renderBottomNav();
    const content = document.getElementById("app-content");
    if (allPracticeMode) {
      content.innerHTML = renderAllPractice();
      animateViewChange(content, `all:practice:${apSession ? (apSession.summaryOpen ? "sum" : "live") : "setup"}`);
      const cur = apSession && !apSession.summaryOpen && apSession.items[apSession.index];
      const curSub = cur && SUBJECTS.find(s => s.id === cur.subId);
      if (curSub && curSub.hasMath) typesetMath(content);
      return;
    }
    if (allWrongMode) {
      content.innerHTML = renderAllWrong();
      animateViewChange(content, "all:wrong");
      const cur = allWrongQueue[allWrongIndex];
      const curSub = cur && SUBJECTS.find(s => s.id === cur.subId);
      if (curSub && curSub.hasMath) typesetMath(content);
      return;
    }
    if (allSavedMode) {
      content.innerHTML = renderAllSaved();
      animateViewChange(content, "all:saved");
      const cur = allSavedQueue[allSavedIndex];
      const curSub = cur && SUBJECTS.find(s => s.id === cur.subId);
      if (curSub && curSub.hasMath) typesetMath(content);
      return;
    }
    if (sprintMode) {
      content.innerHTML = renderSprintPage();
      animateViewChange(content, "sprint");
      return;
    }
    if (remindersMode) {
      content.innerHTML = renderRemindersPage();
      animateViewChange(content, "reminders");
      return;
    }
    const sub = getCurrentSubject();
    if (!sub) {
      content.innerHTML = renderHome();
      animateViewChange(content, "home");
      return;
    }
    if (examState && examState.subId === sub.id) {
      content.innerHTML = renderExam(sub);
      animateViewChange(content, `exam:${sub.id}:${examState.finished ? "done" : "live"}`);
      if (sub.hasMath) typesetMath(content);
      return;
    }
    if (activeTab === "overview") content.innerHTML = renderOverview(sub);
    else if (activeTab === "sheet") content.innerHTML = renderCheatSheet(sub);
    else if (activeTab === "audio") content.innerHTML = renderAudioTopics(sub);
    else if (activeTab === "flashcards") content.innerHTML = renderFlashcards(sub);
    else if (activeTab === "mcq") content.innerHTML = renderMcq(sub);
    else if (activeTab === "exam") content.innerHTML = renderExam(sub);
    else if (activeTab === "tf") content.innerHTML = renderTrueFalse(sub);
    else if (activeTab === "essay") {
      content.innerHTML = renderShortAndEssay(sub);
      (sub.writingTopics || []).forEach(w => {
        const ta = content.querySelector(`[data-wt-draft="${w.id}"]`);
        if (ta) ta.value = getWtState(w.id).draft || "";
      });
      (sub.essays || []).forEach(es => {
        const ta = content.querySelector(`[data-ew-draft="${es.id}"]`);
        if (ta) ta.value = getEwState(es.id).draft || "";
      });
    }
    animateViewChange(content, `${sub.id}:${activeTab}`);
    if (sub.hasMath) typesetMath(content);
  }

  function startExam(sub) {
    stopExamTimer();
    const cfg = getExamConfig(sub);
    const pool = getExamPool(sub, cfg.tag);
    const count = Math.min(cfg.count, pool.length);
    const pickedQs = cfg.shuffle
      ? (cfg.tag === "all" ? pickBalancedExamQuestions(sub, pool, count) : shuffle(pool).slice(0, count))
      : pool.slice(0, count);
    const ids = pickedQs.map(q => q.id);
    const optOrders = {};
    pickedQs.forEach(q => { optOrders[q.id] = buildOptOrder(q, cfg.shuffle); });
    const tfPool = cfg.includeTf ? getExamTfGroups(sub, cfg.tag) : [];
    const tfGroupIds = (cfg.shuffle ? shuffle(tfPool) : tfPool).map(g => g.id);
    const items = [
      ...ids.map(id => ({ type: "mcq", id })),
      ...tfGroupIds.map(id => ({ type: "tf", id }))
    ];
    const untimed = cfg.minutes === 0;
    const totalSec = untimed ? 0 : cfg.minutes * 60;
    activeTab = "exam";
    examState = {
      subId: sub.id,
      ids,
      tfGroupIds,
      items,
      optOrders,
      shuffled: !!cfg.shuffle,
      index: 0,
      answers: {},
      tfAnswers: {},
      untimed,
      totalSec,
      secLeft: totalSec,
      elapsedSec: 0,
      finished: false,
      timerId: setInterval(() => {
        if (!examState || examState.finished) return stopExamTimer();
        examState.elapsedSec++;
        if (!examState.untimed) examState.secLeft = Math.max(0, examState.secLeft - 1);
        const el = document.getElementById("exam-timer");
        if (el) {
          el.textContent = examState.untimed
            ? `⏱ ${formatTime(examState.elapsedSec)}`
            : `⏱ ${formatTime(examState.secLeft)}`;
          el.classList.toggle("danger", !examState.untimed && examState.secLeft <= 60);
        }
        if (!examState.untimed && examState.secLeft <= 0) submitExam();
      }, 1000)
    };
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function askSubmitExam() {
    if (!examState || examState.finished) return;
    const sub = getCurrentSubject();
    let unanswered = examState.ids.filter(id => typeof examState.answers[id] !== "number").length;
    if (sub && examState.tfGroupIds && examState.tfGroupIds.length) {
      const tfa = examState.tfAnswers || {};
      examState.tfGroupIds.forEach(gid => {
        const g = (sub.trueFalse || []).find(x => x.id === gid);
        if (!g) return;
        g.items.forEach(it => { if (typeof tfa[`${gid}_${it.k}`] !== "boolean") unanswered++; });
      });
    }
    if (unanswered === 0) { submitExam(); return; }
    openModal("Nộp bài thi thử?", `
      <p style="margin:0; font-size:0.9rem; color:var(--text-muted);">Bạn còn <strong>${unanswered} mục chưa chọn đáp án</strong>. Nộp bài ngay bây giờ hay quay lại làm tiếp?</p>
      <div class="modal-actions">
        <button type="button" class="btn" id="btn-modal-keep-exam">Làm tiếp</button>
        <button type="button" class="btn btn-emerald" id="btn-modal-submit-exam">Nộp bài ngay</button>
      </div>
    `);
    document.getElementById("btn-modal-keep-exam").onclick = closeModal;
    document.getElementById("btn-modal-submit-exam").onclick = () => {
      closeModal();
      submitExam();
    };
  }

  function submitExam() {
    const sub = getCurrentSubject();
    if (!examState || !sub) return;
    stopExamTimer();
    examState.finished = true;
    const st = getSubState(sub.id);
    let examRight = 0;
    let totalUnits = examState.ids.length;
    let answeredUnits = 0;
    for (const id of examState.ids) {
      const q = sub.mcq.find(x => x.id === id);
      const picked = examState.answers[id];
      if (!q) continue;
      if (typeof picked === "number") answeredUnits++;
      if (picked === q.answer) {
        examRight++;
        delete st.wrongMcq[id];
        st.mastered[id] = true;
        clearReminder(sub.id, id);
      } else {
        st.wrongMcq[id] = true;
        delete st.mastered[id];
        queueWrongReminder(sub, id, `Câu ${q.num}`, q.question, q.cue || q.options[q.answer]);
      }
    }
    const tfa = examState.tfAnswers || {};
    (examState.tfGroupIds || []).forEach(gid => {
      const g = (sub.trueFalse || []).find(x => x.id === gid);
      if (!g) return;
      g.items.forEach(it => {
        totalUnits++;
        const k = `${g.id}_${it.k}`;
        const v = tfa[k];
        if (typeof v === "boolean") answeredUnits++;
        if (v === it.ans) {
          examRight++;
          clearReminder(sub.id, k);
        } else {
          const cue = `${it.ans ? "Đúng" : "Sai"}${it.why ? " — " + it.why.replace(/^(Đúng|Sai)\s*[—–-]?\s*/i, "") : ""}`;
          queueWrongReminder(sub, k, `Câu ${g.num}${it.k}`, it.text, cue);
        }
      });
    });
    const examScore = totalUnits ? (examRight / totalUnits) * 10 : 0;
    const spentSec = examState.untimed ? (examState.elapsedSec || 0) : Math.max(0, examState.totalSec - examState.secLeft);
    st.lastExam = { score: examScore, right: examRight, total: totalUnits, spentSec, ts: Date.now() };
    if (!Array.isArray(st.examHistory)) st.examHistory = [];
    st.examHistory.unshift(st.lastExam);
    st.examHistory = st.examHistory.slice(0, 5);
    saveState(true);
    bumpDailyGoal(Math.max(1, answeredUnits));
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (examScore >= 8) launchConfetti();
    recordStudyAction("");
  }

  // Modal helpers
  function openResetModal() {
    const sub = getCurrentSubject();
    const desc = sub
      ? (activeTab === "mcq"
          ? `Toàn bộ đáp án đã chọn trong lượt ôn trắc nghiệm môn <strong>${escapeHtml(sub.title)}</strong> sẽ được xóa để bạn luyện lại từ đầu.`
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
      if (sub && activeTab === "mcq") {
        const st = getSubState(sub.id);
        for (const id of quizOrder) delete st.mcqAnswers[id];
        quizSummaryOpen = false;
        quizIndex = 0;
        saveState(false);
        showToast("Đã làm mới lượt ôn trắc nghiệm!");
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
    if (e.target.closest("#btn-hdr-theme")) {
      cycleThemePref();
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

  document.getElementById("bottom-nav")?.addEventListener("click", e => {
    const b = e.target.closest(".bnav-btn");
    if (!b || !currentSubId) return;
    stopExamTimer();
    examState = null;
    quizSummaryOpen = false;
    activeTab = b.dataset.tab;
    navigate(currentSubId, activeTab);
  });

  document.getElementById("modal-root").addEventListener("click", e => {
    if (e.target.id === "modal-root" || e.target.closest("#modal-close")) closeModal();
  });

  document.getElementById("reminder-banner").addEventListener("click", () => {
    hideReminderBanner();
  });

  document.getElementById("app-content").addEventListener("input", e => {
    if (e.target.dataset && e.target.dataset.ewDraft) {
      const eid = e.target.dataset.ewDraft;
      const ew = getEwState(eid);
      ew.draft = e.target.value;
      ew.checked = false;
      return;
    }
    if (e.target.dataset && e.target.dataset.wtDraft) {
      const wid = e.target.dataset.wtDraft;
      const ws = getWtState(wid);
      ws.draft = e.target.value;
      ws.checked = false;
      const wc = wtCountWords(ws.draft);
      const pill = document.getElementById(`wt-wc-${wid}`);
      const sub = getCurrentSubject();
      const topic = sub && (sub.writingTopics || []).find(x => x.id === wid);
      if (pill && topic) {
        const [minW, maxW] = topic.targetWords || [80, 100];
        pill.textContent = `${wc} từ (mục tiêu ${minW}–${maxW})`;
        pill.className = "wt-wc-pill" + (wc >= minW && wc <= maxW ? " ok" : (wc > maxW ? " warn" : ""));
      }
      return;
    }
    if (e.target.id === "exam-custom-count") {
      const sub = getCurrentSubject();
      if (!sub) return;
      const cfg = getExamConfig(sub);
      const poolLen = getExamPool(sub, cfg.tag).length;
      const val = parseInt(e.target.value, 10);
      if (Number.isFinite(val)) {
        cfg.count = Math.max(Math.min(4, poolLen), Math.min(poolLen, val));
        const btn = document.getElementById("btn-exam-begin");
        if (btn) {
          const timeLabel = cfg.minutes === 0 ? "Không giới hạn giờ" : `${cfg.minutes} phút`;
          const tfOnCnt = cfg.includeTf ? getExamTfGroups(sub, cfg.tag).length : 0;
          const labelCnt = tfOnCnt > 0 ? `${cfg.count} TN + ${tfOnCnt} Đ/S` : `${cfg.count} câu`;
          btn.textContent = `🚀 Bắt đầu thi thử (${labelCnt} · ${timeLabel})`;
        }
      }
      return;
    }
    if (e.target.id === "rem-msg-input") {
      remDraft.message = e.target.value;
      return;
    }
    if (e.target.id === "rem-time-input") {
      remDraft.time = e.target.value || "19:30";
      return;
    }
    if (e.target.id === "rem-sub-input") {
      remDraft.subId = e.target.value || "";
      return;
    }
    if (e.target.id === "rem-worker-url") {
      pushCfg.workerUrl = String(e.target.value || "").trim().replace(/\/+$/, "");
      savePushCfg();
      return;
    }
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

  document.getElementById("app-content").addEventListener("change", e => {
    if (e.target.id === "rem-time-input") remDraft.time = e.target.value || "19:30";
    if (e.target.id === "rem-sub-input") remDraft.subId = e.target.value || "";
  });

  document.getElementById("app-content").addEventListener("click", e => {
    const t = e.target;
    const sub = getCurrentSubject();

    // Home & All-Wrong & Reminders actions
    if (t.closest("#btn-open-goals") || t.closest("#btn-open-goals-cfg")) { openGoalModal(); return; }
    if (t.closest("#btn-open-reminders")) {
      stopExamTimer();
      examState = null;
      location.hash = "#/reminders";
      return;
    }
    if (remindersMode) {
      if (t.closest("[data-go-home-btn]")) { navigate(null); return; }
      if (t.id === "btn-rem-perm") { requestNotifPermission(); return; }
      if (t.id === "btn-rem-exact-perm") {
        if (isNativeAndroid() && typeof window.AndroidNotify.requestExactAlarm === "function") {
          try { window.AndroidNotify.requestExactAlarm(); } catch (_) {}
        }
        return;
      }
      if (t.id === "btn-rem-check-update") { checkOnlineWebUpdate(); return; }
      if (t.id === "btn-rem-stop-nag") { ackAllNags(false); return; }
      if (t.id === "btn-rem-pick-sound") {
        if (isNativeAndroid() && typeof window.AndroidNotify.pickSound === "function") {
          try { window.AndroidNotify.pickSound(); } catch (_) {}
        } else {
          document.getElementById("rem-sound-input")?.click();
        }
        return;
      }
      if (t.id === "btn-rem-clear-sound") { clearCustomSoundPref(); return; }
      if (t.id === "btn-rem-draft-nag") {
        remDraft.nagEnabled = !remDraft.nagEnabled;
        render();
        return;
      }
      const nagIntBtn = t.closest("[data-rem-nag-int]");
      if (nagIntBtn) {
        remDraft.nagIntervalMin = Number(nagIntBtn.dataset.remNagInt) || 2;
        render();
        return;
      }
      const nagMaxBtn = t.closest("[data-rem-nag-max]");
      if (nagMaxBtn) {
        remDraft.nagMaxCount = Number(nagMaxBtn.dataset.remNagMax) || 5;
        render();
        return;
      }
      if (t.id === "btn-push-enable") { enableWebPush(); return; }
      if (t.id === "btn-push-test") { sendTestWebPush(); return; }
      if (t.id === "btn-push-sync") { syncWebPushReminders(false); return; }
      if (t.id === "btn-push-disable") { disableWebPush(); return; }
      if (t.id === "btn-rem-test-draft") {
        const msg = String(remDraft.message || "").trim() || REMINDER_PRESETS[0];
        fireSystemNotification("Nhắc học lớp 8 🔔", msg, remDraft.subId || "");
        return;
      }
      const dayBtn = t.closest("[data-rem-day]");
      if (dayBtn) {
        const d = Number(dayBtn.dataset.remDay);
        if (remDraft.days.includes(d)) {
          if (remDraft.days.length > 1) remDraft.days = remDraft.days.filter(x => x !== d);
          else showToast("Cần chọn ít nhất 1 ngày!");
        } else {
          remDraft.days.push(d);
        }
        render();
        return;
      }
      const presetBtn = t.closest("[data-rem-preset]");
      if (presetBtn) {
        remDraft.message = REMINDER_PRESETS[Number(presetBtn.dataset.remPreset)] || REMINDER_PRESETS[0];
        render();
        return;
      }
      if (t.id === "btn-rem-random-preset") {
        const others = REMINDER_PRESETS.filter(p => p !== remDraft.message);
        remDraft.message = others[Math.floor(Math.random() * others.length)] || REMINDER_PRESETS[0];
        render();
        return;
      }
      if (t.id === "btn-rem-add") {
        if (studyReminders.length >= 10) { showToast("Tối đa 10 lịch nhắc nhé!"); return; }
        const time = /^\d{2}:\d{2}$/.test(remDraft.time) ? remDraft.time : "19:30";
        const msg = String(remDraft.message || "").trim() || REMINDER_PRESETS[0];
        const days = remDraft.days.length ? remDraft.days.slice() : [1, 2, 3, 4, 5, 6, 0];
        studyReminders.unshift({
          id: `rm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          time,
          days,
          subId: remDraft.subId || "",
          message: msg,
          enabled: true,
          nagEnabled: !!remDraft.nagEnabled,
          nagIntervalMin: Number(remDraft.nagIntervalMin) || 2,
          nagMaxCount: Number(remDraft.nagMaxCount) || 5,
          lastFiredDate: ""
        });
        saveReminders();
        render();
        showToast("Đã lưu lịch nhắc! Bấm .ics để thêm vào Lịch điện thoại 📅");
        return;
      }
      if (t.id === "btn-rem-export-draft") {
        const time = /^\d{2}:\d{2}$/.test(remDraft.time) ? remDraft.time : "19:30";
        const msg = String(remDraft.message || "").trim() || REMINDER_PRESETS[0];
        downloadIcsReminders([{
          id: `rm_draft_${Date.now()}`,
          time,
          days: remDraft.days.length ? remDraft.days.slice() : [1, 2, 3, 4, 5, 6, 0],
          subId: remDraft.subId || "",
          message: msg,
          enabled: true
        }]);
        return;
      }
      if (t.id === "btn-rem-export-all") {
        downloadIcsReminders(studyReminders.filter(r => r.enabled), "tat-ca-nhac-hoc-lop-8.ics");
        return;
      }
      const togBtn = t.closest("[data-rem-toggle]");
      if (togBtn) {
        const r = studyReminders.find(x => x.id === togBtn.dataset.remToggle);
        if (r) { r.enabled = !r.enabled; saveReminders(); render(); }
        return;
      }
      const nagTogBtn = t.closest("[data-rem-nag-toggle]");
      if (nagTogBtn) {
        const r = studyReminders.find(x => x.id === nagTogBtn.dataset.remNagToggle);
        if (r) {
          r.nagEnabled = !r.nagEnabled;
          if (!r.nagIntervalMin) r.nagIntervalMin = 2;
          if (!r.nagMaxCount) r.nagMaxCount = 5;
          saveReminders();
          render();
          showToast(r.nagEnabled ? `Đã bật làm phiền (${r.nagIntervalMin}p × ${r.nagMaxCount} lần)!` : "Đã tắt chế độ làm phiền");
        }
        return;
      }
      const testBtn = t.closest("[data-rem-test]");
      if (testBtn) {
        const r = studyReminders.find(x => x.id === testBtn.dataset.remTest);
        if (r) {
          const subObj = r.subId ? SUBJECTS.find(s => s.id === r.subId) : null;
          fireSystemNotification(subObj ? `Nhắc học ${subObj.title} 🔔` : "Nhắc học lớp 8 🔔", r.message, r.subId || "");
        }
        return;
      }
      const icsBtn = t.closest("[data-rem-ics]");
      if (icsBtn) {
        const r = studyReminders.find(x => x.id === icsBtn.dataset.remIcs);
        if (r) downloadIcsReminders([r], `nhac-hoc-${r.time.replace(":", "h")}.ics`);
        return;
      }
      const copyBtn = t.closest("[data-rem-copy]");
      if (copyBtn) {
        const r = studyReminders.find(x => x.id === copyBtn.dataset.remCopy);
        if (r) copyText(`${r.time} (${formatDaysLabel(r.days)}): ${r.message}\n${getReminderTargetUrl(r.subId)}`, "Đã chép lịch nhắc!");
        return;
      }
      const delBtn = t.closest("[data-rem-del]");
      if (delBtn) {
        studyReminders = studyReminders.filter(x => x.id !== delBtn.dataset.remDel);
        saveReminders();
        render();
        showToast("Đã xóa lịch nhắc");
        return;
      }
      return;
    }
    if (t.id === "btn-clear-search") { searchQuery = ""; render(); return; }
    if (t.closest("[data-go-home-btn]")) { navigate(null); return; }
    if (t.closest("#btn-open-sprint")) {
      stopExamTimer();
      examState = null;
      location.hash = "#/sprint";
      return;
    }
    const openApBtn = t.closest("[data-open-all-practice]");
    if (openApBtn) {
      stopExamTimer();
      examState = null;
      const mode = openApBtn.dataset.openAllPractice;
      if (mode === "seq" || mode === "shuffle") {
        startAllPractice(mode, "both", "all");
        location.hash = `#/all/practice/${mode}`;
      } else {
        apSession = null;
        location.hash = "#/all/practice";
      }
      return;
    }
    if (allPracticeMode) {
      const ordBtn = t.closest("[data-ap-order]");
      if (ordBtn) { apSetup.order = ordBtn.dataset.apOrder; render(); return; }
      const kindBtn = t.closest("[data-ap-kind]");
      if (kindBtn) { apSetup.kind = kindBtn.dataset.apKind; render(); return; }
      const subBtn = t.closest("[data-ap-sub]");
      if (subBtn) { apSetup.subId = subBtn.dataset.apSub; render(); return; }
      if (t.id === "btn-ap-start") { startAllPractice(apSetup.order, apSetup.kind, apSetup.subId); render(); return; }
      if (t.id === "btn-ap-reconfig") { apSession = null; render(); return; }
      if (t.id === "btn-ap-resume" && apSession) { apSession.summaryOpen = false; render(); return; }
      if (t.id === "btn-ap-restart-shuffle" && apSession) { startAllPractice("shuffle", apSession.kind, apSession.subId); render(); return; }
      if (t.id === "btn-ap-restart-seq" && apSession) { startAllPractice("seq", apSession.kind, apSession.subId); render(); return; }
      if (t.id === "btn-ap-toggle-order" && apSession) {
        const nextOrd = apSession.order === "shuffle" ? "seq" : "shuffle";
        startAllPractice(nextOrd, apSession.kind, apSession.subId);
        render();
        showToast(nextOrd === "shuffle" ? "Đã đảo lộn toàn bộ câu hỏi & đáp án!" : "Đã sắp lại theo thứ tự gốc!");
        return;
      }
      if (t.id === "btn-ap-summary" && apSession) {
        apSession.summaryOpen = true;
        const tot = apSession.items.length;
        let okCnt = 0;
        apSession.items.forEach(it => {
          const a = apSession.answers[it.key];
          if (a === undefined) return;
          const s = SUBJECTS.find(x => x.id === it.subId);
          if (!s) return;
          if (it.type === "mcq") {
            const q = s.mcq.find(x => x.id === it.qid);
            if (q && a === q.answer) okCnt++;
          } else {
            const g = (s.trueFalse || []).find(x => x.id === it.gid);
            const si = g && g.items.find(x => x.k === it.itemK);
            if (si && a === si.ans) okCnt++;
          }
        });
        render();
        if (tot > 0 && (okCnt / tot) * 10 >= 8) launchConfetti();
        return;
      }
      if (apSession && !apSession.summaryOpen) {
        const cur = apSession.items[apSession.index];
        const targetSub = cur && SUBJECTS.find(x => x.id === cur.subId);
        if (t.id === "btn-ap-star" && cur && targetSub && cur.type === "mcq") {
          const tst = getSubState(targetSub.id);
          if (!tst.bookmarks) tst.bookmarks = {};
          if (tst.bookmarks[cur.qid]) { delete tst.bookmarks[cur.qid]; showToast("Đã bỏ lưu ⭐"); }
          else { tst.bookmarks[cur.qid] = true; showToast("Đã lưu câu khó ⭐"); }
          saveState(false);
          render();
          return;
        }
        const apOpt = t.closest("[data-ap-opt]");
        if (apOpt && cur && targetSub && cur.type === "mcq") {
          if (typeof apSession.answers[cur.key] === "number") return;
          const q = targetSub.mcq.find(x => x.id === cur.qid);
          if (!q) return;
          const ord = cur.optOrder || q.options.map((_, i) => i);
          const origIdx = ord[Number(apOpt.dataset.apOpt)];
          apSession.answers[cur.key] = origIdx;
          const tst = getSubState(targetSub.id);
          tst.mcqAnswers[q.id] = origIdx;
          if (origIdx === q.answer) {
            delete tst.wrongMcq[q.id];
            tst.mastered[q.id] = true;
            clearReminder(targetSub.id, q.id);
          } else {
            tst.wrongMcq[q.id] = true;
            delete tst.mastered[q.id];
            queueWrongReminder(targetSub, q.id, `Câu ${q.num}`, q.question, q.cue || q.options[q.answer]);
          }
          saveState(true);
          bumpDailyGoal(1);
          render();
          recordStudyAction(q.id);
          return;
        }
        const apTf = t.closest("[data-ap-tf]");
        if (apTf && cur && targetSub && cur.type === "tf") {
          if (typeof apSession.answers[cur.key] === "boolean") return;
          const g = (targetSub.trueFalse || []).find(x => x.id === cur.gid);
          const si = g && g.items.find(x => x.k === cur.itemK);
          if (!g || !si) return;
          const val = apTf.dataset.apTf === "true";
          apSession.answers[cur.key] = val;
          const tst = getSubState(targetSub.id);
          const tfKey = `${g.id}_${si.k}`;
          tst.tfAnswers[tfKey] = val;
          if (val === si.ans) {
            clearReminder(targetSub.id, tfKey);
          } else {
            const cue = `${si.ans ? "Đúng" : "Sai"}${si.why ? " — " + si.why.replace(/^(Đúng|Sai)\s*[—–-]?\s*/i, "") : ""}`;
            queueWrongReminder(targetSub, tfKey, `Câu ${g.num}${si.k}`, si.text, cue);
          }
          saveState(true);
          bumpDailyGoal(1);
          render();
          recordStudyAction(tfKey);
          return;
        }
        if (t.id === "btn-ap-prev" && apSession.index > 0) { apSession.index--; render(); return; }
        if (t.id === "btn-ap-next" && apSession.index < apSession.items.length - 1) { apSession.index++; render(); return; }
        if (t.id === "btn-ap-jump") {
          const inp = document.getElementById("ap-jump-input");
          const num = parseInt(inp && inp.value, 10);
          if (Number.isFinite(num)) {
            apSession.index = Math.max(0, Math.min(apSession.items.length - 1, num - 1));
            render();
          }
          return;
        }
      }
      return;
    }
    if (t.closest("[data-open-all-saved]")) {
      stopExamTimer();
      examState = null;
      location.hash = "#/all/saved";
      return;
    }
    if (t.closest("[data-open-all-wrong]")) {
      stopExamTimer();
      examState = null;
      location.hash = "#/all/wrong";
      return;
    }
    if (sprintMode) {
      const spBtn = t.closest("[data-sprint-sub]");
      if (spBtn) {
        const sid = spBtn.dataset.sprintSub;
        const tab = spBtn.dataset.sprintTab || "overview";
        const flt = spBtn.dataset.sprintFilter || "";
        if (flt && tab === "mcq") pendingQuizPreset = { subId: sid, filter: flt };
        navigate(sid, tab);
      }
      return;
    }
    if (allSavedMode) {
      const cur = allSavedQueue[allSavedIndex];
      if (!cur) return;
      const targetSub = SUBJECTS.find(s => s.id === cur.subId);
      if (!targetSub) return;
      const targetSt = getSubState(targetSub.id);
      const asOpt = t.closest("[data-as-opt]");
      if (asOpt && cur.kind === "mcq" && cur.mcq) {
        const key = `${cur.subId}:${cur.id}`;
        if (typeof allSavedAnswers[key] === "number") return;
        const ord = cur.optOrder || cur.mcq.options.map((_, i) => i);
        const origIdx = ord[Number(asOpt.dataset.asOpt)];
        allSavedAnswers[key] = origIdx;
        if (origIdx === cur.mcq.answer) {
          delete targetSt.wrongMcq[cur.id];
          targetSt.mastered[cur.id] = true;
          clearReminder(targetSub.id, cur.id);
        } else {
          targetSt.wrongMcq[cur.id] = true;
        }
        saveState(true);
        bumpDailyGoal(1);
        render();
        return;
      }
      if (t.closest("#as-fc-card") || t.id === "btn-as-flip") {
        allSavedFlipped = !allSavedFlipped;
        const el = document.getElementById("as-fc-card");
        if (el) el.classList.toggle("flipped", allSavedFlipped);
        const b = document.getElementById("btn-as-flip");
        if (b) b.textContent = allSavedFlipped ? "Xem câu hỏi" : "Lật đáp án";
        return;
      }
      if (t.id === "btn-as-master") {
        if (targetSt.mastered[cur.id]) { delete targetSt.mastered[cur.id]; showToast("Đã bỏ đánh dấu thuộc"); }
        else { targetSt.mastered[cur.id] = true; clearReminder(targetSub.id, cur.id); showToast("Đã đánh dấu thuộc ✓"); bumpDailyGoal(1); }
        saveState(true);
        render();
        return;
      }
      if (t.id === "btn-as-unstar") {
        if (targetSt.bookmarks) delete targetSt.bookmarks[cur.id];
        saveState(false);
        allSavedQueue.splice(allSavedIndex, 1);
        if (allSavedIndex >= allSavedQueue.length) allSavedIndex = 0;
        allSavedFlipped = false;
        showToast("Đã bỏ lưu ⭐");
        render();
        return;
      }
      if (t.id === "btn-as-prev" && allSavedIndex > 0) { allSavedIndex--; allSavedFlipped = false; render(); return; }
      if (t.id === "btn-as-next" && allSavedIndex < allSavedQueue.length - 1) { allSavedIndex++; allSavedFlipped = false; render(); return; }
      return;
    }
    if (allWrongMode) {
      const awOpt = t.closest("[data-aw-opt]");
      if (awOpt && allWrongQueue[allWrongIndex]) {
        const item = allWrongQueue[allWrongIndex];
        const targetSub = SUBJECTS.find(s => s.id === item.subId);
        const q = targetSub && targetSub.mcq.find(x => x.id === item.qid);
        if (!q) return;
        const key = `${item.subId}:${item.qid}`;
        if (typeof allWrongAnswers[key] === "number") return;
        const ord = item.optOrder || q.options.map((_, i) => i);
        const origIdx = ord[Number(awOpt.dataset.awOpt)];
        allWrongAnswers[key] = origIdx;
        const targetSt = getSubState(targetSub.id);
        if (origIdx === q.answer) {
          delete targetSt.wrongMcq[q.id];
          targetSt.mastered[q.id] = true;
          clearReminder(targetSub.id, q.id);
        } else {
          targetSt.wrongMcq[q.id] = true;
        }
        saveState(true);
        bumpDailyGoal(1);
        render();
        return;
      }
      if (t.id === "btn-aw-prev" && allWrongIndex > 0) { allWrongIndex--; render(); return; }
      if (t.id === "btn-aw-next" && allWrongIndex < allWrongQueue.length - 1) { allWrongIndex++; render(); return; }
      return;
    }
    const openSubBtn = t.closest("[data-open-sub]");
    if (openSubBtn) { navigate(openSubBtn.dataset.openSub, "overview"); return; }
    const contBtn = t.closest("[data-continue-sub]");
    if (contBtn) { navigate(contBtn.dataset.continueSub, contBtn.dataset.continueTab || "overview"); return; }
    const revWrongBtn = t.closest("[data-review-wrong]");
    if (revWrongBtn) {
      const targetSub = SUBJECTS.find(s => s.id === revWrongBtn.dataset.reviewWrong);
      if (targetSub) {
        pendingQuizPreset = { subId: targetSub.id, filter: "wrong" };
        navigate(targetSub.id, "mcq");
      }
      return;
    }
    const hitBtn = t.closest("[data-hit-sub]");
    if (hitBtn) {
      const targetSub = SUBJECTS.find(s => s.id === hitBtn.dataset.hitSub);
      const targetTab = hitBtn.dataset.hitTab;
      const qid = hitBtn.dataset.hitQid;
      if (qid && targetTab === "mcq") pendingQuizPreset = { subId: targetSub.id, qid };
      navigate(targetSub.id, targetTab);
      return;
    }

    if (!sub) return;
    const st = getSubState(sub.id);

    // Bookmark toggle (MCQ & Flashcards) + Manual MCQ mastered toggle
    const openSheetBtn = t.closest("[data-open-sheet]");
    if (openSheetBtn) { navigate(openSheetBtn.dataset.openSheet, "sheet"); return; }
    if (t.id === "btn-sheet-back") { navigate(sub.id, "overview"); return; }
    if (t.id === "btn-sheet-print") {
      try { window.print(); } catch (_) { showToast("Dùng menu trình duyệt → In / Lưu PDF nhé!"); }
      return;
    }
    const sheetSecBtn = t.closest("[data-sheet-sec]");
    if (sheetSecBtn) {
      const k = sheetSecBtn.dataset.sheetSec;
      sheetSections[k] = !sheetSections[k];
      render();
      return;
    }
    const weakTopicBtn = t.closest("[data-weak-topic]");
    if (weakTopicBtn) {
      pendingQuizPreset = { subId: sub.id, filter: `tag:${weakTopicBtn.dataset.weakTopic}` };
      navigate(sub.id, "mcq");
      return;
    }
    const masterMcqBtn = t.closest("[data-toggle-master-mcq]");
    if (masterMcqBtn) {
      const mid = masterMcqBtn.dataset.toggleMasterMcq;
      if (st.mastered[mid]) { delete st.mastered[mid]; showToast("Đã bỏ đánh dấu đã thuộc"); }
      else { st.mastered[mid] = true; clearReminder(sub.id, mid); showToast("Đã đánh dấu thuộc ✓"); }
      saveState(true);
      render();
      return;
    }
    const starBtn = t.closest("[data-toggle-star]");
    if (starBtn) {
      const bid = starBtn.dataset.toggleStar;
      if (!st.bookmarks) st.bookmarks = {};
      if (st.bookmarks[bid]) { delete st.bookmarks[bid]; showToast("Đã bỏ lưu ⭐"); }
      else { st.bookmarks[bid] = true; showToast("Đã lưu câu khó ⭐"); }
      saveState(false);
      render();
      return;
    }

    // Writing Studio controls
    const wtModeBtn = t.closest("[data-wt-mode]");
    if (wtModeBtn) {
      const ws = getWtState(wtModeBtn.dataset.wtId);
      ws.mode = wtModeBtn.dataset.wtMode;
      render();
      return;
    }
    const wtLvlBtn = t.closest("[data-wt-level]");
    if (wtLvlBtn) {
      const ws = getWtState(wtLvlBtn.dataset.wtId);
      ws.memLevel = wtLvlBtn.dataset.wtLevel;
      render();
      return;
    }
    const wtCheckBtn = t.closest("[data-wt-check]");
    if (wtCheckBtn) {
      const wid = wtCheckBtn.dataset.wtCheck;
      const ws = getWtState(wid);
      if (!String(ws.draft || "").trim()) { showToast("Bạn hãy gõ bài viết trước khi kiểm tra!"); return; }
      ws.checked = true;
      bumpDailyGoal(1);
      render();
      const topic = (sub.writingTopics || []).find(x => x.id === wid);
      if (topic && wtDiffTokens(topic.sampleText, ws.draft).pct >= 85) launchConfetti();
      return;
    }
    const wtHintBtn = t.closest("[data-wt-hint]");
    if (wtHintBtn) {
      const wid = wtHintBtn.dataset.wtHint;
      const topic = (sub.writingTopics || []).find(x => x.id === wid);
      const ws = getWtState(wid);
      const maxS = topic ? wtSplitSentences(topic.sampleText).length : 0;
      ws.hintSent = ws.hintSent >= maxS ? 0 : ws.hintSent + 1;
      render();
      return;
    }
    const wtSampleBtn = t.closest("[data-wt-sample-toggle]");
    if (wtSampleBtn) {
      const ws = getWtState(wtSampleBtn.dataset.wtSampleToggle);
      ws.showSample = !ws.showSample;
      render();
      return;
    }
    const wtClearBtn = t.closest("[data-wt-clear]");
    if (wtClearBtn) {
      const ws = getWtState(wtClearBtn.dataset.wtClear);
      ws.draft = "";
      ws.checked = false;
      ws.hintSent = 0;
      render();
      showToast("Đã xóa để viết lại");
      return;
    }

    // Jump / Reset
    const jumpBtn = t.closest("[data-jump]");
    if (jumpBtn) { navigate(sub.id, jumpBtn.dataset.jump); return; }
    if (t.id === "btn-start-exam" || t.id === "btn-exam-begin") { startExam(sub); return; }
    if (t.id === "btn-exit-exam" || t.id === "btn-exam-reconfig") { stopExamTimer(); examState = null; render(); return; }
    if (t.id === "btn-exam-review-wrong") {
      stopExamTimer();
      examState = null;
      pendingQuizPreset = { subId: sub.id, filter: "wrong" };
      navigate(sub.id, "mcq");
      return;
    }
    if (t.id === "btn-ask-reset") { openResetModal(); return; }

    // Exam setup controls
    const exTagBtn = t.closest("[data-ex-tag]");
    if (exTagBtn) {
      const cfg = getExamConfig(sub);
      cfg.tag = exTagBtn.dataset.exTag;
      const poolLen = getExamPool(sub, cfg.tag).length;
      cfg.count = Math.min(cfg.count, poolLen);
      render();
      return;
    }
    const exCountBtn = t.closest("[data-ex-count]");
    if (exCountBtn) {
      const cfg = getExamConfig(sub);
      const poolLen = getExamPool(sub, cfg.tag).length;
      cfg.count = Math.max(Math.min(4, poolLen), Math.min(poolLen, Number(exCountBtn.dataset.exCount) || cfg.count));
      render();
      return;
    }
    const exMinBtn = t.closest("[data-ex-min]");
    if (exMinBtn) {
      const cfg = getExamConfig(sub);
      cfg.minutes = Number(exMinBtn.dataset.exMin);
      render();
      return;
    }
    if (t.id === "btn-exam-shuffle") {
      const cfg = getExamConfig(sub);
      cfg.shuffle = !cfg.shuffle;
      render();
      showToast(cfg.shuffle ? "Đã bật đảo câu hỏi & đáp án!" : "Giữ nguyên thứ tự gốc");
      return;
    }
    if (t.id === "btn-exam-tf") {
      const cfg = getExamConfig(sub);
      cfg.includeTf = !cfg.includeTf;
      render();
      showToast(cfg.includeTf ? "Đã kèm phần Đúng/Sai vào bài thi!" : "Chỉ thi phần trắc nghiệm A–D");
      return;
    }

    // Live Exam controls (no answer reveal until submit)
    if (examState && examState.subId === sub.id) {
      const exJump = t.closest("[data-ex-jump]");
      if (exJump) {
        examState.index = Number(exJump.dataset.exJump);
        render();
        return;
      }
      const exOpt = t.closest("[data-exam-opt]");
      if (exOpt && !examState.finished) {
        const curIt = (examState.items || [])[examState.index];
        const qid = curIt ? curIt.id : examState.ids[examState.index];
        const ord = examState.optOrders[qid];
        const dispIdx = Number(exOpt.dataset.examOpt);
        examState.answers[qid] = ord ? ord[dispIdx] : dispIdx;
        render();
        return;
      }
      const exTf = t.closest("[data-ex-tf-key]");
      if (exTf && !examState.finished) {
        if (!examState.tfAnswers) examState.tfAnswers = {};
        examState.tfAnswers[exTf.dataset.exTfKey] = exTf.dataset.exTfVal === "true";
        render();
        return;
      }
      if (t.id === "btn-ex-prev" && examState.index > 0) { examState.index--; render(); return; }
      const totalItems = examState.items ? examState.items.length : examState.ids.length;
      if (t.id === "btn-ex-next" && examState.index < totalItems - 1) { examState.index++; render(); return; }
      if (t.id === "btn-ex-submit" || t.id === "btn-ex-submit-now") { askSubmitExam(); return; }
      return;
    }

    // Flashcards & Match Game
    const fcModeBtn = t.closest("[data-fc-mode]");
    if (fcModeBtn) {
      fcMode = fcModeBtn.dataset.fcMode;
      if (fcMode === "match") startMatchGame(sub);
      else stopMatchTimer();
      render();
      return;
    }
    if (t.id === "btn-match-restart") {
      startMatchGame(sub);
      render();
      return;
    }
    const matchTileBtn = t.closest("[data-match-idx]");
    if (matchTileBtn && matchGame && matchGame.subId === sub.id && !matchGame.endMs) {
      const idx = Number(matchTileBtn.dataset.matchIdx);
      const tile = matchGame.tiles[idx];
      if (!tile || matchGame.matchedIds[tile.pairId]) return;
      if (matchGame.selectedIdx === null) {
        matchGame.selectedIdx = idx;
        matchGame.wrongPair = [];
        render();
        return;
      }
      if (matchGame.selectedIdx === idx) {
        matchGame.selectedIdx = null;
        render();
        return;
      }
      const prevIdx = matchGame.selectedIdx;
      const prevTile = matchGame.tiles[prevIdx];
      matchGame.selectedIdx = null;
      if (prevTile && prevTile.kind === tile.kind) {
        // Switching selection within same side
        matchGame.selectedIdx = idx;
        matchGame.wrongPair = [];
        render();
        return;
      }
      matchGame.moves++;
      if (prevTile && prevTile.pairId === tile.pairId) {
        matchGame.matchedIds[tile.pairId] = true;
        matchGame.wrongPair = [];
        if (Object.keys(matchGame.matchedIds).length >= matchGame.totalPairs) {
          matchGame.endMs = Date.now();
          stopMatchTimer();
          const sec = Math.floor((matchGame.endMs - matchGame.startMs) / 1000);
          if (!Number.isFinite(matchBest[sub.id]) || sec < matchBest[sub.id]) {
            matchBest[sub.id] = sec;
            try { localStorage.setItem(MATCH_BEST_KEY, JSON.stringify(matchBest)); } catch (_) {}
          }
          bumpDailyGoal(matchGame.totalPairs);
          launchConfetti();
        }
        render();
      } else {
        matchGame.wrongPair = [prevIdx, idx];
        render();
        setTimeout(() => {
          if (matchGame && matchGame.wrongPair.length) {
            matchGame.wrongPair = [];
            render();
          }
        }, 420);
      }
      return;
    }
    const fcFilterBtn = t.closest("[data-fc-filter]");
    if (fcFilterBtn) {
      fcFilter = fcFilterBtn.dataset.fcFilter;
      fcOrder = getFilteredDeck(sub).map(c => c.id);
      fcIndex = 0;
      fcFlipped = false;
      if (fcMode === "match") startMatchGame(sub);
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
      bumpDailyGoal(1);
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
      bumpDailyGoal(1);
      render();
      recordStudyAction(id);
      return;
    }

    // MCQ (practice mode: instant check + tip)
    const qzFilterBtn = t.closest("[data-qz-filter]");
    if (qzFilterBtn) {
      quizFilter = qzFilterBtn.dataset.qzFilter;
      rebuildQuizOrder(sub, quizShuffled);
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
      rebuildQuizOrder(sub, quizShuffled);
      quizIndex = 0;
      quizSummaryOpen = false;
      render();
      showToast(quizShuffled ? "Đã đảo cả câu hỏi & đáp án A–D!" : "Đã chuyển về thứ tự gốc");
      return;
    }
    if (t.id === "btn-qz-summary" || t.id === "btn-qz-summary-last") {
      quizSummaryOpen = true;
      const rightNow = quizOrder.filter(id => {
        const qq = sub.mcq.find(x => x.id === id);
        return qq && st.mcqAnswers[id] === qq.answer;
      }).length;
      const sc = quizOrder.length ? (rightNow / quizOrder.length) * 10 : 0;
      render();
      if (sc >= 8) launchConfetti();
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
      rebuildQuizOrder(sub, quizShuffled);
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
      const dispIdx = Number(optBtn.dataset.optIdx);
      const ord = getMcqOptOrder(q);
      const idx = ord[dispIdx];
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
      bumpDailyGoal(1);
      render();
      recordStudyAction(q.id);
      return;
    }
    if (t.id === "btn-qz-prev" && quizIndex > 0) { quizIndex--; render(); recordStudyAction(quizOrder[quizIndex]); return; }
    if (t.id === "btn-qz-next" && quizIndex < quizOrder.length - 1) { quizIndex++; render(); recordStudyAction(quizOrder[quizIndex]); return; }

    // True/False
    const tfFilterBtn = t.closest("[data-tf-filter]");
    if (tfFilterBtn) {
      tfFilter = tfFilterBtn.dataset.tfFilter;
      render();
      return;
    }
    if (t.id === "btn-tf-reset-all") {
      st.tfAnswers = {};
      Object.keys(state.reminders || {}).forEach(k => {
        if (k.startsWith(`${sub.id}:`) && /_[a-z]$/.test(k)) delete state.reminders[k];
      });
      tfFilter = "all";
      saveState(false);
      render();
      showToast("Đã làm mới toàn bộ phần Đúng / Sai");
      return;
    }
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
      bumpDailyGoal(1);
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

    // Short & Essay cloze + self-write keyword grader
    const esFilterBtn = t.closest("[data-es-filter]");
    if (esFilterBtn) {
      essayFilter = esFilterBtn.dataset.esFilter;
      render();
      return;
    }
    const ewToggleBtn = t.closest("[data-ew-toggle]");
    if (ewToggleBtn) {
      const ew = getEwState(ewToggleBtn.dataset.ewToggle);
      ew.open = !ew.open;
      render();
      return;
    }
    const ewPeekBtn = t.closest("[data-ew-peek]");
    if (ewPeekBtn) {
      const ew = getEwState(ewPeekBtn.dataset.ewPeek);
      ew.peek = !ew.peek;
      render();
      return;
    }
    const ewClearBtn = t.closest("[data-ew-clear]");
    if (ewClearBtn) {
      const ew = getEwState(ewClearBtn.dataset.ewClear);
      ew.draft = "";
      ew.checked = false;
      render();
      return;
    }
    const ewCheckBtn = t.closest("[data-ew-check]");
    if (ewCheckBtn) {
      const eid = ewCheckBtn.dataset.ewCheck;
      const ew = getEwState(eid);
      if (!String(ew.draft || "").trim()) { showToast("Bạn hãy gõ ý trả lời trước khi chấm!"); return; }
      ew.checked = true;
      bumpDailyGoal(1);
      render();
      const es = (sub.essays || []).find(x => x.id === eid);
      if (es && gradeEssayDraft(es, ew.draft).pct >= 85) launchConfetti();
      return;
    }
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

  // Keyboard shortcuts for desktop Flashcards, Practice MCQ, Live Exam & All-Practice
  window.addEventListener("keydown", e => {
    if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (allPracticeMode && apSession && !apSession.summaryOpen) {
      const cur = apSession.items[apSession.index];
      const k = e.key.toLowerCase();
      if (e.key === "ArrowLeft") { document.getElementById("btn-ap-prev")?.click(); return; }
      if (e.key === "ArrowRight") { document.getElementById("btn-ap-next")?.click(); return; }
      if (cur && cur.type === "mcq") {
        const map = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
        if (k in map) document.querySelector(`[data-ap-opt="${map[k]}"]`)?.click();
      } else if (cur && cur.type === "tf") {
        if (k === "d" || k === "1") document.querySelector(`[data-ap-tf="true"]`)?.click();
        else if (k === "s" || k === "2") document.querySelector(`[data-ap-tf="false"]`)?.click();
      }
      return;
    }
    const sub = getCurrentSubject();
    if (!sub) return;
    if (examState && examState.subId === sub.id && !examState.finished) {
      const k = e.key.toLowerCase();
      const map = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
      if (k in map) {
        const btn = document.querySelector(`[data-exam-opt="${map[k]}"]`);
        if (btn) btn.click();
      } else if (e.key === "ArrowLeft") {
        document.getElementById("btn-ex-prev")?.click();
      } else if (e.key === "ArrowRight") {
        document.getElementById("btn-ex-next")?.click();
      }
      return;
    }
    if (examState) return;
    if (activeTab === "flashcards") {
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
    } else if (activeTab === "mcq" && !quizSummaryOpen) {
      const k = e.key.toLowerCase();
      const map = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
      if (k in map) {
        const btn = document.querySelector(`[data-opt-idx="${map[k]}"]`);
        if (btn) btn.click();
      } else if (e.key === "ArrowLeft") {
        document.getElementById("btn-qz-prev")?.click();
      } else if (e.key === "ArrowRight") {
        document.getElementById("btn-qz-next")?.click();
      } else if (e.key === "Enter") {
        document.getElementById("btn-qz-summary-last")?.click();
      }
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
      ackAllNags(true);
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
    checkStudyReminders();
  }, 15000);
  checkStudyReminders();

  // Re-typeset MathJax once async script finishes loading
  window._onMathJaxReady = () => {
    const s = getCurrentSubject();
    if (s && s.hasMath) typesetMath(document.getElementById("app-content"));
  };

  // Sync theme meta when OS preference changes while in auto mode
  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMq = () => { if (getThemePref() === "auto") applyThemePref("auto"); };
    if (mq.addEventListener) mq.addEventListener("change", onMq);
  }

  // ==================== STUDY MUSIC MINI-PLAYER ====================
  const bgTracks = (window.STUDY_MUSIC || []).map(t => ({ ...t }));
  const bgLocalUrls = {};
  let bgOpen = false;
  let bgIndex = 0;
  let bgLoop = true;
  let bgVol = 0.75;
  let bgPlaying = false;
  let bgLoading = false;
  let ambMode = "off"; // "off" | "rain" | "white" | "wave"
  let ambVol = 0.45;
  let ambCtx = null;
  let ambGain = null;
  let ambNodes = [];

  function fmtSec(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function getTrackSrc(track) {
    if (!track) return "";
    return bgLocalUrls[track.id] || track.src || "";
  }

  function syncMusicFab() {
    const fab = document.getElementById("music-fab");
    if (!fab) return;
    const active = bgPlaying || ambMode !== "off";
    fab.classList.toggle("playing", active);
    fab.setAttribute("aria-expanded", String(bgOpen));
  }

  function stopAmbient() {
    ambNodes.forEach(n => {
      try { if (n.stop) n.stop(); } catch (_) {}
      try { if (n.disconnect) n.disconnect(); } catch (_) {}
    });
    ambNodes = [];
    if (ambGain) {
      try { ambGain.disconnect(); } catch (_) {}
      ambGain = null;
    }
    ambMode = "off";
    syncMusicFab();
  }

  function startAmbient(mode) {
    if (mode === "off" || mode === ambMode) {
      stopAmbient();
      renderMusicDrawer();
      return;
    }
    stopAmbient();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      showToast("Trình duyệt không hỗ trợ tạo âm thanh offline");
      renderMusicDrawer();
      return;
    }
    try {
      if (!ambCtx) ambCtx = new AudioCtx();
      if (ambCtx.state === "suspended") ambCtx.resume().catch(() => {});

      const bufferSize = ambCtx.sampleRate * 3;
      const buf = ambCtx.createBuffer(1, bufferSize, ambCtx.sampleRate);
      const data = buf.getChannelData(0);
      if (mode === "white") {
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.45;
      } else {
        // Pink / brown smoothed noise for warm rain & ocean waves
        let last = 0;
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const w = Math.random() * 2 - 1;
          if (mode === "rain") {
            b0 = 0.997 * b0 + w * 0.029;
            b1 = 0.985 * b1 + w * 0.032;
            b2 = 0.950 * b2 + w * 0.048;
            data[i] = (b0 + b1 + b2 + w * 0.065) * 1.4;
          } else {
            last = (last + 0.025 * w) / 1.025;
            data[i] = last * 3.1;
          }
        }
      }

      const src = ambCtx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const filter = ambCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = mode === "rain" ? 2100 : mode === "wave" ? 680 : 2800;

      const master = ambCtx.createGain();
      master.gain.value = ambVol * 0.65;

      src.connect(filter);
      if (mode === "wave") {
        const lfo = ambCtx.createOscillator();
        const lfoGain = ambCtx.createGain();
        const swell = ambCtx.createGain();
        swell.gain.value = 0.65;
        lfo.type = "sine";
        lfo.frequency.value = 0.11;
        lfoGain.gain.value = 0.35;
        lfo.connect(lfoGain);
        lfoGain.connect(swell.gain);
        filter.connect(swell);
        swell.connect(master);
        lfo.start();
        ambNodes.push(lfo, lfoGain, swell);
      } else {
        filter.connect(master);
      }
      master.connect(ambCtx.destination);
      src.start();

      ambNodes.push(src, filter);
      ambGain = master;
      ambMode = mode;
      const names = { rain: "Tiếng mưa nhẹ", white: "Ồn trắng êm", wave: "Sóng biển dịu" };
      showToast(`Đang phát: ${names[mode]} (offline)`);
    } catch (_) {
      stopAmbient();
      showToast("Chưa khởi tạo được âm thanh nền");
    }
    syncMusicFab();
    renderMusicDrawer();
  }

  let sleepSecLeft = 0;
  let sleepTimerId = null;
  let pomoMode = "study"; // "study" | "break"
  let pomoSecLeft = 25 * 60;
  let pomoRunning = false;
  let pomoTimerId = null;

  function playSoftChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!ambCtx) ambCtx = new AudioCtx();
      if (ambCtx.state === "suspended") ambCtx.resume().catch(() => {});
      const osc = ambCtx.createOscillator();
      const gain = ambCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ambCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ambCtx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.001, ambCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.18, ambCtx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ambCtx.currentTime + 0.7);
      osc.connect(gain);
      gain.connect(ambCtx.destination);
      osc.start();
      osc.stop(ambCtx.currentTime + 0.72);
    } catch (_) {}
  }

  function setSleepTimer(minutes) {
    clearInterval(sleepTimerId);
    sleepTimerId = null;
    if (!minutes) {
      sleepSecLeft = 0;
      showToast("Đã tắt hẹn giờ nhạc");
      renderMusicDrawer();
      return;
    }
    sleepSecLeft = minutes * 60;
    showToast(`Hẹn tắt nhạc sau ${minutes} phút`);
    sleepTimerId = setInterval(() => {
      sleepSecLeft = Math.max(0, sleepSecLeft - 1);
      if (sleepSecLeft <= 0) {
        clearInterval(sleepTimerId);
        sleepTimerId = null;
        const aud = document.getElementById("bg-audio");
        if (aud) aud.pause();
        stopAmbient();
        playSoftChime();
        showToast("Đã tự tắt nhạc theo hẹn giờ");
      }
      const el = document.getElementById("mdr-sleep-lbl");
      if (el) el.textContent = sleepSecLeft > 0 ? `Còn ${fmtSec(sleepSecLeft)}` : "Đang tắt";
    }, 1000);
    renderMusicDrawer();
  }

  function togglePomo() {
    if (pomoRunning) {
      clearInterval(pomoTimerId);
      pomoTimerId = null;
      pomoRunning = false;
      renderMusicDrawer();
      return;
    }
    pomoRunning = true;
    pomoTimerId = setInterval(() => {
      pomoSecLeft = Math.max(0, pomoSecLeft - 1);
      const clk = document.getElementById("mdr-pomo-clock");
      if (clk) clk.textContent = fmtSec(pomoSecLeft);
      if (pomoSecLeft <= 0) {
        clearInterval(pomoTimerId);
        pomoTimerId = null;
        pomoRunning = false;
        playSoftChime();
        if (pomoMode === "study") {
          pomoMode = "break";
          pomoSecLeft = 5 * 60;
          showToast("Hết 25p học! Nghỉ giải lao 5 phút nhé 🎉");
        } else {
          pomoMode = "study";
          pomoSecLeft = 25 * 60;
          showToast("Hết giờ nghỉ! Bắt đầu hiệp học mới 25p 💪");
        }
        renderMusicDrawer();
      }
    }, 1000);
    renderMusicDrawer();
  }

  function resetPomo() {
    clearInterval(pomoTimerId);
    pomoTimerId = null;
    pomoRunning = false;
    pomoMode = "study";
    pomoSecLeft = 25 * 60;
    renderMusicDrawer();
  }

  function renderMusicDrawer() {
    const drawer = document.getElementById("music-drawer");
    if (!drawer) return;
    if (!bgOpen) {
      drawer.classList.add("hidden");
      syncMusicFab();
      return;
    }
    const aud = document.getElementById("bg-audio");
    const cur = bgTracks[bgIndex] || { id: "", title: "Chưa có bài", artist: "", icon: "🎵", src: "" };
    const curSrc = getTrackSrc(cur);
    const curTime = aud ? (aud.currentTime || 0) : 0;
    const dur = aud && Number.isFinite(aud.duration) ? aud.duration : 0;
    const seekPct = dur > 0 ? Math.min(100, (curTime / dur) * 100) : 0;
    const listHtml = bgTracks.map((t, i) => {
      const hasSrc = !!getTrackSrc(t);
      const isLocal = !!bgLocalUrls[t.id];
      const badge = hasSrc
        ? `<span class="mdr-pill ok">${isLocal ? "Trên máy" : (i === bgIndex && bgLoading ? "Đang tải…" : (i === bgIndex && bgPlaying ? "Đang phát" : "Sẵn sàng"))}</span>`
        : `<span class="mdr-pill">Chờ MP3</span>`;
      return `
        <button type="button" class="mdr-track ${i === bgIndex ? "active" : ""}" data-bg-idx="${i}">
          <div class="mdr-track-l">
            <span class="mdr-track-ico">${escapeHtml(t.icon || "🎵")}</span>
            <div style="min-width:0;">
              <div class="mdr-track-name">${escapeHtml(t.title)}</div>
              <div class="mdr-track-art">${escapeHtml(t.artist || "")}</div>
            </div>
          </div>
          ${badge}
        </button>`;
    }).join("");

    drawer.innerHTML = `
      <div class="mdr-head">
        <h3>🎧 Nhạc nền học tập</h3>
        <button type="button" class="mdr-close" id="btn-mdr-close" aria-label="Thu gọn">×</button>
      </div>
      <div class="mdr-now">
        <div class="mdr-now-top">
          <div class="mdr-art">${escapeHtml(cur.icon || "🎵")}</div>
          <div style="min-width:0; flex:1;">
            <div class="mdr-title">${escapeHtml(cur.title)}</div>
            <div class="mdr-artist">${escapeHtml(cur.artist || "")}${curSrc ? (bgLoading ? " · Đang tải nhạc…" : "") : " · Chưa gắn MP3"}</div>
          </div>
        </div>
        <input type="range" class="mdr-seek" id="mdr-seek" min="0" max="100" step="0.5" value="${seekPct.toFixed(1)}" ${curSrc ? "" : "disabled"} aria-label="Tua nhạc" />
        <div class="mdr-time-row"><span id="mdr-t-cur">${fmtSec(curTime)}</span><span id="mdr-t-dur">${fmtSec(dur)}</span></div>
        <div class="mdr-controls">
          <button type="button" class="mdr-ctl" id="btn-mdr-prev" aria-label="Bài trước" title="Bài trước">⏮</button>
          <button type="button" class="mdr-ctl play" id="btn-mdr-play" aria-label="${bgPlaying ? "Tạm dừng" : "Phát"}" title="${bgPlaying ? "Tạm dừng" : "Phát"}">${bgLoading ? "⏳" : (bgPlaying ? "⏸" : "▶")}</button>
          <button type="button" class="mdr-ctl" id="btn-mdr-next" aria-label="Bài sau" title="Bài sau">⏭</button>
          <button type="button" class="mdr-ctl ${bgLoop ? "loop-on" : ""}" id="btn-mdr-loop" aria-label="Lặp lại" title="Lặp lại bài: ${bgLoop ? "Bật" : "Tắt"}">🔁</button>
        </div>
        <div class="mdr-vol-row">
          <span>🔊</span>
          <input type="range" id="mdr-vol" min="0" max="100" value="${Math.round(bgVol * 100)}" aria-label="Âm lượng nhạc" />
          <span>${Math.round(bgVol * 100)}%</span>
        </div>
      </div>

      <div class="mdr-sec-title"><span>Danh sách bài (${bgTracks.length})</span></div>
      <div class="mdr-list">${listHtml}</div>
      <button type="button" class="mdr-upload-btn" id="btn-mdr-upload">+ Chọn file MP3 từ máy để nghe ngay</button>
      <p class="small-muted" style="margin:5px 0 0; line-height:1.35;">File chọn từ máy chỉ phát trong phiên này. Gửi file MP3 vào chat để mình gắn cố định lên web.</p>

      <div class="mdr-sec-title"><span>Âm thanh nền offline</span><span>${ambMode === "off" ? "Đang tắt" : "Đang bật"}</span></div>
      <div class="mdr-ambient-row">
        <button type="button" class="mdr-amb-btn ${ambMode === "rain" ? "active" : ""}" data-amb="rain">🌧 Mưa nhẹ</button>
        <button type="button" class="mdr-amb-btn ${ambMode === "white" ? "active" : ""}" data-amb="white">📻 Ồn trắng</button>
        <button type="button" class="mdr-amb-btn ${ambMode === "wave" ? "active" : ""}" data-amb="wave">🌊 Sóng êm</button>
      </div>
      <div class="mdr-vol-row">
        <span>🎚</span>
        <input type="range" id="mdr-amb-vol" min="0" max="100" value="${Math.round(ambVol * 100)}" aria-label="Âm lượng nền offline" />
        <span>${Math.round(ambVol * 100)}%</span>
      </div>

      <div class="mdr-sec-title"><span>Hẹn tắt nhạc</span><span id="mdr-sleep-lbl">${sleepSecLeft > 0 ? `Còn ${fmtSec(sleepSecLeft)}` : "Đang tắt"}</span></div>
      <div class="mdr-timer-grid">
        <button type="button" class="mdr-amb-btn ${sleepSecLeft === 0 ? "active" : ""}" data-sleep="0">Tắt</button>
        <button type="button" class="mdr-amb-btn ${sleepSecLeft > 0 && sleepSecLeft <= 900 ? "active" : ""}" data-sleep="15">15p</button>
        <button type="button" class="mdr-amb-btn ${sleepSecLeft > 900 && sleepSecLeft <= 1800 ? "active" : ""}" data-sleep="30">30p</button>
        <button type="button" class="mdr-amb-btn ${sleepSecLeft > 1800 ? "active" : ""}" data-sleep="45">45p</button>
      </div>

      <div class="mdr-pomo-box">
        <div>
          <div class="mdr-pomo-clock" id="mdr-pomo-clock">${fmtSec(pomoSecLeft)}</div>
          <div class="mdr-pomo-lbl">Pomodoro · ${pomoMode === "study" ? "Tập trung học (25p)" : "Nghỉ giải lao (5p)"}</div>
        </div>
        <div style="display:flex;gap:4px;">
          <button type="button" class="chip-btn ${pomoRunning ? "chip-toggle-on" : ""}" id="btn-pomo-toggle">${pomoRunning ? "Tạm dừng" : "Bắt đầu"}</button>
          <button type="button" class="chip-btn" id="btn-pomo-reset" title="Đặt lại 25:00">↺</button>
        </div>
      </div>
    `;
    drawer.classList.remove("hidden");
    syncMusicFab();
  }

  function playTrackAt(idx, autoToggle = false) {
    if (!bgTracks.length) return;
    const nextIdx = ((idx % bgTracks.length) + bgTracks.length) % bgTracks.length;
    const aud = document.getElementById("bg-audio");
    if (!aud) return;
    const track = bgTracks[nextIdx];
    const src = getTrackSrc(track);
    if (autoToggle && nextIdx === bgIndex && bgPlaying) {
      aud.pause();
      return;
    }
    bgIndex = nextIdx;
    if (!src) {
      bgPlaying = false;
      renderMusicDrawer();
      showToast(`Chưa có MP3 cho “${track.title}” — chọn từ máy hoặc gửi vào chat!`);
      return;
    }
    if (aud.dataset.loadedSrc !== src) {
      aud.src = src;
      aud.dataset.loadedSrc = src;
      if (aud.load) aud.load();
    }
    aud.loop = bgLoop;
    aud.volume = bgVol;
    bgLoading = true;
    renderMusicDrawer();
    aud.play().then(() => {
      bgLoading = false;
      bgPlaying = true;
      renderMusicDrawer();
    }).catch(err => {
      bgLoading = false;
      bgPlaying = false;
      renderMusicDrawer();
      const reason = err && err.name ? ` (${err.name})` : "";
      showToast(`Chưa phát được “${track.title}”${reason} — kiểm tra mạng/âm lượng`);
    });
  }

  function initMusicPlayer() {
    const fab = document.getElementById("music-fab");
    const drawer = document.getElementById("music-drawer");
    const aud = document.getElementById("bg-audio");
    const fileInput = document.getElementById("bg-file-input");
    if (!fab || !drawer || !aud) return;

    fab.addEventListener("click", () => {
      bgOpen = !bgOpen;
      renderMusicDrawer();
    });

    aud.addEventListener("waiting", () => { bgLoading = true; renderMusicDrawer(); });
    aud.addEventListener("canplay", () => { if (bgLoading) { bgLoading = false; renderMusicDrawer(); } });
    aud.addEventListener("playing", () => { bgLoading = false; bgPlaying = true; renderMusicDrawer(); });
    aud.addEventListener("play", () => { bgPlaying = true; renderMusicDrawer(); });
    aud.addEventListener("pause", () => { bgLoading = false; bgPlaying = false; renderMusicDrawer(); });
    aud.addEventListener("ended", () => {
      if (bgLoop) { aud.currentTime = 0; aud.play().catch(() => {}); return; }
      const nextLoaded = bgTracks.findIndex((t, i) => i > bgIndex && getTrackSrc(t));
      const wrapLoaded = nextLoaded >= 0 ? nextLoaded : bgTracks.findIndex(t => getTrackSrc(t));
      if (wrapLoaded >= 0 && wrapLoaded !== bgIndex) playTrackAt(wrapLoaded, false);
      else { bgPlaying = false; renderMusicDrawer(); }
    });
    aud.addEventListener("timeupdate", () => {
      if (!bgOpen) return;
      const seek = document.getElementById("mdr-seek");
      const tCur = document.getElementById("mdr-t-cur");
      const tDur = document.getElementById("mdr-t-dur");
      const dur = Number.isFinite(aud.duration) ? aud.duration : 0;
      if (seek && dur > 0) seek.value = ((aud.currentTime / dur) * 100).toFixed(1);
      if (tCur) tCur.textContent = fmtSec(aud.currentTime);
      if (tDur) tDur.textContent = fmtSec(dur);
    });
    aud.addEventListener("error", () => {
      if (!aud.dataset.loadedSrc) return;
      bgLoading = false;
      bgPlaying = false;
      renderMusicDrawer();
      const code = aud.error && aud.error.code ? ` (mã ${aud.error.code})` : "";
      showToast(`Lỗi tải file nhạc${code} — thử bấm lại hoặc chọn bài khác`);
    });

    if (fileInput) {
      fileInput.addEventListener("change", () => {
        const files = Array.from(fileInput.files || []);
        if (!files.length) return;
        let firstPlay = -1;
        files.forEach(f => {
          const fname = f.name.toLowerCase();
          const matchIdx = bgTracks.findIndex(t =>
            fname.includes(t.title.toLowerCase().split(" ")[0]) || fname.includes(t.id)
          );
          const url = URL.createObjectURL(f);
          if (matchIdx >= 0) {
            if (bgLocalUrls[bgTracks[matchIdx].id]) URL.revokeObjectURL(bgLocalUrls[bgTracks[matchIdx].id]);
            bgLocalUrls[bgTracks[matchIdx].id] = url;
            if (firstPlay < 0) firstPlay = matchIdx;
          } else {
            const newId = `local-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
            bgTracks.push({
              id: newId,
              title: f.name.replace(/\.[^.]+$/, ""),
              artist: "File trên máy",
              icon: "🎵",
              src: ""
            });
            bgLocalUrls[newId] = url;
            if (firstPlay < 0) firstPlay = bgTracks.length - 1;
          }
        });
        fileInput.value = "";
        showToast(`Đã nạp ${files.length} file nhạc trên máy!`);
        if (firstPlay >= 0) playTrackAt(firstPlay, false);
        else renderMusicDrawer();
      });
    }

    drawer.addEventListener("click", e => {
      const t = e.target;
      if (t.closest("#btn-mdr-close")) { bgOpen = false; renderMusicDrawer(); return; }
      if (t.closest("#btn-mdr-play")) {
        if (bgPlaying) aud.pause();
        else playTrackAt(bgIndex, false);
        return;
      }
      if (t.closest("#btn-mdr-prev")) { playTrackAt(bgIndex - 1, false); return; }
      if (t.closest("#btn-mdr-next")) { playTrackAt(bgIndex + 1, false); return; }
      if (t.closest("#btn-mdr-loop")) {
        bgLoop = !bgLoop;
        aud.loop = bgLoop;
        showToast(`Lặp lại bài: ${bgLoop ? "Bật" : "Tắt"}`);
        renderMusicDrawer();
        return;
      }
      if (t.closest("#btn-mdr-upload") && fileInput) { fileInput.click(); return; }
      const tr = t.closest("[data-bg-idx]");
      if (tr) { playTrackAt(Number(tr.dataset.bgIdx), true); return; }
      const amb = t.closest("[data-amb]");
      if (amb) { startAmbient(amb.dataset.amb); return; }
      const slp = t.closest("[data-sleep]");
      if (slp) { setSleepTimer(Number(slp.dataset.sleep) || 0); return; }
      if (t.closest("#btn-pomo-toggle")) { togglePomo(); return; }
      if (t.closest("#btn-pomo-reset")) { resetPomo(); return; }
    });

    drawer.addEventListener("input", e => {
      const t = e.target;
      if (t.id === "mdr-seek" && Number.isFinite(aud.duration) && aud.duration > 0) {
        aud.currentTime = (Number(t.value) / 100) * aud.duration;
      } else if (t.id === "mdr-vol") {
        bgVol = Math.max(0, Math.min(1, Number(t.value) / 100));
        aud.volume = bgVol;
        if (t.nextElementSibling) t.nextElementSibling.textContent = `${Math.round(bgVol * 100)}%`;
      } else if (t.id === "mdr-amb-vol") {
        ambVol = Math.max(0, Math.min(1, Number(t.value) / 100));
        if (ambGain) ambGain.gain.value = ambVol * 0.65;
        if (t.nextElementSibling) t.nextElementSibling.textContent = `${Math.round(ambVol * 100)}%`;
      }
    });
  }

  // Boot
  applyThemePref(getThemePref());
  initMusicPlayer();
  loadCustomSoundMeta();
  document.getElementById("rem-sound-input")?.addEventListener("change", e => {
    const f = e.target.files && e.target.files[0];
    if (f) saveBrowserCustomSound(f);
    e.target.value = "";
  });
  syncNativeAndroidReminders();
  ackAllNags(true);
  parseHash();
  render();
  if (wipedOnBoot) {
    showToast("Đã thoát quá 3 lần — tự động làm mới kết quả!");
  }
})();
