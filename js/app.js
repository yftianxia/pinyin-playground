(() => {
  const DATA = window.PINYIN_DATA;
  const AUDIO = window.AudioEngine;
  const STORAGE_KEY = "pinyin_playground_v1";

  const state = {
    stars: 0,
    learnedIds: [],
    unlockedStickers: [],
    soundEnabled: true,
    activeView: "learn",
    learnCategory: "initials",
    modalItem: null,
    modalCategory: "initials",

    // 听音抓泡泡
    quizPool: "all",
    quizTarget: null,
    quizStreak: 0,
    quizLocked: false,

    // 声调过山车
    toneMode: "explore", // explore | game
    toneSetIdx: 0,
    activeTone: 1,
    toneQuizTarget: null,
    toneAnimId: null,

    // 拼读魔法屋
    blendInitial: null,
    blendFinal: null,
    blendTone: 1,
    blendChallenge: null
  };

  // DOM 快捷引用
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.stars === "number") state.stars = Math.max(0, parsed.stars);
      if (Array.isArray(parsed.learnedIds)) state.learnedIds = parsed.learnedIds;
      if (Array.isArray(parsed.unlockedStickers)) state.unlockedStickers = parsed.unlockedStickers;
      if (typeof parsed.soundEnabled === "boolean") state.soundEnabled = parsed.soundEnabled;
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          stars: state.stars,
          learnedIds: state.learnedIds,
          unlockedStickers: state.unlockedStickers,
          soundEnabled: state.soundEnabled
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  function addStars(amount, reasonText) {
    state.stars += amount;
    saveState();
    updateHeaderStats();
    renderStickers();
    if (reasonText) showToast(`${reasonText} +${amount} ⭐`);
  }

  function showToast(msg) {
    const toast = $("#toastBanner");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 1800);
  }

  function launchConfetti() {
    const layer = $("#confettiLayer");
    const icons = ["⭐", "🎉", "✨", "🌟", "🎈", "💫"];
    for (let i = 0; i < 14; i++) {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.textContent = icons[i % icons.length];
      el.style.left = `${10 + Math.random() * 80}%`;
      el.style.top = `${12 + Math.random() * 22}%`;
      el.style.animationDelay = `${Math.random() * 0.2}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 1300);
    }
  }

  function updateHeaderStats() {
    $("#starCount").textContent = state.stars;
    $("#albumStarCount").textContent = `${state.stars} ⭐`;
    const totalCount = DATA.initials.length + DATA.finals.length + DATA.whole.length;
    $("#learnedProgressText").textContent = `${state.learnedIds.length} / ${totalCount}`;
    $("#soundIcon").textContent = state.soundEnabled ? "🔊" : "🔇";
  }

  // ==================== 导航切换 ====================
  function switchView(viewName) {
    state.activeView = viewName;
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${viewName}`));
    $$(".nav-item").forEach((btn) => btn.classList.toggle("active", btn.dataset.view === viewName));
    AUDIO.playPop();

    if (viewName === "quiz" && !state.quizTarget) {
      nextQuizRound(false);
    } else if (viewName === "tones") {
      renderToneView();
    } else if (viewName === "stickers") {
      renderStickers();
    }
  }

  // ==================== 1. 拼音卡片屋 ====================
  function renderLearnGrid() {
    const grid = $("#pinyinGrid");
    const list = DATA[state.learnCategory] || [];
    const themeClass = `theme-${state.learnCategory}`;

    grid.innerHTML = "";
    list.forEach((item) => {
      const learned = state.learnedIds.includes(item.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pinyin-card ${themeClass}`;
      btn.innerHTML = `
        ${learned ? '<span class="pinyin-card-check" title="已掌握">✅</span>' : ""}
        <div class="pinyin-card-symbol">${item.symbol}</div>
        <div class="pinyin-card-word">${item.example.emoji} ${item.example.hanzi}</div>
      `;
      btn.addEventListener("click", () => {
        AUDIO.playPop();
        AUDIO.speak(item.tts);
        openCardModal(item, state.learnCategory);
      });
      grid.appendChild(btn);
    });
  }

  function openCardModal(item, category) {
    state.modalItem = item;
    state.modalCategory = category;

    const catLabels = { initials: "声母宝宝", finals: "韵母宝宝", whole: "整体认读音节" };
    $("#modalCategoryTag").textContent = catLabels[category] || "拼音";
    $("#modalTitle").textContent = item.symbol;
    $("#modalRhyme").textContent = item.rhyme;

    const tonesBox = $("#modalTonesSection");
    const tonesRow = $("#modalTonesRow");
    if (item.tones && item.tones.length === 4) {
      tonesBox.hidden = false;
      tonesRow.innerHTML = "";
      item.tones.forEach((tSymbol, idx) => {
        const tBtn = document.createElement("button");
        tBtn.type = "button";
        tBtn.className = "modal-tone-btn";
        tBtn.textContent = tSymbol;
        tBtn.addEventListener("click", () => {
          AUDIO.playToneContour(idx + 1);
          setTimeout(() => AUDIO.speak(item.toneTts[idx] || item.tts), 140);
        });
        tonesRow.appendChild(tBtn);
      });
    } else {
      tonesBox.hidden = true;
    }

    $("#modalExampleEmoji").textContent = item.example.emoji;
    $("#modalExamplePinyin").textContent = item.example.pinyin;
    $("#modalExampleHanzi").textContent = item.example.hanzi;

    const already = state.learnedIds.includes(item.id);
    const learnBtn = $("#modalMarkLearnedBtn");
    learnBtn.textContent = already ? "✅ 已掌握，再听一遍真棒！" : "⭐ 我学会啦！(+1 星星)";

    $("#cardModal").hidden = false;
  }

  function closeCardModal() {
    $("#cardModal").hidden = true;
    state.modalItem = null;
  }

  // ==================== 2. 听音抓泡泡 ====================
  function getQuizPoolItems() {
    if (state.quizPool === "initials") return DATA.initials;
    if (state.quizPool === "finals") return DATA.finals;
    return [...DATA.initials, ...DATA.finals, ...DATA.whole];
  }

  function nextQuizRound(autoSpeak = true) {
    const pool = getQuizPoolItems();
    const target = pool[Math.floor(Math.random() * pool.length)];
    const distractors = [];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);

    for (const candidate of shuffled) {
      if (candidate.id !== target.id && candidate.tts !== target.tts && candidate.symbol !== target.symbol) {
        distractors.push(candidate);
      }
      if (distractors.length === 3) break;
    }

    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    state.quizTarget = target;
    state.quizLocked = false;

    $("#quizHintWord").hidden = true;
    $("#quizFeedback").textContent = "";
    $("#quizFeedback").className = "feedback-banner";

    const container = $("#quizOptions");
    container.innerHTML = "";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bubble-option";
      btn.textContent = opt.symbol;
      btn.addEventListener("click", () => handleQuizPick(opt, btn));
      container.appendChild(btn);
    });

    if (autoSpeak) {
      speakQuizTarget();
    }
  }

  function speakQuizTarget() {
    if (!state.quizTarget) return;
    const btn = $("#quizSpeakBtn");
    btn.classList.remove("speaking");
    void btn.offsetWidth;
    btn.classList.add("speaking");
    AUDIO.speak(state.quizTarget.tts);
  }

  function handleQuizPick(picked, btnEl) {
    if (state.quizLocked || !state.quizTarget) return;
    const feedback = $("#quizFeedback");

    if (picked.id === state.quizTarget.id) {
      state.quizLocked = true;
      btnEl.classList.add("correct");
      AUDIO.playSuccess();
      state.quizStreak += 1;
      $("#quizStreak").textContent = state.quizStreak;

      const bonus = state.quizStreak > 0 && state.quizStreak % 5 === 0 ? 2 : 1;
      addStars(bonus, bonus === 2 ? "连对5题超级棒！" : "抓对泡泡啦！");
      feedback.className = "feedback-banner";
      feedback.textContent = `🎉 太棒了！这就是 ${state.quizTarget.symbol} (${state.quizTarget.example.emoji} ${state.quizTarget.example.hanzi})`;
      launchConfetti();

      setTimeout(() => nextQuizRound(true), 1200);
    } else {
      btnEl.classList.add("wrong");
      AUDIO.playOops();
      state.quizStreak = 0;
      $("#quizStreak").textContent = 0;
      feedback.className = "feedback-banner error";
      feedback.textContent = "差一点点哦，再听一次试试看！";
      const hintEl = $("#quizHintWord");
      hintEl.textContent = `💡 小提示：${state.quizTarget.rhyme}`;
      hintEl.hidden = false;
      setTimeout(() => AUDIO.speak(state.quizTarget.tts), 280);
    }
  }

  // ==================== 3. 声调过山车 ====================
  function animateCoasterAlongTone(tone) {
    const meta = DATA.toneMeta[tone];
    const track = $("#coasterTrack");
    const shadow = $("#coasterTrackShadow");
    const car = $("#coasterCar");

    track.setAttribute("d", meta.path);
    shadow.setAttribute("d", meta.path);
    $("#coasterCaption").textContent = `${meta.name}（${meta.mark}）：${meta.desc}`;

    if (state.toneAnimId) cancelAnimationFrame(state.toneAnimId);

    const totalLength = track.getTotalLength();
    const duration = 680;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 2);
      const pt = track.getPointAtLength(eased * totalLength);
      car.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
      if (progress < 1) {
        state.toneAnimId = requestAnimationFrame(step);
      }
    }

    state.toneAnimId = requestAnimationFrame(step);
  }

  function renderToneView() {
    const wordSelector = $("#toneWordSelector");
    wordSelector.innerHTML = "";
    DATA.toneSets.forEach((setObj, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `tone-word-chip ${idx === state.toneSetIdx ? "active" : ""}`;
      chip.textContent = setObj.label;
      chip.addEventListener("click", () => {
        state.toneSetIdx = idx;
        AUDIO.playPop();
        renderToneView();
        if (state.toneMode === "game") {
          startToneQuizRound();
        }
      });
      wordSelector.appendChild(chip);
    });

    const currentSet = DATA.toneSets[state.toneSetIdx];
    const grid = $("#toneButtonsGrid");
    grid.innerHTML = "";

    currentSet.items.forEach((item) => {
      const meta = DATA.toneMeta[item.tone];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tone-card-btn ${state.toneMode === "explore" && state.activeTone === item.tone ? "active" : ""}`;
      btn.innerHTML = `
        <div class="tone-card-mark">${item.pinyin}</div>
        <div class="tone-card-desc">${meta.name} ${meta.mark}</div>
        <div class="tone-card-word">${item.emoji} ${item.hanzi}</div>
      `;

      btn.addEventListener("click", () => {
        if (state.toneMode === "explore") {
          state.activeTone = item.tone;
          renderToneView();
          animateCoasterAlongTone(item.tone);
          AUDIO.playToneContour(item.tone);
          setTimeout(() => AUDIO.speak(item.tts), 150);
        } else {
          handleToneQuizPick(item, btn);
        }
      });
      grid.appendChild(btn);
    });

    if (state.toneMode === "explore") {
      $("#toneFeedback").textContent = "点一点上面的4张卡片，看看小火车怎么爬坡吧！";
      $("#toneFeedback").className = "feedback-banner";
      animateCoasterAlongTone(state.activeTone);
    }
  }

  function startToneQuizRound() {
    const currentSet = DATA.toneSets[state.toneSetIdx];
    const target = currentSet.items[Math.floor(Math.random() * currentSet.items.length)];
    state.toneQuizTarget = target;

    const fb = $("#toneFeedback");
    fb.className = "feedback-banner";
    fb.innerHTML = `🔊 正在播放：仔细听！<button type="button" id="replayToneQuizBtn" class="mini-pill active" style="margin-left:6px">再听一遍</button>`;

    const replayBtn = $("#replayToneQuizBtn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        AUDIO.speak(state.toneQuizTarget.tts);
      });
    }

    $("#coasterCaption").textContent = "🎯 听听看，小火车开上了哪一声的轨道？";
    AUDIO.speak(target.tts);
  }

  function handleToneQuizPick(picked, btnEl) {
    if (!state.toneQuizTarget) return;
    const fb = $("#toneFeedback");

    if (picked.tone === state.toneQuizTarget.tone) {
      btnEl.classList.add("correct");
      animateCoasterAlongTone(picked.tone);
      AUDIO.playSuccess();
      addStars(1, "声调听得真准！");
      launchConfetti();
      fb.className = "feedback-banner";
      fb.textContent = `🎉 答对啦！${picked.pinyin}（${picked.emoji} ${picked.hanzi}）是${DATA.toneMeta[picked.tone].name}`;
      setTimeout(() => {
        renderToneView();
        startToneQuizRound();
      }, 1300);
    } else {
      btnEl.classList.add("wrong");
      AUDIO.playOops();
      fb.className = "feedback-banner error";
      fb.innerHTML = `不对哦，再听一遍！<button type="button" id="replayToneQuizBtn" class="mini-pill active" style="margin-left:6px">🔊 重听</button>`;
      const replayBtn = $("#replayToneQuizBtn");
      if (replayBtn) {
        replayBtn.addEventListener("click", () => AUDIO.speak(state.toneQuizTarget.tts));
      }
      setTimeout(() => AUDIO.speak(state.toneQuizTarget.tts), 250);
    }
  }

  // ==================== 4. 拼读魔法屋 ====================
  function renderBlendPickers() {
    const iGrid = $("#blendInitialPicker");
    const fGrid = $("#blendFinalPicker");

    iGrid.innerHTML = "";
    DATA.initials.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mini-chip ${state.blendInitial === item.symbol ? "selected-initial" : ""}`;
      btn.textContent = item.symbol;
      btn.addEventListener("click", () => {
        state.blendInitial = item.symbol;
        AUDIO.playPop();
        AUDIO.speak(item.tts);
        renderBlendPickers();
        updateBlendResult();
      });
      iGrid.appendChild(btn);
    });

    fGrid.innerHTML = "";
    DATA.finals.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mini-chip ${state.blendFinal === item.symbol ? "selected-final" : ""}`;
      btn.textContent = item.symbol;
      btn.addEventListener("click", () => {
        state.blendFinal = item.symbol;
        AUDIO.playPop();
        AUDIO.speak(item.tts);
        renderBlendPickers();
        updateBlendResult();
      });
      fGrid.appendChild(btn);
    });
  }

  function computeBlendedSyllable(initial, final) {
    if (!initial || !final) return null;
    let displayBase = `${initial}${final}`;
    let ruleTip = "";

    // 小 ü 见到 j q x y，擦掉眼泪笑嘻嘻
    if (["j", "q", "x", "y"].includes(initial) && final.startsWith("ü")) {
      displayBase = `${initial}${final.replace("ü", "u")}`;
      ruleTip = "✨ 拼音小秘密：小 ü 见到 j q x y，擦掉眼泪笑嘻嘻（写成 u 还读 ü）！";
    }

    const lexiconEntry = DATA.blendLexicon[displayBase] || DATA.blendLexicon[`${initial}${final}`];
    return {
      base: displayBase,
      ruleTip,
      lexiconEntry
    };
  }

  function updateBlendResult() {
    const slotI = $("#slotInitial");
    const slotF = $("#slotFinal");
    $("#slotInitialVal").textContent = state.blendInitial || "?";
    $("#slotFinalVal").textContent = state.blendFinal || "?";
    slotI.classList.toggle("filled", Boolean(state.blendInitial));
    slotF.classList.toggle("filled", Boolean(state.blendFinal));

    const resultCard = $("#blendResultCard");
    const emojiEl = $("#blendResultEmoji");
    const pinyinEl = $("#blendResultPinyin");
    const wordEl = $("#blendResultWord");
    const ruleTipEl = $("#blendRuleTip");
    const speakBtn = $("#blendSpeakBtn");

    if (!state.blendInitial || !state.blendFinal) {
      resultCard.className = "blend-result empty";
      emojiEl.textContent = "✨";
      pinyinEl.textContent = "选一选";
      wordEl.textContent = "等待施法";
      ruleTipEl.hidden = true;
      speakBtn.disabled = true;
      return;
    }

    const blended = computeBlendedSyllable(state.blendInitial, state.blendFinal);
    if (blended.ruleTip) {
      ruleTipEl.textContent = blended.ruleTip;
      ruleTipEl.hidden = false;
    } else {
      ruleTipEl.hidden = true;
    }

    const toned = DATA.applyTone(blended.base, state.blendTone);

    if (blended.lexiconEntry && blended.lexiconEntry[state.blendTone]) {
      const [hanzi, emoji] = blended.lexiconEntry[state.blendTone];
      resultCard.className = "blend-result valid";
      emojiEl.textContent = emoji;
      pinyinEl.textContent = toned;
      wordEl.textContent = `汉字：${hanzi}`;
      speakBtn.disabled = false;
      speakBtn.dataset.tts = hanzi;

      // 读出组合结果
      AUDIO.speak(hanzi);

      // 检查是否完成当前挑战任务
      if (
        state.blendChallenge &&
        state.blendChallenge.initial === state.blendInitial &&
        state.blendChallenge.final === state.blendFinal &&
        state.blendChallenge.tone === state.blendTone
      ) {
        AUDIO.playSuccess();
        launchConfetti();
        addStars(2, "魔法拼读任务完成！");
        $("#blendChallengeText").textContent = `🎉 成功拼出 ${toned}（${hanzi}）！再点“出道题”挑战下一关吧`;
        state.blendChallenge = null;
      }
    } else {
      resultCard.className = "blend-result invalid";
      emojiEl.textContent = "🤔";
      pinyinEl.textContent = toned;
      wordEl.textContent = "换个组合试试";
      speakBtn.disabled = true;
      speakBtn.dataset.tts = "";
    }
  }

  function pickBlendChallenge() {
    const next = DATA.blendChallenges[Math.floor(Math.random() * DATA.blendChallenges.length)];
    state.blendChallenge = next;
    $("#blendChallengeText").textContent = next.label;
    state.blendInitial = null;
    state.blendFinal = null;
    state.blendTone = 1;
    $$("#blendToneBar .tone-dot").forEach((d) => d.classList.toggle("active", Number(d.dataset.tone) === 1));
    renderBlendPickers();
    updateBlendResult();
    AUDIO.playPop();
  }

  // ==================== 5. 贴纸收集册 ====================
  function renderStickers() {
    const grid = $("#stickerGrid");
    grid.innerHTML = "";
    DATA.stickers.forEach((st) => {
      const owned = state.unlockedStickers.includes(st.id);
      const canBuy = state.stars >= st.cost;
      const card = document.createElement("div");
      card.className = `sticker-card ${owned ? "unlocked" : "locked"}`;
      card.innerHTML = `
        <div class="sticker-icon">${st.emoji}</div>
        <div class="sticker-name">${st.name}</div>
        <button type="button" class="sticker-btn ${owned ? "owned" : ""}" ${owned || !canBuy ? "disabled" : ""}>
          ${owned ? "✅ 已拥有" : `⭐ ${st.cost} 兑换`}
        </button>
      `;

      const btn = card.querySelector(".sticker-btn");
      if (!owned) {
        btn.addEventListener("click", () => {
          if (state.stars < st.cost) return;
          state.stars -= st.cost;
          state.unlockedStickers.push(st.id);
          saveState();
          updateHeaderStats();
          renderStickers();
          AUDIO.playSuccess();
          launchConfetti();
          showToast(`🎉 兑换成功！获得 ${st.emoji} ${st.name}`);
        });
      }
      grid.appendChild(card);
    });
  }

  // ==================== 事件绑定与初始化 ====================
  function bindEvents() {
    // 顶部音效开关与星星跳转
    $("#soundToggleBtn").addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      AUDIO.setEnabled(state.soundEnabled);
      saveState();
      updateHeaderStats();
      if (state.soundEnabled) AUDIO.playPop();
    });

    $("#starBadgeBtn").addEventListener("click", () => switchView("stickers"));

    // 底部导航
    $$(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // 卡片屋分类
    $$(".cat-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.learnCategory = tab.dataset.cat;
        $$(".cat-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        AUDIO.playPop();
        renderLearnGrid();
      });
    });

    // 弹窗交互
    $("#modalCloseBtn").addEventListener("click", closeCardModal);
    $("#cardModal").addEventListener("click", (e) => {
      if (e.target === $("#cardModal")) closeCardModal();
    });
    $("#modalMainSpeakBtn").addEventListener("click", () => {
      if (state.modalItem) AUDIO.speak(state.modalItem.tts);
    });
    $("#modalExampleSpeakBtn").addEventListener("click", () => {
      if (state.modalItem) AUDIO.speak(state.modalItem.example.tts);
    });
    $("#modalMarkLearnedBtn").addEventListener("click", () => {
      if (!state.modalItem) return;
      if (!state.learnedIds.includes(state.modalItem.id)) {
        state.learnedIds.push(state.modalItem.id);
        AUDIO.playSuccess();
        launchConfetti();
        addStars(1, `学会 ${state.modalItem.symbol} 啦！`);
        renderLearnGrid();
      } else {
        AUDIO.playPop();
        AUDIO.speak(state.modalItem.tts);
        showToast("温故而知新，真棒！");
      }
      closeCardModal();
    });

    // 听音抓泡泡
    $("#quizSpeakBtn").addEventListener("click", speakQuizTarget);
    $$("[data-quiz-pool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizPool = btn.dataset.quizPool;
        $$("[data-quiz-pool]").forEach((b) => b.classList.toggle("active", b === btn));
        AUDIO.playPop();
        nextQuizRound(true);
      });
    });

    // 声调过山车模式切换
    $("#toneExploreBtn").addEventListener("click", () => {
      state.toneMode = "explore";
      $("#toneExploreBtn").classList.add("active");
      $("#toneGameBtn").classList.remove("active");
      AUDIO.playPop();
      renderToneView();
    });

    $("#toneGameBtn").addEventListener("click", () => {
      state.toneMode = "game";
      $("#toneGameBtn").classList.add("active");
      $("#toneExploreBtn").classList.remove("active");
      AUDIO.playPop();
      renderToneView();
      startToneQuizRound();
    });

    // 拼读魔法屋
    $$("#blendToneBar .tone-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        state.blendTone = Number(dot.dataset.tone);
        $$("#blendToneBar .tone-dot").forEach((d) => d.classList.toggle("active", d === dot));
        AUDIO.playToneContour(state.blendTone);
        updateBlendResult();
      });
    });

    $("#blendSpeakBtn").addEventListener("click", () => {
      const tts = $("#blendSpeakBtn").dataset.tts;
      if (tts) AUDIO.speak(tts);
    });

    $("#blendClearBtn").addEventListener("click", () => {
      state.blendInitial = null;
      state.blendFinal = null;
      AUDIO.playPop();
      renderBlendPickers();
      updateBlendResult();
    });

    $("#slotInitial").addEventListener("click", () => {
      if (state.blendInitial) {
        state.blendInitial = null;
        renderBlendPickers();
        updateBlendResult();
      }
    });

    $("#slotFinal").addEventListener("click", () => {
      if (state.blendFinal) {
        state.blendFinal = null;
        renderBlendPickers();
        updateBlendResult();
      }
    });

    $("#blendNextTaskBtn").addEventListener("click", pickBlendChallenge);
  }

  function init() {
    loadState();
    AUDIO.setEnabled(state.soundEnabled);
    updateHeaderStats();
    renderLearnGrid();
    renderBlendPickers();
    updateBlendResult();
    renderStickers();
    bindEvents();
  }

  init();
})();
