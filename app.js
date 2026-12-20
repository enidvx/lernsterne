"use strict";

const storageKey = "klasse-eins-progress-v1";
const activityGrid = document.querySelector("#activity-grid");
const quizDialog = document.querySelector("#quiz-dialog");
const quizContent = document.querySelector("#quiz-content");
const quizSubject = document.querySelector("#quiz-subject");
const quizProgressFill = document.querySelector("#quiz-progress-fill");
const liveMessage = document.querySelector("#live-message");
let activeActivity = null;
let questionIndex = 0;
let correctAnswers = 0;
let answered = false;
let progress = loadProgress();

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
    const scores = stored && stored.scores && typeof stored.scores === "object" ? stored.scores : {};
    return {
      scores: Object.fromEntries(
        activities
          .filter((activity) => Number.isInteger(scores[activity.id]) && scores[activity.id] >= 0)
          .map((activity) => [activity.id, Math.min(scores[activity.id], activity.questions.length)])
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
      <span class="card-meta">${activity.questions.length} kleine Fragen · ca. 2 Min.</span>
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
  questionIndex = 0;
  correctAnswers = 0;
  answered = false;
  quizSubject.textContent = `${activity.icon}  ${activity.subjectName}`;
  showQuestion();
  quizDialog.showModal();
}

function showQuestion() {
  const question = activeActivity.questions[questionIndex];
  answered = false;
  quizProgressFill.style.width = `${(questionIndex / activeActivity.questions.length) * 100}%`;

  const count = document.createElement("p");
  count.className = "question-count";
  count.textContent = `Frage ${questionIndex + 1} von ${activeActivity.questions.length}`;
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
  next.textContent = questionIndex === activeActivity.questions.length - 1 ? "Fertig!" : "Weiter";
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
  if (questionIndex < activeActivity.questions.length - 1) {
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
  emoji.textContent = correctAnswers === activeActivity.questions.length ? "🏆" : correctAnswers > 0 ? "🌟" : "🌱";
  const heading = document.createElement("h2");
  heading.id = "quiz-title";
  heading.textContent = correctAnswers === activeActivity.questions.length ? "Alles richtig!" : "Gut geübt!";
  const description = document.createElement("p");
  description.textContent = `Du hast ${correctAnswers} von ${activeActivity.questions.length} Fragen richtig. ${correctAnswers === activeActivity.questions.length ? "Du bist ein echter Lernprofi!" : "Übung macht dich jeden Tag sicherer."}`;
  const stars = document.createElement("div");
  stars.className = "result-stars";
  stars.setAttribute("aria-label", `${correctAnswers} Sterne verdient`);
  stars.textContent = `${"★".repeat(correctAnswers)}${"☆".repeat(activeActivity.questions.length - correctAnswers)}`;
  const close = document.createElement("button");
  close.type = "button";
  close.className = "quiz-next";
  close.textContent = "Zurück zu den Übungen";
  close.addEventListener("click", () => quizDialog.close());
  result.append(emoji, heading, description, stars, close);
  quizContent.replaceChildren(result);
  liveMessage.textContent = `Übung geschafft. ${correctAnswers} von ${activeActivity.questions.length} Fragen richtig.`;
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

document.querySelector("#close-quiz").addEventListener("click", () => quizDialog.close());
quizDialog.addEventListener("click", (event) => {
  if (event.target === quizDialog) quizDialog.close();
});

renderActivities();
updateProgress();
