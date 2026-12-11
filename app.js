"use strict";

const ACCESS_CODE = "9900";

const questions = [
  {
    dimension: "trust",
    context: "关于你们之间的安全感",
    text: "我可以坦率地说出自己的想法，而不担心被轻视。",
  },
  {
    dimension: "communication",
    context: "关于分歧发生的时候",
    text: "意见不同时，我们愿意先听完彼此，而不是急着反驳。",
  },
  {
    dimension: "intimacy",
    context: "关于日常里的靠近",
    text: "和对方分享生活里的小事，对我来说是一件自然的事。",
  },
  {
    dimension: "growth",
    context: "关于你们如何面对未来",
    text: "聊到未来计划时，我们会自然地考虑彼此。",
  },
  {
    dimension: "trust",
    context: "关于承诺与可靠感",
    text: "对方答应过的小事，通常会认真做到。",
  },
  {
    dimension: "communication",
    context: "关于未被说出口的情绪",
    text: "我能从对方的语气和行动里，感受到 TA 没有说出口的情绪。",
  },
  {
    dimension: "intimacy",
    context: "关于真实的自己",
    text: "在对方面前，我可以不必一直表现得很坚强。",
  },
  {
    dimension: "growth",
    context: "关于变化中的队友感",
    text: "面对生活中的变化，我们更像队友，而不是对手。",
  },
  {
    dimension: "trust",
    context: "关于底线与边界",
    text: "即使有分歧，我仍相信对方不会故意伤害我。",
  },
  {
    dimension: "communication",
    context: "关于争吵之后",
    text: "我们发生摩擦后，总有人愿意迈出修复关系的第一步。",
  },
  {
    dimension: "intimacy",
    context: "关于陪伴与空间",
    text: "我们既能享受陪伴，也能尊重彼此独处的时间。",
  },
  {
    dimension: "growth",
    context: "关于彼此的共同调整",
    text: "我们愿意一起调整相处方式，而不是总要求一个人改变。",
  },
];

const dimensions = {
  trust: {
    name: "信任底色",
    english: "TRUST",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.8 2.9 8.2 7 10 4.1-1.8 7-5.2 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    strength: "你们之间的安全感有清晰而稳定的底色。即使出现误会，也更容易回到“我们是一边的”这个基本判断。",
    growth: "可以多聊一些具体边界：哪些话会让彼此不安、哪些行动最能带来安心。",
  },
  communication: {
    name: "沟通频道",
    english: "COMMUNICATION",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h11v9H9l-4 3v-3H4V5Z"/><path d="M9 9h10v10h-2v3l-4-3H9V9Z"/></svg>',
    strength: "你们通常能接收到彼此话语背后的情绪。分歧不一定减少，但它更可能变成理解，而不是消耗。",
    growth: "有情绪时，先说出感受和需要，再讨论事情本身；少用“你总是”，多用“我感到”。",
  },
  intimacy: {
    name: "情感联结",
    english: "CONNECTION",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.2 4a4 4 0 0 0-2.7 6.9L12 17l6.5-6.1A4 4 0 0 0 13 5.9L12 7l-1-1.1A4 4 0 0 0 8.2 4Z"/></svg>',
    strength: "你们之间有可以放下防备的亲近感。那些被认真接住的日常小事，正在成为关系的柔软支撑。",
    growth: "为连接留出固定的时间：十分钟不看手机、一场散步，或认真听完彼此今天发生的一件小事。",
  },
  growth: {
    name: "共同成长",
    english: "GROWTH",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V10M12 14c-4 0-7-2.4-7-6 4 0 7 2.4 7 6ZM12 11c0-3.9 2.5-6.5 6-7 0 4-2.4 6.5-6 7Z"/></svg>',
    strength: "你们愿意把关系当作共同作品来经营。成长并不是谁迁就谁，而是彼此都能在关系里继续成为自己。",
    growth: "每隔一段时间聊聊：最近什么让你们更有力量，什么正在消耗你们，下一步可以一起调整什么。",
  },
};

const resultTypes = [
  {
    min: 86,
    name: "同频共振型",
    headlineLead: "你们不是恰好相似，",
    headlineTail: "而是在认真靠近。",
    summary:
      "你们在多个关系维度上都感受到了稳定连接。默契并非天生，而是彼此愿意回应、愿意修复、愿意继续了解的结果。",
    quote: "你们拥有一种很珍贵的自然感。继续把真实的自己带进这段关系，也继续对彼此保持好奇。",
  },
  {
    min: 71,
    name: "稳定生长型",
    headlineLead: "你们的默契，",
    headlineTail: "正在日常里慢慢长大。",
    summary:
      "你们已经建立起不错的关系底盘，也有清楚可以继续靠近的方向。关系不需要处处完美，重要的是你们仍愿意一起调整。",
    quote: "稳定不是没有波澜，而是波澜之后仍愿意回来。把注意力放回那些已经做得不错的小地方。",
  },
  {
    min: 56,
    name: "磨合靠近型",
    headlineLead: "有些时刻不同频，",
    headlineTail: "但你们仍在靠近。",
    summary:
      "这段关系里既有真实的连接，也有需要继续磨合的部分。你们不必急着得到相同答案，先让彼此的感受被看见，就已经很重要。",
    quote: "不同频并不意味着不适合。比起猜中对方，愿意问一句“你希望我怎样陪你”往往更重要。",
  },
  {
    min: 0,
    name: "重新连接型",
    headlineLead: "在重新靠近之前，",
    headlineTail: "先看见真实的感受。",
    summary:
      "目前的答案说明，你在关系里的一些需要还没有被充分回应。这不是任何一方的“失败”，而是一份值得被认真听见的关系提醒。",
    quote: "暂时感到疏远并不可怕。先从一次没有评判的对话开始，澄清彼此需要，再决定下一步。",
  },
];

const state = {
  yourName: "你",
  partnerName: "TA",
  relationship: "恋爱中",
  currentQuestion: 0,
  answers: Array(questions.length).fill(null),
  result: null,
};

const screens = {
  access: document.querySelector("#accessScreen"),
  intro: document.querySelector("#introScreen"),
  quiz: document.querySelector("#quizScreen"),
  result: document.querySelector("#resultScreen"),
};

const accessForm = document.querySelector("#accessForm");
const accessCode = document.querySelector("#accessCode");
const codeField = document.querySelector("#codeField");
const codeError = document.querySelector("#codeError");
const demoCode = document.querySelector("#demoCode");
const profileForm = document.querySelector("#profileForm");
const yourNameInput = document.querySelector("#yourName");
const partnerNameInput = document.querySelector("#partnerName");
const profileError = document.querySelector("#profileError");
const dimensionChip = document.querySelector("#dimensionChip");
const questionNumber = document.querySelector("#questionNumber");
const questionContext = document.querySelector("#questionContext");
const questionText = document.querySelector("#questionText");
const questionStage = document.querySelector("#questionStage");
const answerError = document.querySelector("#answerError");
const scaleOptions = [...document.querySelectorAll(".scale-option")];
const prevQuestionButton = document.querySelector("#prevQuestion");
const nextQuestionButton = document.querySelector("#nextQuestion");
const nextButtonLabel = document.querySelector("#nextButtonLabel");
const progressCurrent = document.querySelector("#progressCurrent");
const progressFill = document.querySelector("#progressFill");
const progressBar = document.querySelector("#progressBar");
const toast = document.querySelector("#toast");

let questionTransitionTimer = null;
let toastTimer = null;

function showScreen(screenName) {
  Object.values(screens).forEach((screen) => {
    screen.hidden = true;
    screen.classList.remove("is-active");
  });

  screens[screenName].hidden = false;
  screens[screenName].classList.add("is-active");
  window.scrollTo({ top: 0, behavior: "auto" });
}

function setFieldError(field, message, errorElement) {
  field.classList.toggle("is-error", Boolean(message));
  errorElement.textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

function resetToAccess() {
  showScreen("access");
  accessCode.value = "";
  setFieldError(codeField, "", codeError);
  window.setTimeout(() => accessCode.focus(), 120);
}

function resetAll() {
  state.yourName = "你";
  state.partnerName = "TA";
  state.relationship = "恋爱中";
  state.currentQuestion = 0;
  state.answers = Array(questions.length).fill(null);
  state.result = null;
  yourNameInput.value = "";
  partnerNameInput.value = "";
  document.querySelector('input[name="relationship"][value="恋爱中"]').checked = true;
  document
    .querySelectorAll(".input-wrap.is-error")
    .forEach((wrapper) => wrapper.classList.remove("is-error"));
  setFieldError(yourNameInput.closest(".input-wrap"), "", profileError);
  showScreen("intro");
  window.setTimeout(() => yourNameInput.focus(), 180);
}

accessCode.addEventListener("input", () => {
  accessCode.value = accessCode.value.replace(/\D/g, "").slice(0, 4);
  setFieldError(codeField, "", codeError);
});

demoCode.addEventListener("click", () => {
  accessCode.value = ACCESS_CODE;
  setFieldError(codeField, "", codeError);
  accessCode.focus();
});

accessForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!accessCode.value.trim()) {
    setFieldError(codeField, "请输入体验码。", codeError);
    accessCode.focus();
    return;
  }

  if (accessCode.value !== ACCESS_CODE) {
    setFieldError(codeField, "体验码不正确，请重新输入。", codeError);
    accessCode.select();
    return;
  }

  setFieldError(codeField, "", codeError);
  showScreen("intro");
  window.setTimeout(() => yourNameInput.focus(), 250);
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const yourName = yourNameInput.value.trim();
  const partnerName = partnerNameInput.value.trim();

  if (!yourName || !partnerName) {
    const missingInput = !yourName ? yourNameInput : partnerNameInput;
    missingInput.closest(".input-wrap").classList.add("is-error");
    profileError.textContent = "请填写你们两个人的称呼。";
    missingInput.focus();
    return;
  }

  if (yourName === partnerName) {
    partnerNameInput.closest(".input-wrap").classList.add("is-error");
    profileError.textContent = "两个人的称呼不能完全相同。";
    partnerNameInput.focus();
    return;
  }

  state.yourName = yourName;
  state.partnerName = partnerName;
  state.relationship =
    document.querySelector('input[name="relationship"]:checked')?.value || "其他";
  state.currentQuestion = 0;
  state.answers = Array(questions.length).fill(null);
  state.result = null;
  profileError.textContent = "";
  updateQuizSidebar();
  renderQuestion();
  showScreen("quiz");
});

[yourNameInput, partnerNameInput].forEach((input) => {
  input.addEventListener("input", () => {
    input.closest(".input-wrap").classList.remove("is-error");
    profileError.textContent = "";
  });
});

function updateQuizSidebar() {
  document.querySelector("#sideAvatarA").textContent = state.yourName.slice(0, 1);
  document.querySelector("#sideAvatarB").textContent = state.partnerName.slice(0, 1);
  document.querySelector("#sideCoupleNames").textContent =
    `${state.yourName} × ${state.partnerName}`;
  document.querySelector("#sideRelationship").textContent =
    `${state.relationship} · ${questions.length} 道题`;
}

function renderQuestion({ announceChange = false } = {}) {
  const question = questions[state.currentQuestion];
  const dimension = dimensions[question.dimension];
  const displayNumber = String(state.currentQuestion + 1).padStart(2, "0");

  const paint = () => {
    dimensionChip.textContent = dimension.name;
    questionNumber.textContent = displayNumber;
    questionContext.textContent = question.context;
    questionText.textContent = question.text;
    questionStage.classList.remove("is-changing");

    scaleOptions.forEach((option) => {
      const isSelected = Number(option.dataset.value) === state.answers[state.currentQuestion];
      option.classList.toggle("is-selected", isSelected);
      option.setAttribute("aria-pressed", String(isSelected));
    });

    answerError.textContent = "";
    prevQuestionButton.disabled = state.currentQuestion === 0;
    nextButtonLabel.textContent =
      state.currentQuestion === questions.length - 1 ? "查看结果" : "下一题";

    progressCurrent.textContent = displayNumber;
    const progressPercent = Math.round((state.currentQuestion / questions.length) * 100);
    progressFill.style.width = `${progressPercent}%`;
    progressBar.setAttribute("aria-valuenow", String(progressPercent));
  };

  clearTimeout(questionTransitionTimer);
  if (announceChange) {
    questionStage.classList.add("is-changing");
    questionTransitionTimer = window.setTimeout(paint, 150);
  } else {
    paint();
  }
}

scaleOptions.forEach((option) => {
  option.addEventListener("click", () => {
    state.answers[state.currentQuestion] = Number(option.dataset.value);
    answerError.textContent = "";
    scaleOptions.forEach((item) => {
      const isSelected = item === option;
      item.classList.toggle("is-selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });
  });
});

prevQuestionButton.addEventListener("click", () => {
  if (state.currentQuestion === 0) return;
  state.currentQuestion -= 1;
  renderQuestion({ announceChange: true });
});

nextQuestionButton.addEventListener("click", () => {
  if (state.answers[state.currentQuestion] === null) {
    answerError.textContent = "先选一个最接近你真实感受的答案。";
    scaleOptions[0].focus();
    return;
  }

  if (state.currentQuestion < questions.length - 1) {
    state.currentQuestion += 1;
    renderQuestion({ announceChange: true });
    return;
  }

  state.result = calculateResult();
  renderResult();
  showScreen("result");
});

document.addEventListener("keydown", (event) => {
  if (screens.quiz.hidden || document.activeElement?.tagName === "INPUT") return;

  const selectedValue = Number(event.key);
  if (selectedValue >= 1 && selectedValue <= 5) {
    state.answers[state.currentQuestion] = selectedValue;
    const selectedOption = scaleOptions[selectedValue - 1];
    scaleOptions.forEach((option) => {
      const isSelected = option === selectedOption;
      option.classList.toggle("is-selected", isSelected);
      option.setAttribute("aria-pressed", String(isSelected));
    });
    answerError.textContent = "";
    selectedOption.focus();
  }

  if (event.key === "Enter" && document.activeElement?.classList.contains("scale-option")) {
    event.preventDefault();
    nextQuestionButton.click();
  }
});

function scoreDimension(dimensionKey) {
  const indexes = questions
    .map((question, index) => (question.dimension === dimensionKey ? index : -1))
    .filter((index) => index >= 0);
  const answerTotal = indexes.reduce(
    (total, questionIndex) => total + (state.answers[questionIndex] || 3),
    0,
  );
  const minimum = indexes.length;
  const maximum = indexes.length * 5;
  return Math.round(((answerTotal - minimum) / (maximum - minimum)) * 100);
}

function calculateResult() {
  const dimensionScores = Object.keys(dimensions).map((key) => ({
    key,
    score: scoreDimension(key),
  }));
  const average = Math.round(
    dimensionScores.reduce((total, item) => total + item.score, 0) / dimensionScores.length,
  );
  const sorted = [...dimensionScores].sort((a, b) => b.score - a.score);
  const type = resultTypes.find((item) => average >= item.min) || resultTypes.at(-1);

  return {
    score: average,
    type,
    dimensionScores,
    strongest: sorted[0].key,
    lowest: sorted.at(-1).key,
  };
}

function countUp(element, target) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    element.textContent = String(target);
    return;
  }

  const duration = 800;
  const startTime = performance.now();
  const animate = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}

function renderResult() {
  const { score, type, dimensionScores, strongest, lowest } = state.result;
  const coupleNames = `${state.yourName} × ${state.partnerName}`;
  document.querySelector("#resultCoupleNames").textContent = coupleNames;
  document.querySelector("#resultType").textContent = type.name;
  document.querySelector("#resultRelation").textContent = state.relationship;
  document.querySelector("#resultHeadline").innerHTML =
    `${type.headlineLead}<br />${type.headlineTail}`;
  document.querySelector("#resultSummary").textContent = type.summary;

  const scoreRing = document.querySelector("#scoreRing");
  scoreRing.style.setProperty("--score", score);
  scoreRing.setAttribute("aria-label", `关系连接指数 ${score} 分，共 100 分`);
  countUp(document.querySelector("#scoreValue"), score);

  const dimensionList = document.querySelector("#dimensionList");
  dimensionList.innerHTML = "";
  dimensionScores.forEach(({ key, score: dimensionScore }) => {
    const dimension = dimensions[key];
    const row = document.createElement("div");
    row.className = "dimension-row";
    row.innerHTML = `
      <span class="dimension-icon">${dimension.icon}</span>
      <span class="dimension-name">
        <strong>${dimension.name}</strong>
        <small>${dimension.english}</small>
      </span>
      <span class="dimension-track"><i data-width="${dimensionScore}"></i></span>
      <span class="dimension-score">${dimensionScore}<small> /100</small></span>
    `;
    dimensionList.appendChild(row);
  });

  window.requestAnimationFrame(() => {
    document.querySelectorAll(".dimension-track i").forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  });

  document.querySelector("#strengthTitle").textContent = dimensions[strongest].name;
  document.querySelector("#strengthCopy").textContent = dimensions[strongest].strength;
  document.querySelector("#growthTitle").textContent = dimensions[lowest].name;
  document.querySelector("#growthCopy").textContent = dimensions[lowest].growth;
  renderSuggestions(lowest);
}

function renderSuggestions(lowestKey) {
  const suggestionsByDimension = {
    trust: [
      {
        title: "给承诺做一次减法",
        copy: "本周只约定一件一定能做到的小事。稳定感往往不是来自宏大的保证，而是来自一次次被兑现。",
      },
      {
        title: "说出让你安心的动作",
        copy: "告诉对方：“当你 ____ 时，我会更安心。”具体行动比“你要更在意我”更容易被理解。",
      },
      {
        title: "约定一个安全暂停",
        copy: "情绪太满时，可以约定暂停 20 分钟，但要说清楚什么时候回来继续聊，避免沉默变成不确定。",
      },
    ],
    communication: [
      {
        title: "用一分钟只听不答",
        copy: "一人先说一分钟，另一人只复述自己听到了什么。先确认理解，再表达不同意见。",
      },
      {
        title: "把“你总是”换掉",
        copy: "试着说：“当 ____ 发生时，我感到 ____，我希望 ____。”描述具体行为，而不是评价整个人。",
      },
      {
        title: "争执后做一次修复",
        copy: "不只讨论谁对谁错，也问彼此：“刚才哪句话让你最难受？下次我们可以怎么说？”",
      },
    ],
    intimacy: [
      {
        title: "每天十分钟无屏幕",
        copy: "把手机放远一点，只聊今天真实发生的一件小事。稳定的靠近，常常来自不被分心的片刻。",
      },
      {
        title: "交换一张心情卡",
        copy: "每天用一句话形容心情，不解释也可以。先允许彼此被看见，再慢慢练习更深的表达。",
      },
      {
        title: "靠近之前先询问",
        copy: "问一句：“你现在想要建议、陪伴，还是先安静一会儿？”被尊重的关心更容易抵达。",
      },
    ],
    growth: [
      {
        title: "做一次月度复盘",
        copy: "每月聊一次：什么让我们更有力量、什么正在消耗我们、下个月想一起调整什么。",
      },
      {
        title: "把差异变成信息",
        copy: "遇到不同选择时，先了解它背后的担心与期待。差异不一定需要消除，也可以被共同翻译。",
      },
      {
        title: "一起完成一件小事",
        copy: "共同做一顿饭、整理一个角落或完成一次短途散步，让“我们是一队”重新落到具体行动里。",
      },
    ],
  };

  const suggestions = suggestionsByDimension[lowestKey];
  const suggestionList = document.querySelector("#suggestionList");
  suggestionList.innerHTML = suggestions
    .map(
      (item, index) => `
        <article class="suggestion-item">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `,
    )
    .join("");
}

async function shareResult() {
  if (!state.result) return;

  const text =
    `${state.yourName} × ${state.partnerName} 的关系测试结果：${state.result.score} 分，` +
    `${state.result.type.name}。最同频的是${dimensions[state.result.strongest].name}，` +
    `值得继续经营的是${dimensions[state.result.lowest].name}。`;
  const buttonLabel = document.querySelector("#shareButtonLabel");

  try {
    if (navigator.share && window.matchMedia("(max-width: 820px)").matches) {
      await navigator.share({
        title: `${state.yourName} × ${state.partnerName} · 两人关系测试`,
        text,
      });
      buttonLabel.textContent = "已唤起分享";
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      buttonLabel.textContent = "结果已复制";
      showToast("结果摘要已复制，可以发给 TA 了");
    } else {
      fallbackCopy(text);
    }
  } catch (error) {
    if (error?.name !== "AbortError") {
      fallbackCopy(text);
    }
  }

  window.setTimeout(() => {
    buttonLabel.textContent = "把结果分享给 TA";
  }, 2400);
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    document.querySelector("#shareButtonLabel").textContent = "结果已复制";
    showToast("结果摘要已复制，可以发给 TA 了");
  } catch {
    showToast("复制失败，请稍后再试");
  }
  textarea.remove();
}

document.querySelector("#shareResult").addEventListener("click", shareResult);
document.querySelector("#restartResult").addEventListener("click", resetAll);
document.querySelector("#restartTop").addEventListener("click", resetAll);
document.querySelectorAll('[data-action="lock"]').forEach((button) => {
  button.addEventListener("click", resetToAccess);
});
document.querySelector('[data-action="top"]').addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("pageshow", () => {
  accessCode.value = "";
});
