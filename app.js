"use strict";

const activitiesByGrade = {
  1: klasse1Activities,
  2: klasse2Activities,
  3: klasse3Activities,
  4: klasse4Activities
};
const gradeStorageNames = { 1: "eins", 2: "zwei", 3: "drei", 4: "vier" };
const questionsPerRound = 4;
const activityGrid = document.querySelector("#activity-grid");
const gradeSelector = document.querySelector("#grade-selector");
const classroom = document.querySelector("#classroom");
const quizDialog = document.querySelector("#quiz-dialog");
const quizContent = document.querySelector("#quiz-content");
const quizSubject = document.querySelector("#quiz-subject");
const quizProgressFill = document.querySelector("#quiz-progress-fill");
const liveMessage = document.querySelector("#live-message");
const gradeSwitch = document.querySelector("#change-grade");
const themeToggle = document.querySelector("#theme-toggle");
let activities = [];
let storageKey = "";
let questionSetStorageKey = "";
let activeActivity = null;
let activeQuestions = [];
let questionIndex = 0;
let correctAnswers = 0;
let answered = false;
let progress = { scores: {} };
let sessionSeed = "";
let questionSets = {};

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Zum hellen Design wechseln" : "Zum dunklen Design wechseln");
  themeToggle.lastElementChild.textContent = isDark ? "Helles Design" : "Dunkles Design";
  themeToggle.firstElementChild.textContent = isDark ? "☀️" : "🌙";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#1b221f" : "#f8f7f2";
}

function loadTheme() {
  try {
    setTheme(localStorage.getItem("lernsterne-theme") === "light" ? "light" : "dark");
  } catch (error) {
    console.warn("Design-Einstellung konnte nicht geladen werden.", error);
    setTheme("dark");
  }
}

function toggleTheme() {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    localStorage.setItem("lernsterne-theme", theme);
  } catch (error) {
    console.warn("Design-Einstellung konnte nicht gespeichert werden.", error);
  }
}

function openGrade(grade) {
  if (!Object.hasOwn(activitiesByGrade, grade)) {
    throw new RangeError(`Unbekannte Klassenstufe: ${grade}`);
  }
  activities = activitiesByGrade[grade];
  storageKey = `klasse-${gradeStorageNames[grade]}-progress-v1`;
  questionSetStorageKey = `klasse-${gradeStorageNames[grade]}-question-set-v1`;
  progress = loadProgress();
  sessionSeed = loadSessionSeed();
  questionSets = buildQuestionSets(sessionSeed);
  gradeSelector.hidden = true;
  classroom.hidden = false;
  gradeSwitch.hidden = false;
  document.querySelector("#class-kicker").textContent = `KLASSE ${grade} · SCHÖN, DASS DU DA BIST`;
  document.title = `Klasse ${grade} — Mein Lernplatz`;
  document.querySelectorAll(".subject-tab").forEach((tab) => {
    const active = tab.dataset.filter === "all";
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  renderActivities();
  updateProgress();
}

function showGradeSelector() {
  if (quizDialog.open) quizDialog.close();
  activities = [];
  classroom.hidden = true;
  gradeSelector.hidden = false;
  gradeSwitch.hidden = true;
  document.title = "Lernsterne — Mein Lernplatz";
}

function createSessionSeed() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function loadSessionSeed() {
  try {
    const stored = sessionStorage.getItem(questionSetStorageKey);
    if (stored) return stored;
    const seed = createSessionSeed();
    sessionStorage.setItem(questionSetStorageKey, seed);
    return seed;
  } catch (error) {
    console.warn("Frageauswahl konnte nicht gespeichert werden.", error);
    return createSessionSeed();
  }
}

function createRandom(seed) {
  let state = 2166136261;
  for (const character of seed) {
    state ^= character.charCodeAt(0);
    state = Math.imul(state, 16777619);
  }
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function selectQuestions(activity, seed) {
  const random = createRandom(`${seed}:${activity.id}`);
  const shuffled = [...activity.questions];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled
    .slice(0, Math.min(questionsPerRound, shuffled.length))
    .map((question) => {
      const answerOrder = question.answers.map((_, index) => index);
      const shuffleAnswers = createRandom(`${seed}:${activity.id}:${question.prompt}`);
      for (let index = answerOrder.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(shuffleAnswers() * (index + 1));
        [answerOrder[index], answerOrder[swapIndex]] = [answerOrder[swapIndex], answerOrder[index]];
      }
      return {
        ...question,
        answers: answerOrder.map((index) => question.answers[index]),
        correct: answerOrder.indexOf(question.correct)
      };
    });
}

function buildQuestionSets(seed) {
  return Object.fromEntries(activities.map((activity) => [
    activity.id,
    selectQuestions(activity, seed)
  ]));
}

function reshuffleQuestionSets() {
  sessionSeed = createSessionSeed();
  try {
    sessionStorage.setItem(questionSetStorageKey, sessionSeed);
  } catch (error) {
    console.warn("Neue Frageauswahl konnte nicht gespeichert werden.", error);
  }
  questionSets = buildQuestionSets(sessionSeed);
  renderActivities(document.querySelector(".subject-tab.is-active").dataset.filter);
  liveMessage.textContent = "Die Fragen wurden neu gemischt.";
}

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
    const scores = stored && stored.scores && typeof stored.scores === "object" ? stored.scores : {};
    return {
      scores: Object.fromEntries(
        activities
          .filter((activity) => Number.isInteger(scores[activity.id]) && scores[activity.id] >= 0)
          .map((activity) => [activity.id, Math.min(scores[activity.id], questionsPerRound)])
      )
    };
  } catch (error) {
    console.warn("Lernfortschritt konnte nicht geladen werden.", error);
    return { scores: {} };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch (error) {
    console.warn("Lernfortschritt konnte nicht gespeichert werden.", error);
  }
}

function updateProgress() {
  const completed = Object.keys(progress.scores).length;
  const stars = Object.values(progress.scores).reduce((sum, score) => sum + score, 0);
  const dailyStars = Math.min(stars, 3);
  document.querySelector("#star-count").textContent = String(stars);
  document.querySelector("#progress-bar").setAttribute("aria-valuenow", String(dailyStars));
  document.querySelector("#progress-fill").style.width = `${(dailyStars / 3) * 100}%`;
  document.querySelector("#progress-caption").textContent = completed
    ? `Schon ${completed} ${completed === 1 ? "Übung" : "Übungen"} ausprobiert – toll gemacht!`
    : "Fang mit einer Übung an!";
}

function renderActivities(filter = "all") {
  const visible = activities.filter((activity) => filter === "all" || activity.subject === filter);
  document.querySelector("#activity-count").textContent = `${visible.length} ${visible.length === 1 ? "Übung" : "Übungen"}`;
  activityGrid.replaceChildren(...visible.map(createActivityCard));
}

function createActivityCard(activity) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "activity-card";
  card.dataset.activityId = activity.id;
  const done = Object.hasOwn(progress.scores, activity.id);
  const labels = { deutsch: "Deutsch", mathe: "Mathe", hsu: "HSU" };
  card.innerHTML = `
    <span class="card-top">
      <span class="card-illustration ${activity.subject}" aria-hidden="true">${activity.icon}</span>
      <span class="subject-label">${labels[activity.subject]}</span>
    </span>
    ${done ? '<span class="done-badge">✓ Schon geübt</span>' : ""}
    <span class="card-title">${activity.title}</span>
    <span class="card-description">${activity.description}</span>
    <span class="card-level">${activity.level}</span>
    <span class="card-bottom">
      <span class="card-meta">${questionsPerRound} Fragen pro Runde · ca. 2 Min.</span>
      <span class="card-cta">Los geht's <span class="arrow" aria-hidden="true">→</span></span>
    </span>`;
  const title = document.createElement("h3");
  title.textContent = activity.title;
  card.querySelector(".card-title").replaceWith(title);
  card.addEventListener("click", () => startActivity(activity));
  return card;
}

function startActivity(activity) {
  activeActivity = activity;
  activeQuestions = questionSets[activity.id];
  questionIndex = 0;
  correctAnswers = 0;
  answered = false;
  quizSubject.textContent = `${activity.icon}  ${activity.subjectName}`;
  showQuestion();
  quizDialog.showModal();
}

function showQuestion() {
  const question = activeQuestions[questionIndex];
  answered = false;
  quizProgressFill.style.width = `${(questionIndex / activeQuestions.length) * 100}%`;

  const count = document.createElement("p");
  count.className = "question-count";
  count.textContent = `Frage ${questionIndex + 1} von ${activeQuestions.length}`;
  const heading = document.createElement("h2");
  heading.id = "quiz-title";
  heading.textContent = question.prompt;
  const visual = document.createElement("div");
  visual.className = "quiz-visual";
  visual.setAttribute("aria-hidden", "true");
  visual.textContent = question.visual;
  const answers = document.createElement("div");
  answers.className = "answer-grid";
  answers.setAttribute("role", "group");
  answers.setAttribute("aria-label", "Wähle eine Antwort");

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = answer;
    button.addEventListener("click", () => selectAnswer(index, button, answers, question));
    answers.append(button);
  });

  const feedback = document.createElement("p");
  feedback.className = "answer-feedback";
  feedback.id = "answer-feedback";
  feedback.setAttribute("aria-live", "polite");
  const next = document.createElement("button");
  next.type = "button";
  next.className = "quiz-next";
  next.textContent = questionIndex === activeQuestions.length - 1 ? "Fertig!" : "Weiter";
  next.disabled = true;
  next.addEventListener("click", nextQuestion);

  quizContent.replaceChildren(count, heading, visual, answers, feedback, next);
}

function selectAnswer(index, selectedButton, answerGroup, question) {
  if (answered) return;
  answered = true;
  const buttons = [...answerGroup.querySelectorAll("button")];
  buttons.forEach((button) => { button.disabled = true; });
  const feedback = document.querySelector("#answer-feedback");
  const isCorrect = index === question.correct;
  if (isCorrect) {
    correctAnswers += 1;
    selectedButton.classList.add("is-correct");
    feedback.textContent = ["Super gemacht! 🌟", "Ganz richtig! ✨", "Klasse aufgepasst! 🎉"][questionIndex % 3];
  } else {
    selectedButton.classList.add("is-wrong");
    buttons[question.correct].classList.add("is-correct");
    feedback.textContent = question.hint;
  }
  document.querySelector(".quiz-next").disabled = false;
  liveMessage.textContent = isCorrect ? "Richtig! Gut gemacht." : `Noch nicht. ${question.hint}`;
}

function nextQuestion() {
  if (questionIndex < activeQuestions.length - 1) {
    questionIndex += 1;
    showQuestion();
    return;
  }
  showResult();
}

function showResult() {
  const previousBest = progress.scores[activeActivity.id] || 0;
  progress.scores[activeActivity.id] = Math.max(previousBest, correctAnswers);
  saveProgress();
  updateProgress();
  renderActivities(document.querySelector(".subject-tab.is-active").dataset.filter);
  quizProgressFill.style.width = "100%";

  const result = document.createElement("div");
  result.className = "result-view";
  const emoji = document.createElement("div");
  emoji.className = "result-emoji";
  emoji.setAttribute("aria-hidden", "true");
  emoji.textContent = correctAnswers === activeQuestions.length ? "🏆" : correctAnswers > 0 ? "🌟" : "🌱";
  const heading = document.createElement("h2");
  heading.id = "quiz-title";
  heading.textContent = correctAnswers === activeQuestions.length ? "Alles richtig!" : "Gut geübt!";
  const description = document.createElement("p");
  description.textContent = `Du hast ${correctAnswers} von ${activeQuestions.length} Fragen richtig. ${correctAnswers === activeQuestions.length ? "Du bist ein echter Lernprofi!" : "Übung macht dich jeden Tag sicherer."}`;
  const stars = document.createElement("div");
  stars.className = "result-stars";
  stars.setAttribute("aria-label", `${correctAnswers} Sterne verdient`);
  stars.textContent = `${"★".repeat(correctAnswers)}${"☆".repeat(activeQuestions.length - correctAnswers)}`;
  const close = document.createElement("button");
  close.type = "button";
  close.className = "quiz-next";
  close.textContent = "Zurück zu den Übungen";
  close.addEventListener("click", () => quizDialog.close());
  result.append(emoji, heading, description, stars, close);
  quizContent.replaceChildren(result);
  liveMessage.textContent = `Übung geschafft. ${correctAnswers} von ${activeQuestions.length} Fragen richtig.`;
}

document.querySelectorAll(".subject-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".subject-tab").forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderActivities(tab.dataset.filter);
  });
});

document.querySelectorAll(".grade-card").forEach((card) => {
  card.addEventListener("click", () => openGrade(Number(card.dataset.grade)));
});
gradeSwitch.addEventListener("click", showGradeSelector);
themeToggle.addEventListener("click", toggleTheme);
document.querySelector("#close-quiz").addEventListener("click", () => quizDialog.close());
document.querySelector("#reshuffle-questions").addEventListener("click", reshuffleQuestionSets);
quizDialog.addEventListener("click", (event) => {
  if (event.target === quizDialog) quizDialog.close();
});

loadTheme();
