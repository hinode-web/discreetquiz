
const questions = [
    {
        question: "(P ⊃ Q) ^ (R ⊃ S) | P v R | ~Q v T | ~T / S v T",
        answers: [
            { text: "5, Conj | 6, Conj | 7, MP | 8, MT | 9, DS | 10, HS | 11, Add", correct: false },
            { text: "5, Simp | 6, Simp | 7, DS | 8, MT | 9, DS | 10, MP | 11, Add", correct: true },
            { text: "5, Simp | 6, Add | 7, MT | 8, DS | 9, MP | 10, HS | 11, Conj", correct: false },
            { text: "5, DM | 6, DN | 7, DS | 8, MP | 9, MT | 10, MP | 11, Simp", correct: false },
        ]
    },
    {
        question: "A v B | ~A | B ⊃ C | C ⊃ D / D",
        answers: [
            { text: "5, Simp | 6, DS | 7, Add", correct: false },
            { text: "5, MT | 6, HS | 7, MP", correct: false },
            { text: "5, MP | 6, DS | 7, HS", correct: false },
            { text: "5, DS | 6, MP | 7, MP", correct: true },
        ]
    },
    {
        question: "(M ⊃ N) ^ (N ⊃ O) | M | O ⊃ P | P ⊃ Q / Q",
        answers: [
            { text: "5, Simp | 6, Simp | 7, HS | 8, MP | 9, MP | 10, MP", correct: true },
            { text: "5, Conj | 6, Simp | 7, DS | 8, MT | 9, HS | 10, MP", correct: false },
            { text: "5, Simp | 6, Add | 7, MP | 8, HS | 9, DS | 10, MP", correct: false },
            { text: "5, DM | 6, DN | 7, HS | 8, MP | 9, MT | 10, MP", correct: false },
        ]
    },
    {
        question: "~(A ^ B) | A | C ⊃ D | D ⊃ E / ~B ^ (C ⊃ E)",
        answers: [
            { text: "5, DN | 6, MT | 7, MP | 8, Add", correct: false },
            { text: "5, DM | 6, DS | 7, HS | 8, Conj", correct: true },
            { text: "5, Simp | 6, MP | 7, DS | 8, Conj", correct: false },
            { text: "5, DM | 6, MP | 7, HS | 8, Add", correct: false },
        ]
    },
    {
        question: " P ⊃ Q | R ⊃ S | P ^ R | Q ⊃ T / S ^ T",
        answers: [
            { text: "5, Conj | 6, Simp | 7, MT | 8, DS | 9, HS | 10, Add", correct: false },
            { text: "5, Simp | 6, Add | 7, DS | 8, MP | 9, MT | 10, Conj", correct: false },
            { text: "5, Simp | 6, Simp | 7, MP | 8, MP | 9, MP | 10, Conj", correct: true },
            { text: "5, DM | 6, DN | 7, MP | 8, HS | 9, DS | 10, Simp", correct: false },
        ]
    },
    {
        question: "(X v Y) ⊃ Z | ~Z | A ⊃ B | B ⊃ C / ~X ^ ~Y",
        answers: [
            { text: "5, HS | 6, Simp", correct: false },
            { text: "5, DS | 6, DM", correct: false },
            { text: "5, MP | 6, DN", correct: false },
            { text: "5, MT | 6, DM", correct: true },
        ]
    },
    {
        question: "A ≡ B | B ⊃ C | A | C ⊃ D / D",
        answers: [
            { text: "5, Simp | 6, MT | 7, MP | 8, Add", correct: false },
            { text: "5, ME | 6, Simp | 7, MP | 8, MP | 9, MP", correct: true },
            { text: "5, Simp | 6, MP | 7, DS | 8, Conj", correct: false },
            { text: "5, DM | 6, MP | 7, HS | 8, Add", correct: false },
        ]
    },
    {
        question: "(P ^ Q) ⊃ R | P | Q | R ⊃ S / S",
        answers: [
            { text: "5, Conj | 6, MP | 7, MT | 8, DS | 9, HS | 10, Add", correct: false },
            { text: "5, Simp | 6, Add | 7, DS | 8, MP | 9, MT | 10, Conj", correct: false },
            { text: "5, Conj | 6, MP | 7, MP", correct: true },
            { text: "5, DM | 6, DN | 7, MP | 8, HS | 9, DS | 10, Simp", correct: false },
        ]
    },
    {
        question: "A v (A ^ B) | C ⊃ D | D ⊃ E | ~A v F / B v F",
        answers: [
            { text: "5, Simp | 6, MP | 7, DS | 8, Conj", correct: false },
            { text: "5, DeM | 6, MP | 7, HS | 8, Add", correct: false },
            { text: "5, MP | 6, DN", correct: false },
            { text: "5, Abs | 6, DS | 7, Add", correct: true },
        ]
    },
    {
        question: "~(P v Q) | ~~P v R | R ⊃ S | S ⊃ T / ~Q ^ (P v T)",
        answers: [
            { text: "5, MI | 6, Simp | 7, Simp | 8, DN | 9, MT | 10, HS | 11, MP | 12, Conj", correct: false },
            { text: "5, DM | 6, Simp | 7, Simp | 8, DN | 9, DS | 10, MP | 11, MP | 12, Add | 13, Conj", correct: true },
            { text: "5, DM | 6, Add | 7, Add | 8, DN | 9, DS | 10, MP | 11, HS | 12, Conj", correct: false },
            { text: "5, MI | 6, Simp | 7, Simp | 8, MT | 9, DS | 10, HS | 11, MP | 12, Add | 13, Conj", correct: false },
        ]
    }
];


// HTML ELEMENTS

const questionElement = document.getElementById("questionText");
const answerButtons = document.getElementById("options");
const nextButton = document.getElementById("nextBtn");


// QUIZ VARIABLES

let currentQuestionIndex = 0;
let score = 0;
let studentName = "";
let userAnswers = [];


// START QUIZ

function startQuiz() {

    studentName = document.getElementById("userName").value.trim();

    if (studentName === "") {
        alert("Please enter your name first!");
        return;
    }

    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];

    document.getElementById("startScreen").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    document.getElementById("result").style.display = "none";

    nextButton.textContent = "Next Question";

    showQuestion();
}


// DISPLAY QUESTION

function showQuestion() {

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    let questionNo = currentQuestionIndex + 1;

    document.getElementById("questionNumber").textContent =
        "Question " + questionNo + " of " + questions.length;

    questionElement.textContent =
        currentQuestion.question;

    document.getElementById("progress").style.width =
        ((currentQuestionIndex / questions.length) * 100) + "%";


    // DISPLAY ANSWER CHOICES

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer.text;

        button.classList.add("option");

        answerButtons.appendChild(button);

        if (answer.correct) {
            button.dataset.correct = "true";
        }

        button.addEventListener("click", selectAnswer);

    });

}


// RESET QUESTION STATE

function resetState() {

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestionIndex === questions.length - 1
            ? "See Final Results"
            : "Next Question";

    document.getElementById("feedback").className = "feedback";
    document.getElementById("feedback").textContent = "";

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }

}


// SELECT ANSWER

function selectAnswer(e) {

    const selectedBtn = e.target;

    const isCorrect = selectedBtn.dataset.correct === "true";

    const currentQuestion = questions[currentQuestionIndex];

    const correctAnswer = currentQuestion.answers.find(
        answer => answer.correct
    );


    // CHECK ANSWER

    if (isCorrect) {

        selectedBtn.classList.add("correct");

        score++;

        document.getElementById("feedback").className =
            "feedback good";

        document.getElementById("feedback").textContent =
            "Correct! Well done.";

    } else {

        selectedBtn.classList.add("incorrect");

        document.getElementById("feedback").className =
            "feedback bad";

        document.getElementById("feedback").textContent =
            "Incorrect! The correct answer is " + correctAnswer.text;

    }


    // SHOW THE CORRECT ANSWER

    Array.from(answerButtons.children).forEach(button => {

        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;

    });


    // SAVE USER ANSWER

    userAnswers.push({
        question: currentQuestion.question,
        selected: selectedBtn.textContent,
        correct: correctAnswer.text,
        isCorrect: isCorrect
    });


    nextButton.disabled = false;

}


// NEXT QUESTION

function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        showResults();

    }

}


// SHOW FINAL RESULTS

function showResults() {

    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";

    document.getElementById("progress").style.width = "100%";


    // CALCULATE SCORE

    let percentage = Math.round(
        (score / questions.length) * 100
    );

    document.getElementById("finalScore").textContent =
        score + " / " + questions.length;


    // PERFORMANCE MESSAGE

    let message = "";

    if (percentage >= 90) {

        message = "Excellent! You have a strong understanding of the rules.";

    } else if (percentage >= 75) {

        message = "Good job! Keep practicing the rules.";

    } else if (percentage >= 50) {

        message = "Not bad! Review the rules you missed.";

    } else {

        message = "Keep studying! Practice will help you improve.";

    }

    document.getElementById("message").textContent =
        percentage + "% - " + message;


    // DISPLAY STUDENT INFORMATION

    document.getElementById("displayName").textContent =
        studentName;

    document.getElementById("displayScore").textContent =
        score + " / " + questions.length;


    // SAVE RESULTS

    let studentResult = {
        name: studentName,
        score: score,
        total: questions.length,
        date: new Date().toLocaleString()
    };

    let savedResults =
        JSON.parse(localStorage.getItem("quizResults")) || [];

    savedResults.push(studentResult);

    localStorage.setItem(
        "quizResults",
        JSON.stringify(savedResults)
    );


    // ANSWER COMPARISON

    let reviewDiv = document.getElementById("review");

    reviewDiv.innerHTML = "";

    userAnswers.forEach((item, index) => {

        let div = document.createElement("div");

        div.className = "review-item " +
            (item.isCorrect ? "right" : "wrong");


        let question = document.createElement("p");
        question.textContent =
            "Question " + (index + 1) + ": " + item.question;


        let yourAnswer = document.createElement("p");
        yourAnswer.textContent =
            "Your Answer: " + item.selected;


        let correctAnswer = document.createElement("p");
        correctAnswer.textContent =
            "Correct Answer: " + item.correct;


        let result = document.createElement("p");
        result.textContent = item.isCorrect
            ? "Result: Correct ✓"
            : "Result: Incorrect ✗";


        div.appendChild(question);
        div.appendChild(yourAnswer);
        div.appendChild(correctAnswer);
        div.appendChild(result);

        reviewDiv.appendChild(div);

    });

}


// RESTART QUIZ

function restartQuiz() {

    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];

    document.getElementById("result").style.display = "none";
    document.getElementById("quiz").style.display = "block";

    nextButton.textContent = "Next Question";

    showQuestion();

}


// INITIAL DISPLAY

document.getElementById("quiz").style.display = "none";
document.getElementById("result").style.display = "none";
document.getElementById("startScreen").style.display = "block";
