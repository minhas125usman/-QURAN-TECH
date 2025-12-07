const quizData = [
  {question: "Which Surah is the 1st chapter of Quran?", options: ["Al-Fatiha", "Al-Baqara", "An-Nisa"], answer: "Al-Fatiha"},
  {question: "Which Surah is the 2nd chapter of Quran?", options: ["Al-Baqara", "Yaseen", "Al-Fatiha"], answer: "Al-Baqara"},
  {question: "Which Surah is the 3rd chapter of Quran?", options: ["Al-Fatiha", "Aali Imran", "An-Nisa"], answer: "Aali Imran"},
  {question: "Which Surah is the 4th chapter of Quran?", options: ["Al-Baqara", "An-Nisa", "Al-Maida"], answer: "An-Nisa"},
  {question: "Which Surah is the 5th chapter of Quran?", options: ["Al-Maida", "Al-Anam", "Yunus"], answer: "Al-Maida"},
  {question: "Which Surah is the 6th chapter?", options: ["Al-Anam", "Al-Araf", "Al-Anfal"], answer: "Al-Anam"},
  {question: "Which Surah is the 7th chapter?", options: ["Al-Araf", "Al-Baqara", "Al-Fatiha"], answer: "Al-Araf"},
  {question: "Which Surah is the 8th chapter?", options: ["Al-Anfal", "At-Tauba", "Yunus"], answer: "Al-Anfal"},
  {question: "Which Surah is the 9th chapter?", options: ["At-Tauba", "Yunus", "Hud"], answer: "At-Tauba"},
  {question: "Which Surah is the 10th chapter?", options: ["Yunus", "Hud", "Yusuf"], answer: "Yunus"},
  {question: "Which Surah is the 11th chapter?", options: ["Hud", "Yusuf", "Ar-Rad"], answer: "Hud"},
  {question: "Which Surah is the 12th chapter?", options: ["Yusuf", "Ibrahim", "An-Nahl"], answer: "Yusuf"},
  {question: "Which Surah is the 13th chapter?", options: ["Ar-Rad", "Ibrahim", "An-Nahl"], answer: "Ar-Rad"},
  {question: "Which Surah is the 14th chapter?", options: ["Ibrahim", "Hud", "An-Nahl"], answer: "Ibrahim"},
  {question: "Which Surah is the 15th chapter?", options: ["Al-Hijr", "Ibrahim", "Yusuf"], answer: "Al-Hijr"},
  {question: "Which Surah is the 16th chapter?", options: ["An-Nahl", "Al-Isra", "Al-Kahf"], answer: "An-Nahl"},
  {question: "Which Surah is the 17th chapter?", options: ["Al-Isra", "Al-Kahf", "Maryam"], answer: "Al-Isra"},
  {question: "Which Surah is the 18th chapter?", options: ["Maryam", "Al-Kahf", "Al-Anbiya"], answer: "Al-Kahf"},
  {question: "Which Surah is the 19th chapter?", options: ["Maryam", "Al-Anbiya", "Al-Hajj"], answer: "Maryam"},
  {question: "Which Surah is the 20th chapter?", options: ["Ta-Ha", "Maryam", "Al-Anbiya"], answer: "Ta-Ha"}
];

let currentQ = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  let q = quizData[currentQ];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach(opt => {
    let btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (selected === quizData[currentQ].answer) {
    score++;
  }
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQ++;
  if (currentQ < quizData.length) {
    loadQuestion();
    nextBtn.style.display = "none";
  } else {
    questionEl.textContent = "Quiz Completed!";
    optionsEl.innerHTML = "";
    resultEl.textContent = `Your Score: ${score}/${quizData.length}`;
    nextBtn.style.display = "none";
  }
});

loadQuestion();
