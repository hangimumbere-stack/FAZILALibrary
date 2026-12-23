let cQuestions = [
    {
        question: "What is C programming?",
        options: [
            "A programming language",
            "An operating system",
            "A web browser",
            "A database"
        ],
        answer: "A programming language"
    },
    {
        question: "Which function is used to display output in C?",
        options: [
            "scanf()",
            "printf()",
            "main()",
            "return()"
        ],
        answer: "printf()"
    }
];
let cMediumQuestions = [
    {
        question: "What will this C program display? int x = 5; printf(\"%d\", x + 3);",
        options: [
            "5",
            "8",
            "3",
            "53"
        ],
        answer: "8"
    },
    {
        question: "Which loop is commonly used when the number of repetitions is known?",
        options: [
            "while loop",
            "do-while loop",
            "for loop",
            "if statement"
        ],
        answer: "for loop"
    },
    {
        question: "What is the index of the first element in a C array?",
        options: [
            "1",
            "0",
            "-1",
            "2"
        ],
        answer: "0"
    },
    {
        question: "Which operator checks whether two values are equal in C?",
        options: [
            "=",
            "!=",
            "==",
            ">="
        ],
        answer: "=="
    },
    {
        question: "What does the break statement do inside a loop?",
        options: [
            "Restarts the loop",
            "Terminates the loop",
            "Skips one statement",
            "Declares a variable"
        ],
        answer: "Terminates the loop"
    }
];

let selectedAnswer = null;
let currentQuestionIndex = 0;
let score = 0;
let cMediumUnlocked = false;


// START C PRACTICE
function startCPractice() {

    currentQuestionIndex = 0;
    score = 0;

    let cPractice = document.getElementById("cPractice");

    cPractice.style.display = "block";

    displayCQuestion();

    cPractice.scrollIntoView({
        behavior: "smooth"
    });
}


// DISPLAY QUESTION
function displayCQuestion() {

    let currentQuestion = cQuestions[currentQuestionIndex];

    let questionText = document.getElementById("questionText");
    let questionNumber = document.getElementById("questionNumber");
    let answerOptions = document.getElementById("answerOptions");
    let feedback = document.getElementById("feedback");

    selectedAnswer = null;

    questionText.textContent = currentQuestion.question;

    questionNumber.textContent =
        "Question " + (currentQuestionIndex + 1) +
        " of " + cQuestions.length;

    answerOptions.innerHTML = "";
    feedback.textContent = "";

    document.getElementById("submitAnswer").style.display = "inline-block";
    document.getElementById("nextQuestion").style.display = "none";

    currentQuestion.options.forEach(function(option) {

        let button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function() {

            selectedAnswer = option;

            let allButtons = answerOptions.querySelectorAll("button");

            allButtons.forEach(function(btn) {
                btn.classList.remove("selected-answer");
            });

            button.classList.add("selected-answer");

        });

        answerOptions.appendChild(button);

    });
}


// CHECK ANSWER
function checkCAnswer() {

    let feedback = document.getElementById("feedback");

    if (selectedAnswer === null) {
        feedback.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer === cQuestions[currentQuestionIndex].answer) {

        feedback.textContent = "Correct! Well done.";
        score++;

    } else {

        feedback.textContent = "Incorrect. The correct answer is " +
            cQuestions[currentQuestionIndex].answer;
    }

    document.getElementById("submitAnswer").style.display = "none";

    document.getElementById("nextQuestion").style.display = "inline-block";
}


// MOVE TO NEXT QUESTION
function goToNextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < cQuestions.length) {

        displayCQuestion();

    } else {

        showCResults();

    }
}


// DISPLAY FINAL RESULTS
function showCResults() {

    let questionText = document.getElementById("questionText");
    let answerOptions = document.getElementById("answerOptions");
    let questionNumber = document.getElementById("questionNumber");
    let feedback = document.getElementById("feedback");

    let percentage = Math.round((score / cQuestions.length) * 100);

    questionText.textContent = "Beginner Practice Completed!";

    questionNumber.textContent = "Final Results";

    answerOptions.innerHTML = "";

    feedback.textContent =
        "Your score: " + score + " / " +
        cQuestions.length + " — " + percentage + "%";

    document.getElementById("submitAnswer").style.display = "none";
    document.getElementById("nextQuestion").style.display = "none";

    let oldButton = document.getElementById("startMediumButton");

    if (oldButton) {
        oldButton.remove();
    }

    if (percentage >= 70) {

        cMediumUnlocked = true;

        let mediumButton = document.createElement("button");

        mediumButton.id = "startMediumButton";
        mediumButton.textContent = "Unlock Medium Level";

        mediumButton.addEventListener("click", startCMediumPractice);

        document.querySelector("#cPractice .question-footer")
            .appendChild(mediumButton);

        feedback.textContent += " Congratulations! Medium Level unlocked.";

    } else {

        feedback.textContent += " You need at least 70% to unlock Medium Level.";

    }

}

// CONNECT BUTTONS
document.getElementById("submitAnswer").addEventListener("click", checkCAnswer);

document.getElementById("nextQuestion").addEventListener("click", goToNextQuestion);





// JAVASCRIPT QUESTION BANK

let jsQuestions = [
    {
        question: "What is JavaScript?",
        options: [
            "A programming language",
            "An operating system",
            "A database",
            "A web browser"
        ],
        answer: "A programming language"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
            "print",
            "let",
            "display",
            "input"
        ],
        answer: "let"
    },
    {
        question: "Which symbol is used for a single-line comment in JavaScript?",
        options: [
            "<!-- -->",
            "##",
            "//",
            "**"
        ],
        answer: "//"
    }
];

let selectedJSAnswer = null;
let currentJSQuestionIndex = 0;
let jsScore = 0;


// START JAVASCRIPT PRACTICE

function startJSPractice() {

    currentJSQuestionIndex = 0;
    jsScore = 0;

    let jsPractice = document.getElementById("jsPractice");

    jsPractice.style.display = "block";

    displayJSQuestion();

    jsPractice.scrollIntoView({
        behavior: "smooth"
    });
}


// DISPLAY JAVASCRIPT QUESTION

function displayJSQuestion() {

    let currentQuestion = jsQuestions[currentJSQuestionIndex];

    let questionText = document.getElementById("jsQuestionText");
    let questionNumber = document.getElementById("jsQuestionNumber");
    let answerOptions = document.getElementById("jsAnswerOptions");
    let feedback = document.getElementById("jsFeedback");

    selectedJSAnswer = null;

    questionText.textContent = currentQuestion.question;

    questionNumber.textContent =
        "Question " + (currentJSQuestionIndex + 1) +
        " of " + jsQuestions.length;

    answerOptions.innerHTML = "";
    feedback.textContent = "";

    document.getElementById("jsSubmitAnswer").style.display = "inline-block";
    document.getElementById("jsNextQuestion").style.display = "none";

    currentQuestion.options.forEach(function(option) {

        let button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function() {

            selectedJSAnswer = option;

            let allButtons = answerOptions.querySelectorAll("button");

            allButtons.forEach(function(btn) {
                btn.classList.remove("selected-answer");
            });

            button.classList.add("selected-answer");

        });

        answerOptions.appendChild(button);

    });
}


// CHECK JAVASCRIPT ANSWER

function checkJSAnswer() {

    let feedback = document.getElementById("jsFeedback");

    if (selectedJSAnswer === null) {
        feedback.textContent = "Please select an answer first.";
        return;
    }

    if (selectedJSAnswer === jsQuestions[currentJSQuestionIndex].answer) {

        feedback.textContent = "Correct! Well done.";
        jsScore++;

    } else {

        feedback.textContent =
            "Incorrect. The correct answer is " +
            jsQuestions[currentJSQuestionIndex].answer;

    }

    document.getElementById("jsSubmitAnswer").style.display = "none";
    document.getElementById("jsNextQuestion").style.display = "inline-block";
}


// MOVE TO NEXT JAVASCRIPT QUESTION

function goToNextJSQuestion() {

    currentJSQuestionIndex++;

    if (currentJSQuestionIndex < jsQuestions.length) {

        displayJSQuestion();

    } else {

        showJSResults();

    }
}


// DISPLAY JAVASCRIPT RESULTS

function showJSResults() {

    let questionText = document.getElementById("jsQuestionText");
    let answerOptions = document.getElementById("jsAnswerOptions");
    let questionNumber = document.getElementById("jsQuestionNumber");
    let feedback = document.getElementById("jsFeedback");

    let percentage = Math.round(
        (jsScore / jsQuestions.length) * 100
    );

    questionText.textContent = "Practice Completed!";

    questionNumber.textContent = "Final Results";

    answerOptions.innerHTML = "";

    feedback.textContent =
        "Your score: " + jsScore + " / " +
        jsQuestions.length + " — " + percentage + "%";

    document.getElementById("jsSubmitAnswer").style.display = "none";
    document.getElementById("jsNextQuestion").style.display = "none";
}


// CONNECT JAVASCRIPT BUTTONS

document.getElementById("jsSubmitAnswer")
    .addEventListener("click", checkJSAnswer);

document.getElementById("jsNextQuestion")
    .addEventListener("click", goToNextJSQuestion);


// C PROGRAMMING MEDIUM LEVEL

let selectedMediumAnswer = null;
let currentMediumQuestionIndex = 0;
let mediumScore = 0;


// START MEDIUM PRACTICE

function startCMediumPractice() {

    if (!cMediumUnlocked) {
        alert("Complete Beginner Level with at least 70% first.");
        return;
    }

    currentMediumQuestionIndex = 0;
    mediumScore = 0;

    document.getElementById("cPractice").style.display = "none";

    let mediumPractice = document.getElementById("cMediumPractice");

    mediumPractice.style.display = "block";

    displayCMediumQuestion();

    mediumPractice.scrollIntoView({
        behavior: "smooth"
    });
}


// DISPLAY MEDIUM QUESTIONS

function displayCMediumQuestion() {

    let currentQuestion = cMediumQuestions[currentMediumQuestionIndex];

    let questionText = document.getElementById("cMediumQuestionText");
    let questionNumber = document.getElementById("cMediumQuestionNumber");
    let answerOptions = document.getElementById("cMediumAnswerOptions");
    let feedback = document.getElementById("cMediumFeedback");

    selectedMediumAnswer = null;

    questionText.textContent = currentQuestion.question;

    questionNumber.textContent =
        "Question " + (currentMediumQuestionIndex + 1) +
        " of " + cMediumQuestions.length;

    answerOptions.innerHTML = "";
    feedback.textContent = "";

    document.getElementById("cMediumSubmitAnswer").style.display = "inline-block";
    document.getElementById("cMediumNextQuestion").style.display = "none";

    currentQuestion.options.forEach(function(option) {

        let button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function() {

            selectedMediumAnswer = option;

            let allButtons = answerOptions.querySelectorAll("button");

            allButtons.forEach(function(btn) {
                btn.classList.remove("selected-answer");
            });

            button.classList.add("selected-answer");

        });

        answerOptions.appendChild(button);

    });
}


// CHECK MEDIUM ANSWER

function checkCMediumAnswer() {

    let feedback = document.getElementById("cMediumFeedback");

    if (selectedMediumAnswer === null) {
        feedback.textContent = "Please select an answer first.";
        return;
    }

    if (selectedMediumAnswer === cMediumQuestions[currentMediumQuestionIndex].answer) {

        feedback.textContent = "Correct! Well done.";
        mediumScore++;

    } else {

        feedback.textContent =
            "Incorrect. The correct answer is " +
            cMediumQuestions[currentMediumQuestionIndex].answer;

    }

    document.getElementById("cMediumSubmitAnswer").style.display = "none";
    document.getElementById("cMediumNextQuestion").style.display = "inline-block";
}


// NEXT MEDIUM QUESTION

function goToNextCMediumQuestion() {

    currentMediumQuestionIndex++;

    if (currentMediumQuestionIndex < cMediumQuestions.length) {

        displayCMediumQuestion();

    } else {

        showCMediumResults();

    }
}


// MEDIUM FINAL RESULTS

function showCMediumResults() {

    let questionText = document.getElementById("cMediumQuestionText");
    let questionNumber = document.getElementById("cMediumQuestionNumber");
    let answerOptions = document.getElementById("cMediumAnswerOptions");
    let feedback = document.getElementById("cMediumFeedback");

    let percentage = Math.round(
        (mediumScore / cMediumQuestions.length) * 100
    );

    questionText.textContent = "Medium Level Completed!";

    questionNumber.textContent = "Final Results";

    answerOptions.innerHTML = "";

    feedback.textContent =
        "Your score: " + mediumScore + " / " +
        cMediumQuestions.length + " — " + percentage + "%";

    document.getElementById("cMediumSubmitAnswer").style.display = "none";
    document.getElementById("cMediumNextQuestion").style.display = "none";

}


// CONNECT MEDIUM BUTTONS

document.getElementById("cMediumSubmitAnswer")
    .addEventListener("click", checkCMediumAnswer);

document.getElementById("cMediumNextQuestion")
    .addEventListener("click", goToNextCMediumQuestion);