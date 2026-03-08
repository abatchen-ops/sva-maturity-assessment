const questions = [
  {
    pillar: "Culture & Leadership",
    text: "How is outcomes measurement viewed by your executive team and board?",
    options: [
      { label: "(1) Not a priority; rarely discussed.", score: 1 },
      { label: "(2) Viewed primarily as a compliance requirement for funders.", score: 2 },
      { label: "(3) Valued internally, but mostly driven by a few champions.", score: 3 },
      { label: "(4) Championed at the board level and embedded in our strategic goals.", score: 4 }
    ]
  },
  {
    pillar: "Culture & Leadership",
    text: "How are time and financial resources allocated for data and evaluation?",
    options: [
      { label: "(1) No dedicated budget or staff time.", score: 1 },
      { label: "(2) Ad-hoc funding, usually tied to specific, short-term grants.", score: 2 },
      { label: "(3) Dedicated staff time, but tight budgets for systems or external evaluation.", score: 3 },
      { label: "(4) Core operational funding is dedicated to evaluation staff and data systems.", score: 4 }
    ]
  },
  {
    pillar: "Frameworks & Metrics",
    text: "To what extent do you have a defined Theory of Change (ToC) or Program Logic?",
    options: [
      { label: "(1) We do not have documented models for our programs.", score: 1 },
      { label: "(2) We have legacy models, but they are outdated or rarely referenced.", score: 2 },
      { label: "(3) We have a clear ToC, but it is not consistently applied across all programs.", score: 3 },
      { label: "(4) We have an organization-wide ToC that directly links to all program logics.", score: 4 }
    ]
  },
  {
    pillar: "Frameworks & Metrics",
    text: "How clearly defined are your outcomes and measurement indicators?",
    options: [
      { label: "(1) We mostly track outputs (e.g., number of attendees).", score: 1 },
      { label: "(2) We track some outcomes, but indicators are inconsistent or hard to measure.", score: 2 },
      { label: "(3) We have a standardized outcomes framework with clear indicators.", score: 3 },
      { label: "(4) We have a comprehensive framework that includes standardized, validated measurement tools.", score: 4 }
    ]
  },
  {
    pillar: "Data & Systems",
    text: "How do you primarily collect and store client/outcomes data?",
    options: [
      { label: "(1) Paper forms and fragmented Excel spreadsheets.", score: 1 },
      { label: "(2) A basic database or CRM, but data entry is manual and often duplicated.", score: 2 },
      { label: "(3) A centralized CRM, but it lacks advanced reporting capabilities.", score: 3 },
      { label: "(4) An integrated, automated system that links program data with outcomes data.", score: 4 }
    ]
  },
  {
    pillar: "Data & Systems",
    text: "How confident are you in the quality and accuracy of your data?",
    options: [
      { label: "(1) Low confidence; data is often missing or unreliable.", score: 1 },
      { label: "(2) Moderate confidence; it takes a lot of manual cleaning to get it right.", score: 2 },
      { label: "(3) High confidence for specific programs, but inconsistent organization-wide.", score: 3 },
      { label: "(4) Very high confidence; we have strong data governance and validation processes.", score: 4 }
    ]
  },
  {
    pillar: "Learning & Reporting",
    text: "How frequently do program teams review outcomes data?",
    options: [
      { label: "(1) Rarely or never.", score: 1 },
      { label: "(2) Annually, usually when a funder report is due.", score: 2 },
      { label: "(3) Quarterly, to review progress against targets.", score: 3 },
      { label: "(4) Monthly or continuously, to actively adjust and improve service delivery.", score: 4 }
    ]
  },
  {
    pillar: "Learning & Reporting",
    text: "How is your outcomes data utilized?",
    options: [
      { label: "(1) We don't really use it.", score: 1 },
      { label: "(2) Strictly for external funder reporting and compliance.", score: 2 },
      { label: "(3) For internal performance management and some marketing.", score: 3 },
      { label: "(4) To drive strategic decision-making, service redesign, and advocacy.", score: 4 }
    ]
  }
];

const recommendationsMap = {
  "Culture & Leadership": "Diagnosis: Your organization has an opportunity to build stronger executive alignment. Recommended SVA Support: Leadership Alignment Workshop to build a shared vision for an outcomes-driven culture.",
  "Frameworks & Metrics": "Diagnosis: You have an opportunity to clearly define what success looks like. Recommended SVA Support: Theory of Change & Outcomes Framework co-design to select practical, validated indicators.",
  "Data & Systems": "Diagnosis: Your data systems are currently creating friction rather than enabling insights. Recommended SVA Support: Data Strategy & Architecture, CRM selection, or PowerBI dashboard development.",
  "Learning & Reporting": "Diagnosis: You are collecting data, but not yet leveraging it fully. Recommended SVA Support: Evaluation & Strategic Revenue Diversification (e.g., Pay-for-Success models)."
};

const landingSection = document.getElementById("landing");
const quizSection = document.getElementById("quiz");
const resultsSection = document.getElementById("results");

const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

const pillarLabel = document.getElementById("pillar-label");
const questionCounter = document.getElementById("question-counter");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");

const scoreSummary = document.getElementById("score-summary");
const recommendationsBlock = document.getElementById("recommendations");

let currentQuestionIndex = 0;
let selectedScore = null;
let answers = [];
let radarChart = null;

function startAssessment() {
  landingSection.classList.add("hidden");
  resultsSection.classList.add("hidden");
  quizSection.classList.remove("hidden");

  currentQuestionIndex = 0;
  selectedScore = null;
  answers = [];

  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentQuestionIndex];
  selectedScore = null;
  nextButton.disabled = true;

  pillarLabel.textContent = question.pillar;
  questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionText.textContent = question.text;

  optionsContainer.innerHTML = "";

  question.options.forEach((option, optionIndex) => {
    const optionId = `q${currentQuestionIndex}_opt${optionIndex}`;

    const label = document.createElement("label");
    label.className = "option";
    label.setAttribute("for", optionId);

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = `question_${currentQuestionIndex}`;
    radio.id = optionId;
    radio.value = String(option.score);

    radio.addEventListener("change", () => {
      selectedScore = option.score;
      nextButton.disabled = false;
    });

    const text = document.createElement("span");
    text.textContent = option.label;

    label.appendChild(radio);
    label.appendChild(text);
    optionsContainer.appendChild(label);
  });

  nextButton.textContent = currentQuestionIndex === questions.length - 1 ? "Finish Assessment" : "Next Question";
}

function handleNext() {
  if (selectedScore === null) return;

  answers.push({
    pillar: questions[currentQuestionIndex].pillar,
    score: selectedScore
  });

  currentQuestionIndex += 1;

  if (currentQuestionIndex < questions.length) {
    renderQuestion();
    return;
  }

  showResults();
}

function calculatePillarAverages() {
  const pillarTotals = {};

  answers.forEach((answer) => {
    if (!pillarTotals[answer.pillar]) {
      pillarTotals[answer.pillar] = { total: 0, count: 0 };
    }

    pillarTotals[answer.pillar].total += answer.score;
    pillarTotals[answer.pillar].count += 1;
  });

  const orderedPillars = [
    "Culture & Leadership",
    "Frameworks & Metrics",
    "Data & Systems",
    "Learning & Reporting"
  ];

  return orderedPillars.map((pillar) => {
    const data = pillarTotals[pillar];
    return {
      pillar,
      average: data ? Number((data.total / data.count).toFixed(2)) : 0
    };
  });
}

function showResults() {
  quizSection.classList.add("hidden");
  resultsSection.classList.remove("hidden");

  const pillarScores = calculatePillarAverages();
  renderChart(pillarScores);
  renderSummary(pillarScores);
  renderRecommendations(pillarScores);
}

function renderChart(pillarScores) {
  const labels = pillarScores.map((item) => item.pillar);
  const values = pillarScores.map((item) => item.average);

  const ctx = document.getElementById("results-chart").getContext("2d");

  if (radarChart) {
    radarChart.destroy();
  }

  radarChart = new Chart(ctx, {
    type: "radar",
    data: {
      labels,
      datasets: [
        {
          label: "Maturity Score",
          data: values,
          backgroundColor: "rgba(0, 160, 168, 0.2)",
          borderColor: "#005b70",
          pointBackgroundColor: "#005b70",
          pointHoverBackgroundColor: "#00a0a8",
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          min: 0,
          max: 4,
          ticks: {
            stepSize: 1,
            backdropColor: "transparent",
            color: "#52606d"
          },
          pointLabels: {
            color: "#1f2933",
            font: {
              size: 12,
              family: "Aptos, Manrope, Segoe UI, sans-serif"
            }
          },
          grid: {
            color: "rgba(82, 96, 109, 0.25)"
          },
          angleLines: {
            color: "rgba(82, 96, 109, 0.2)"
          }
        }
      },
      plugins: {
        legend: {
          labels: {
            color: "#1f2933"
          }
        }
      }
    }
  });
}

function renderSummary(pillarScores) {
  const summaryParts = pillarScores.map((item) => `${item.pillar}: ${item.average.toFixed(2)}`);
  scoreSummary.textContent = summaryParts.join(" | ");
}

function renderRecommendations(pillarScores) {
  recommendationsBlock.innerHTML = "";

  const lowScores = pillarScores.filter((item) => item.average <= 2.5);

  if (!lowScores.length) {
    const positive = document.createElement("div");
    positive.className = "recommendation-ok";
    positive.textContent = "All pillars are at or above 2.5. Your organisation has a strong baseline across outcomes maturity dimensions.";
    recommendationsBlock.appendChild(positive);
    return;
  }

  lowScores.forEach((item) => {
    const card = document.createElement("article");
    card.className = "recommendation-item";

    const title = document.createElement("strong");
    title.textContent = `${item.pillar} (${item.average.toFixed(2)})`;

    const body = document.createElement("p");
    body.textContent = recommendationsMap[item.pillar] || "Diagnosis: Opportunity identified. Recommended SVA Support: Advisory uplift.";

    card.appendChild(title);
    card.appendChild(body);
    recommendationsBlock.appendChild(card);
  });
}

startButton.addEventListener("click", startAssessment);
nextButton.addEventListener("click", handleNext);
restartButton.addEventListener("click", startAssessment);
