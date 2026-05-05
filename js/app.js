/**
 * 星穹铁道 MBTI 测试 - 核心逻辑
 */

(function () {
  "use strict";

  // ==================== DOM 元素 ====================
  const els = {
    starsBg: document.getElementById("starsBg"),
    welcomePage: document.getElementById("welcomePage"),
    quizPage: document.getElementById("quizPage"),
    loadingPage: document.getElementById("loadingPage"),
    resultPage: document.getElementById("resultPage"),
    startBtn: document.getElementById("startBtn"),
    backBtn: document.getElementById("backBtn"),
    retryBtn: document.getElementById("retryBtn"),
    shareBtn: document.getElementById("shareBtn"),
    progressFill: document.getElementById("progressFill"),
    progressText: document.getElementById("progressText"),
    questionTag: document.getElementById("questionTag"),
    questionText: document.getElementById("questionText"),
    optionA: document.getElementById("optionA"),
    optionB: document.getElementById("optionB"),
    optionAText: document.getElementById("optionAText"),
    optionBText: document.getElementById("optionBText"),
    pathIcon: document.getElementById("pathIcon"),
    pathName: document.getElementById("pathName"),
    pathNameEn: document.getElementById("pathNameEn"),
    pathDescription: document.getElementById("pathDescription"),
    traitsList: document.getElementById("traitsList"),
    charactersList: document.getElementById("charactersList"),
    toast: document.getElementById("toast")
  };

  // ==================== 状态 ====================
  const STORAGE_KEY = "starrail_mbti_progress";
  let currentIndex = 0;
  let answers = []; // 存储每个维度的分数变化

  const DIMENSION_NAMES = ["能量来源", "认知方式", "决策风格", "生活方式"];
  const DIMENSION_LABELS = ["E / I", "S / N", "T / F", "J / P"];

  // ==================== 初始化星空背景 ====================
  function initStars() {
    const container = els.starsBg;
    const count = 80;

    for (let i = 0; i < count; i++) {
      const star = document.createElement("div");
      star.className = "star";
      const size = Math.random() * 2.5 + 1;
      star.style.width = size + "px";
      star.style.height = size + "px";
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.setProperty("--duration", (Math.random() * 3 + 2) + "s");
      star.style.setProperty("--delay", (Math.random() * 5) + "s");
      star.style.setProperty("--max-opacity", (Math.random() * 0.6 + 0.3).toFixed(2));
      container.appendChild(star);
    }

    // 流星
    for (let i = 0; i < 3; i++) {
      const shooting = document.createElement("div");
      shooting.className = "shooting-star";
      shooting.style.left = (Math.random() * 50 + 50) + "%";
      shooting.style.top = (Math.random() * 30) + "%";
      shooting.style.setProperty("--delay", (Math.random() * 8 + 2) + "s");
      container.appendChild(shooting);
    }
  }

  // ==================== 页面切换 ====================
  function showPage(pageEl) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    pageEl.classList.add("active");
    window.scrollTo(0, 0);
  }

  // ==================== 答题逻辑 ====================
  function initQuiz() {
    currentIndex = 0;
    answers = [];
    saveProgress();
    renderQuestion();
    showPage(els.quizPage);
  }

  function renderQuestion() {
    const q = QUESTIONS[currentIndex];
    const dimName = DIMENSION_NAMES[q.dimension];
    const dimLabel = DIMENSION_LABELS[q.dimension];

    els.progressFill.style.width = ((currentIndex / QUESTIONS.length) * 100) + "%";
    els.progressText.textContent = `${currentIndex + 1} / ${QUESTIONS.length}`;
    els.questionTag.textContent = `${dimName} · ${dimLabel}`;
    els.questionText.textContent = q.text;
    els.optionAText.textContent = q.options[0].text;
    els.optionBText.textContent = q.options[1].text;

    // 按钮状态
    els.backBtn.style.display = currentIndex > 0 ? "block" : "none";

    // 重新触发动画
    const card = document.querySelector(".question-card");
    const opts = document.querySelector(".options-area");
    card.style.animation = "none";
    opts.style.animation = "none";
    card.offsetHeight; // reflow
    card.style.animation = "fadeInUp 0.4s ease";
    opts.style.animation = "fadeInUp 0.5s ease 0.1s both";
  }

  function selectOption(optionIndex) {
    const q = QUESTIONS[currentIndex];
    const value = q.options[optionIndex].value; // "E", "I", "S", "N", "T", "F", "J", "P"

    answers[currentIndex] = {
      dimension: q.dimension,
      value: value
    };

    currentIndex++;
    saveProgress();

    if (currentIndex >= QUESTIONS.length) {
      showLoadingThenResult();
    } else {
      renderQuestion();
    }
  }

  function goBack() {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
      saveProgress();
    }
  }

  // ==================== 计算结果 ====================
  function calculateResult() {
    // 统计各维度分数
    const scores = [0, 0, 0, 0]; // E-S-T-J 为正方向

    for (const ans of answers) {
      const dim = ans.dimension;
      const val = ans.value;
      // E, S, T, J 为正 (+1)；I, N, F, P 为负 (-1)
      const positive = ["E", "S", "T", "J"];
      scores[dim] += positive.includes(val) ? 1 : -1;
    }

    const mbti = scores.map((s, i) => {
      const pos = ["E", "S", "T", "J"][i];
      const neg = ["I", "N", "F", "P"][i];
      return s >= 0 ? pos : neg;
    }).join("");

    const pathId = MBTI_TO_PATH[mbti];
    const path = PATHS[pathId];

    return { mbti, pathId, path };
  }

  function showLoadingThenResult() {
    showPage(els.loadingPage);

    setTimeout(() => {
      const result = calculateResult();
      renderResult(result);
      showPage(els.resultPage);
      clearProgress();
    }, 2200);
  }

  // ==================== 渲染结果 ====================
  function renderResult({ mbti, path }) {
    // 设置主题色 CSS 变量
    document.documentElement.style.setProperty("--path-gradient", path.gradient);
    document.documentElement.style.setProperty("--path-color", path.color);
    document.documentElement.style.setProperty("--path-glow", path.color + "4D"); // 30% opacity
    document.documentElement.style.setProperty("--path-border", path.color + "40"); // 25% opacity

    els.pathIcon.textContent = "✦";
    els.pathName.textContent = path.name;
    els.pathNameEn.textContent = path.nameEn;
    els.pathDescription.textContent = path.description;

    // 特质
    els.traitsList.innerHTML = path.traits.map(t =>
      `<span class="trait-tag">${t}</span>`
    ).join("");

    // 角色
    els.charactersList.innerHTML = path.characters.map(c =>
      `<span class="character-tag">${c}</span>`
    ).join("");

    // 背景图片 / Fallback 装饰
    const bgImageEl = document.getElementById("pathBgImage");
    const bgFallbackEl = document.getElementById("pathBgFallback");

    bgImageEl.classList.remove("loaded");
    bgImageEl.style.backgroundImage = "";
    bgFallbackEl.classList.remove("show");

    // 尝试加载命途图片（如果用户放入了 assets/images/ 目录）
    const imgUrl = `assets/images/${path.id}.png`;
    const img = new Image();
    img.onload = () => {
      bgImageEl.style.backgroundImage = `url(${imgUrl})`;
      bgImageEl.classList.add("loaded");
    };
    img.onerror = () => {
      // 无图片时显示 fallback 符号装饰
      bgFallbackEl.textContent = path.symbol || "✦";
      bgFallbackEl.classList.add("show");
    };
    img.src = imgUrl;

    // 保存结果到 DOM 方便分享
    els.resultPage.dataset.result = `${path.name} · ${path.nameEn}`;
  }

  // ==================== 本地存储 ====================
  function saveProgress() {
    const data = {
      currentIndex,
      answers,
      timestamp: Date.now()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      // ignore
    }
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      // 超过 24 小时丢弃
      if (Date.now() - data.timestamp > 24 * 60 * 60 * 1000) {
        clearProgress();
        return false;
      }
      if (data.answers && data.answers.length > 0) {
        currentIndex = data.currentIndex || 0;
        answers = data.answers;
        return true;
      }
    } catch (e) {
      // ignore
    }
    return false;
  }

  function clearProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // ignore
    }
  }

  // ==================== 分享功能 ====================
  function copyResult() {
    const resultText = els.resultPage.dataset.result || "星神命途测试";
    const text = `我在【星神命途测试】中获得了「${resultText}」的结果！快来测测你的命途是什么吧～`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("结果已复制到剪贴板"));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("结果已复制到剪贴板");
    }
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    setTimeout(() => els.toast.classList.remove("show"), 2200);
  }

  // ==================== 事件绑定 ====================
  function bindEvents() {
    els.startBtn.addEventListener("click", initQuiz);
    els.backBtn.addEventListener("click", goBack);
    els.retryBtn.addEventListener("click", initQuiz);
    els.shareBtn.addEventListener("click", copyResult);

    els.optionA.addEventListener("click", () => selectOption(0));
    els.optionB.addEventListener("click", () => selectOption(1));

    // 键盘支持
    document.addEventListener("keydown", (e) => {
      if (!els.quizPage.classList.contains("active")) return;
      if (e.key === "1" || e.key === "a" || e.key === "A") selectOption(0);
      if (e.key === "2" || e.key === "b" || e.key === "B") selectOption(1);
      if (e.key === "ArrowLeft" || e.key === "Backspace") goBack();
    });
  }

  // ==================== 初始化 ====================
  function init() {
    initStars();
    bindEvents();

    // 尝试恢复进度
    if (loadProgress()) {
      // 有进度，询问是否继续
      if (confirm(`检测到未完成的测试（第 ${currentIndex + 1}/16 题），是否继续？`)) {
        renderQuestion();
        showPage(els.quizPage);
        return;
      }
      // 用户选择不继续，重置
      currentIndex = 0;
      answers = [];
      clearProgress();
    }

    showPage(els.welcomePage);
  }

  init();
})();
