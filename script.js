const questions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
        answer: "Delhi"
    },
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Central Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Creative Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    }
];

let currentQ = 0;
let score = 0;
let timeLeft = 60;
let timer;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const timeEl = document.getElementById("time");

function loadQuestion() {
    const q = questions[currentQ];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("div");
        btn.textContent = option;
        btn.classList.add("option");

        btn.onclick = () => selectAnswer(option);
        optionsEl.appendChild(btn);
    });
}

function selectAnswer(selected) {
    const correct = questions[currentQ].answer;
    if (selected === correct) {
        score++;
    }
}

nextBtn.onclick = () => {
    currentQ++;
    if (currentQ < questions.length) {
        loadQuestion();
    } else {
        endExam();
    }
};

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            endExam();
        }
    }, 1000);
}

function endExam() {
    clearInterval(timer);
    document.getElementById("quiz").classList.add("hidden");
    nextBtn.style.display = "none";

    resultEl.classList.remove("hidden");
    resultEl.innerHTML = `<h2>Your Score: ${score} / ${questions.length}</h2>`;
}

loadQuestion();
startTimer();