
const questions = [

    {
        question: "Which language is used to create the structure of a webpage?",
        options: [
            "HTML",
            "CSS",
            "Java",
            "Python"
        ],
        answer: "HTML"
    },

    {
        question: "Which language is used for styling webpages?",
        options: [
            "HTML",
            "CSS",
            "Java",
            "C"
        ],
        answer: "CSS"
    },

    {
        question: "Which language is mainly used to add interactivity to webpages?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: "JavaScript"
    },

    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
            "var",
            "int",
            "String",
            "define"
        ],
        answer: "var"
    },

    {
        question: "Which data structure follows FIFO?",
        options: [
            "Stack",
            "Queue",
            "Tree",
            "Graph"
        ],
        answer: "Queue"
    },

    {
        question: "Which data structure follows LIFO?",
        options: [
            "Queue",
            "Stack",
            "Array",
            "Tree"
        ],
        answer: "Stack"
    },

    {
        question: "Which method adds an element to the end of a JavaScript array?",
        options: [
            "push()",
            "pop()",
            "shift()",
            "remove()"
        ],
        answer: "push()"
    },

    {
        question: "Which symbol is used for a single-line comment in JavaScript?",
        options: [
            "//",
            "/* */",
            "#",
            "<!-- -->"
        ],
        answer: "//"
    },

    {
        question: "Which language is Java primarily based on?",
        options: [
            "Object-Oriented Programming",
            "Markup Language",
            "Query Language",
            "Assembly Language"
        ],
        answer: "Object-Oriented Programming"
    },

    {
        question: "Which company developed Java?",
        options: [
            "Microsoft",
            "Sun Microsystems",
            "Google",
            "Apple"
        ],
        answer: "Sun Microsystems"
    }

];


let currentQuestion = 0;

let score = 0;

let selected = false;


const questionNumber =
    document.getElementById("question-number");

const question =
    document.getElementById("question");

const options =
    document.querySelectorAll(".option");

const nextButton =
    document.getElementById("next-btn");

const quiz =
    document.getElementById("quiz");

const result =
    document.getElementById("result");

const scoreText =
    document.getElementById("score");


// Load Question
function loadQuestion() {

    selected = false;

    let current = questions[currentQuestion];

    questionNumber.innerText =
        "Question " +
        (currentQuestion + 1) +
        " of " +
        questions.length;

    question.innerText =
        current.question;


    options.forEach(function(option, index) {

        option.innerText =
            current.options[index];

        option.classList.remove("correct");

        option.classList.remove("wrong");

        option.disabled = false;

    });

}


// Check Answer
function checkAnswer(selectedOption) {

    if (selected) {
        return;
    }

    selected = true;

    let correctAnswer =
        questions[currentQuestion].answer;


    options.forEach(function(option) {

        option.disabled = true;


        if (option.innerText === correctAnswer) {

            option.classList.add("correct");

        }

    });


    if (selectedOption.innerText === correctAnswer) {

        score++;

    } else {

        selectedOption.classList.add("wrong");

    }

}


// Option Click
options.forEach(function(option) {

    option.addEventListener("click", function() {

        checkAnswer(option);

    });

});


// Next Question
nextButton.addEventListener("click", function() {

    if (!selected) {

        alert("Please select an answer.");

        return;

    }


    currentQuestion++;


    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }

});


// Show Result
function showResult() {

    quiz.style.display = "none";

    result.style.display = "block";


    scoreText.innerText =
        "Your Score: " +
        score +
        " / " +
        questions.length;

}


// Restart Quiz
function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    quiz.style.display = "block";

    result.style.display = "none";

    loadQuestion();

}


// Start quiz
loadQuestion();

