// =====================================
// 1. QUIZ QUESTIONS
// =====================================

let questions = [
    {
        subject: "programming",
        difficulty: "beginner",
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
        subject: "programming",
        difficulty: "beginner",
        question: "Which function is used to display output in C?",
        options: [
            "scanf()",
            "printf()",
            "main()",
            "display()"
        ],
        answer: "printf()"
    },
    {
        subject: "programming",
        difficulty: "beginner",
        question: "Which symbol ends most statements in C?",
        options: [
            ":",
            ".",
            ";",
            ","
        ],
        answer: ";"
    },
    {
        subject: "programming",
        difficulty: "beginner",
        question: "Which data type stores whole numbers in C?",
        options: [
            "float",
            "int",
            "char",
            "double"
        ],
        answer: "int"
    },
    {
        subject: "programming",
        difficulty: "beginner",
        question: "Which function is the starting point of a C program?",
        options: [
            "start()",
            "printf()",
            "main()",
            "begin()"
        ],
        answer: "main()"
    },
    {
        subject: "programming",
        difficulty: "beginner",
        question: "Which symbol is used for a single-line comment in C?",
        options: [
            "//",
            "##",
            "<!--",
            "**"
        ],
        answer: "//"
    },
    {
        subject: "programming",
        difficulty: "beginner",
        question: "Which operator is used for addition in C?",
        options: [
            "-",
            "*",
            "+",
            "/"
        ],
        answer: "+"
    },
    {
        subject: "programming",
        difficulty: "beginner",
        question: "Which keyword is used to make a decision in C?",
        options: [
            "repeat",
            "if",
            "print",
            "return"
        ],
        answer: "if"
    },
    {
        subject: "programming",
        difficulty: "beginner",
        question: "Which loop executes a block of code while a condition is true?",
        options: [
            "if loop",
            "switch loop",
            "while loop",
            "case loop"
        ],
        answer: "while loop"
    },
    {
        subject: "programming",
        difficulty: "beginner",
        question: "Which operator checks whether two values are equal in C?",
        options: [
            "=",
            "==",
            "!=",
            ">="
        ],
        answer: "=="
    },
    {
        subject: "web",
        difficulty: "beginner",
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Transfer Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Making Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        subject: "web",
        difficulty: "beginner",
        question: "Which language is used to style web pages?",
        options: [
            "HTML",
            "CSS",
            "C",
            "SQL"
        ],
        answer: "CSS"
    },
    {
        subject: "web",
        difficulty: "beginner",
        question: "Which language makes web pages interactive?",
        options: [
            "CSS",
            "HTML",
            "JavaScript",
            "XML"
        ],
        answer: "JavaScript"
    },
    {
        subject: "web",
        difficulty: "beginner",
        question: "Which HTML tag is used for the largest heading?",
        options: [
            "<h6>",
            "<head>",
            "<h1>",
            "<p>"
        ],
        answer: "<h1>"
    },
    {
        subject: "web",
        difficulty: "beginner",
        question: "Which HTML tag creates a hyperlink?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: "<a>"
    },
    {
        subject: "web",
        difficulty: "beginner",
        question: "Which HTML tag is used to display an image?",
        options: [
            "<image>",
            "<picture>",
            "<img>",
            "<src>"
        ],
        answer: "<img>"
    },
    {
        subject: "web",
        difficulty: "beginner",
        question: "Which CSS property changes text colour?",
        options: [
            "font-style",
            "background",
            "color",
            "text-size"
        ],
        answer: "color"
    },
    {
        subject: "web",
        difficulty: "beginner",
        question: "Which symbol is used to select an ID in CSS?",
        options: [
            ".",
            "#",
            "*",
            "@"
        ],
        answer: "#"
    },
    {
        subject: "web",
        difficulty: "beginner",
        question: "Which HTML tag creates a paragraph?",
        options: [
            "<para>",
            "<text>",
            "<p>",
            "<h1>"
        ],
        answer: "<p>"
    },
    {
        subject: "web",
        difficulty: "beginner",
        question: "Which HTML attribute specifies an image location?",
        options: [
            "href",
            "src",
            "alt",
            "class"
        ],
        answer: "src"
    },
    {
        subject: "networking",
        difficulty: "beginner",
        question: "What is a computer network?",
        options: [
            "A group of connected computers",
            "A programming language",
            "A computer game",
            "A storage device"
        ],
        answer: "A group of connected computers"
    },
    {
        subject: "networking",
        difficulty: "beginner",
        question: "What does LAN stand for?",
        options: [
            "Large Area Network",
            "Local Area Network",
            "Long Access Network",
            "Local Access Node"
        ],
        answer: "Local Area Network"
    },
    {
        subject: "networking",
        difficulty: "beginner",
        question: "What does WAN stand for?",
        options: [
            "Wide Area Network",
            "Wireless Access Network",
            "Web Area Node",
            "World Access Network"
        ],
        answer: "Wide Area Network"
    },
    {
        subject: "networking",
        difficulty: "beginner",
        question: "Which device connects different networks?",
        options: [
            "Keyboard",
            "Monitor",
            "Router",
            "Printer"
        ],
        answer: "Router"
    },
    {
        subject: "networking",
        difficulty: "beginner",
        question: "What does Wi-Fi allow devices to do?",
        options: [
            "Print without ink",
            "Connect to a network wirelessly",
            "Increase screen brightness",
            "Store files permanently"
        ],
        answer: "Connect to a network wirelessly"
    },
    {
        subject: "networking",
        difficulty: "beginner",
        question: "What does IP stand for?",
        options: [
            "Internet Protocol",
            "Internal Program",
            "Information Process",
            "Internet Provider"
        ],
        answer: "Internet Protocol"
    },
    {
        subject: "networking",
        difficulty: "beginner",
        question: "Which cable is commonly used in wired Ethernet networks?",
        options: [
            "HDMI cable",
            "USB cable",
            "Ethernet cable",
            "Power cable"
        ],
        answer: "Ethernet cable"
    },
    {
        subject: "networking",
        difficulty: "beginner",
        question: "What is the main purpose of a switch in a LAN?",
        options: [
            "Connect devices within a local network",
            "Display images",
            "Store programs",
            "Protect a computer from viruses"
        ],
        answer: "Connect devices within a local network"
    },
    {
        subject: "networking",
        difficulty: "beginner",
        question: "Which network covers a small personal area?",
        options: [
            "WAN",
            "MAN",
            "PAN",
            "GAN"
        ],
        answer: "PAN"
    },
    {
        subject: "networking",
        difficulty: "beginner",
        question: "What is the Internet?",
        options: [
            "A single computer",
            "A global network of connected networks",
            "A computer operating system",
            "A programming language"
        ],
        answer: "A global network of connected networks"
    },

    {
        subject: "architecture",
        difficulty: "beginner",
        question: "What is computer architecture?",
        options: [
            "The design and organization of a computer system",
            "A programming language",
            "A type of computer virus",
            "An internet connection"
        ],
        answer: "The design and organization of a computer system"
    },
    {
        subject: "architecture",
        difficulty: "beginner",
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Power Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: "Central Processing Unit"
    },
    {
        subject: "architecture",
        difficulty: "beginner",
        question: "What is the main function of the CPU?",
        options: [
            "Print documents",
            "Process instructions and data",
            "Display pictures",
            "Connect to Wi-Fi"
        ],
        answer: "Process instructions and data"
    },
    {
        subject: "architecture",
        difficulty: "beginner",
        question: "Which component temporarily stores data currently being used?",
        options: [
            "ROM",
            "RAM",
            "Hard disk",
            "Flash drive"
        ],
        answer: "RAM"
    },
    {
        subject: "architecture",
        difficulty: "beginner",
        question: "What does ROM stand for?",
        options: [
            "Read Only Memory",
            "Random Output Memory",
            "Read Open Machine",
            "Run Only Memory"
        ],
        answer: "Read Only Memory"
    },
    {
        subject: "architecture",
        difficulty: "beginner",
        question: "Which component performs arithmetic and logical operations?",
        options: [
            "Control Unit",
            "ALU",
            "RAM",
            "Monitor"
        ],
        answer: "ALU"
    },
    {
        subject: "architecture",
        difficulty: "beginner",
        question: "What is the function of the Control Unit?",
        options: [
            "Control and coordinate computer operations",
            "Store pictures",
            "Print documents",
            "Connect external networks"
        ],
        answer: "Control and coordinate computer operations"
    },
    {
        subject: "architecture",
        difficulty: "beginner",
        question: "Which of these is an output device?",
        options: [
            "Keyboard",
            "Mouse",
            "Monitor",
            "Scanner"
        ],
        answer: "Monitor"
    },
    {
        subject: "architecture",
        difficulty: "beginner",
        question: "Which memory is volatile?",
        options: [
            "ROM",
            "RAM",
            "SSD",
            "DVD"
        ],
        answer: "RAM"
    },
    {
        subject: "architecture",
        difficulty: "beginner",
        question: "What does a motherboard do?",
        options: [
            "Connects and allows communication between computer components",
            "Displays videos",
            "Stores only temporary files",
            "Provides internet access"
        ],
        answer: "Connects and allows communication between computer components"
    },

    {
        subject: "cybersecurity",
        difficulty: "beginner",
        question: "What is cybersecurity?",
        options: [
            "Protecting computers, networks and data from digital attacks",
            "Creating computer games",
            "Designing websites",
            "Repairing computer hardware"
        ],
        answer: "Protecting computers, networks and data from digital attacks"
    },
    {
        subject: "cybersecurity",
        difficulty: "beginner",
        question: "What is a computer virus?",
        options: [
            "A useful computer program",
            "A type of malicious software",
            "A computer component",
            "An internet browser"
        ],
        answer: "A type of malicious software"
    },
    {
        subject: "cybersecurity",
        difficulty: "beginner",
        question: "What makes a password strong?",
        options: [
            "Using your first name",
            "Using 123456",
            "Combining letters, numbers and symbols",
            "Using your birth year only"
        ],
        answer: "Combining letters, numbers and symbols"
    },
    {
        subject: "cybersecurity",
        difficulty: "beginner",
        question: "What is phishing?",
        options: [
            "A method of stealing sensitive information through fake messages or websites",
            "A way of increasing internet speed",
            "A computer programming language",
            "A method of backing up files"
        ],
        answer: "A method of stealing sensitive information through fake messages or websites"
    },
    {
        subject: "cybersecurity",
        difficulty: "beginner",
        question: "What is a firewall used for?",
        options: [
            "Editing photographs",
            "Monitoring and controlling network traffic",
            "Increasing screen resolution",
            "Creating documents"
        ],
        answer: "Monitoring and controlling network traffic"
    },
    {
        subject: "cybersecurity",
        difficulty: "beginner",
        question: "Why should you update your software?",
        options: [
            "To remove the keyboard",
            "To improve security and fix vulnerabilities",
            "To delete all files",
            "To reduce computer memory"
        ],
        answer: "To improve security and fix vulnerabilities"
    },
    {
        subject: "cybersecurity",
        difficulty: "beginner",
        question: "What is malware?",
        options: [
            "Software designed to harm or exploit computer systems",
            "A computer monitor",
            "A safe backup system",
            "A web development tool"
        ],
        answer: "Software designed to harm or exploit computer systems"
    },
    {
        subject: "cybersecurity",
        difficulty: "beginner",
        question: "What is two-factor authentication?",
        options: [
            "Using two computers",
            "Using two forms of verification to access an account",
            "Having two email addresses",
            "Changing your password twice"
        ],
        answer: "Using two forms of verification to access an account"
    },
    {
        subject: "cybersecurity",
        difficulty: "beginner",
        question: "What should you do with a suspicious email attachment?",
        options: [
            "Open it immediately",
            "Forward it to everyone",
            "Avoid opening it and report or delete the email",
            "Download it to your computer"
        ],
        answer: "Avoid opening it and report or delete the email"
    },
    {
        subject: "cybersecurity",
        difficulty: "beginner",
        question: "Why is data encryption important?",
        options: [
            "It makes files larger",
            "It helps protect information from unauthorized access",
            "It deletes computer viruses",
            "It increases internet speed"
        ],
        answer: "It helps protect information from unauthorized access"
    },
];


// =====================================
// 2. QUIZ VARIABLES
// =====================================

let selectedQuestions = [];
let selectedAnswers = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;


// =====================================
// 3. HTML ELEMENTS
// =====================================

let subject = document.getElementById("subject");
let difficulty = document.getElementById("difficulty");

let startQuizButton = document.getElementById("startQuiz");
let quizArea = document.getElementById("quizArea");

let quizSubject = document.getElementById("quizSubject");
let questionCount = document.getElementById("questionCount");
let questionText = document.getElementById("questionText");

let answerOptions = document.getElementById("answerOptions");
let nextQuestionButton = document.getElementById("nextQuestion");
let quizResult = document.getElementById("quizResult");

let progressBar = document.getElementById("progressBar");


// =====================================
// 4. START QUIZ
// =====================================

function startQuiz() {

    let chosenSubject = subject.value;
    let chosenDifficulty = difficulty.value;

    if (chosenSubject === "" || chosenDifficulty === "") {
        alert("Please select a subject and difficulty.");
        return;
    }

    selectedQuestions = questions.filter(function(question) {
        return question.subject === chosenSubject &&
               question.difficulty === chosenDifficulty;
    });

    if (selectedQuestions.length === 0) {
        alert("No questions available for this selection yet.");
        return;
    }

    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    selectedAnswers = [];

    quizArea.style.display = "block";

    quizSubject.textContent = chosenSubject;

    quizResult.textContent = "";

    nextQuestionButton.style.display = "none";

    displayQuestion();
}


// =====================================
// 5. DISPLAY QUESTION
// =====================================

function displayQuestion() {

    selectedAnswer = null;

    let currentQuestion = selectedQuestions[currentQuestionIndex];

    questionText.textContent = currentQuestion.question;

    questionCount.textContent =
        "Question " + (currentQuestionIndex + 1) +
        " of " + selectedQuestions.length;

    answerOptions.innerHTML = "";

    nextQuestionButton.style.display = "none";

    progressBar.style.width =
        ((currentQuestionIndex + 1) / selectedQuestions.length) * 100 + "%";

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


// =====================================
// 6. CHECK ANSWER
// =====================================

function checkAnswer() {

    if (selectedAnswer === null) {
        alert("Please select an answer first.");
        return;
    }

    let currentQuestion = selectedQuestions[currentQuestionIndex];

    if (selectedAnswer === currentQuestion.answer) {

        score++;

        quizResult.textContent = "Correct answer!";

    } else {

        quizResult.textContent =
            "Incorrect. The correct answer is " + currentQuestion.answer;

    }

    selectedAnswers.push(selectedAnswer);

    let allButtons = answerOptions.querySelectorAll("button");

    allButtons.forEach(function(button) {

        button.disabled = true;

        if (button.textContent === currentQuestion.answer) {
            button.classList.add("correct-answer");
        }

        if (button.textContent === selectedAnswer &&
            selectedAnswer !== currentQuestion.answer) {

            button.classList.add("wrong-answer");

        }

    });

    nextQuestionButton.style.display = "block";

    document.getElementById("submitAnswer").style.display = "none";
}


// =====================================
// 7. NEXT QUESTION
// =====================================

function goToNextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < selectedQuestions.length) {

        document.getElementById("submitAnswer").style.display = "block";

        displayQuestion();

        quizResult.textContent = "";

    } else {

        showResults();

    }
}


// =====================================
// 8. SHOW RESULTS
// =====================================

function showResults() {

    questionText.textContent = "Quiz Completed!";

    questionCount.textContent = "Final Results";

    answerOptions.innerHTML = "";

    progressBar.style.width = "100%";

    nextQuestionButton.style.display = "none";

    document.getElementById("submitAnswer").style.display = "none";

    let percentage = (score / selectedQuestions.length) * 100;

    quizResult.textContent =
        "You scored " + score + " out of " +
        selectedQuestions.length +
        " (" + percentage + "%).";

}


// =====================================
// 9. BUTTON EVENTS
// =====================================

startQuizButton.addEventListener("click", startQuiz);

nextQuestionButton.addEventListener("click", goToNextQuestion);