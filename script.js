// Quiz questions dataset
const quizData = [
    {
        question: "Which programming language is known as the 'backbone of web interactivity'?",
        options: ["Python", "HTML", "JavaScript", "C++"],
        correct: 2
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 1
    },
    {
        question: "Which HTML element is used to link an external JavaScript file?",
        options: ["<script>", "<js>", "<javascript>", "<link>"],
        correct: 0
    },
    {
        question: "Which of the following is NOT a valid CSS display property value?",
        options: ["flex", "grid", "inline-block", "center"],
        correct: 3
    },
    {
        question: "What is the correct way to write a comment in JavaScript?",
        options: ["<!-- Comment -->", "// Comment", "' Comment", "# Comment"],
        correct: 1
    }
];

// Application state variables
let currentQuestionIndex = 0;
let score = 0;

// DOM Element Selectors
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionNumberElement = document.getElementById('question-number');
const scoreTrackerElement = document.getElementById('score-tracker');
const questionTextElement = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const finalScoreElement = document.getElementById('final-score');
const totalQuestionsElement = document.getElementById('total-questions');
const percentageElement = document.getElementById('percentage-text');
const restartButton = document.getElementById('restart-btn');

// Start the application setup
function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    updateScoreTracker();
    loadQuestion();
}

// Render the current question and active choices
function loadQuestion() {
    resetQuestionState();
    const currentQuiz = quizData[currentQuestionIndex];
    
    // Update headers and text fields
    questionNumberElement.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    questionTextElement.textContent = currentQuiz.question;
    
    // Animate progress bar indicator
    const progressPercentage = ((currentQuestionIndex) / quizData.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;

    // Generate option elements dynamically
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = option;
        button.addEventListener('click', () => handleOptionSelection(index, button));
        optionsContainer.appendChild(button);
    });
}

// Clear old buttons and clean up state flags
function resetQuestionState() {
    nextButton.classList.add('hidden');
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

// Process selection validation and show feedback colors
function handleOptionSelection(selectedIndex, selectedButton) {
    const currentQuiz = quizData[currentQuestionIndex];
    const correctIndex = currentQuiz.correct;
    const allOptionButtons = optionsContainer.querySelectorAll('.option-btn');

    // Freeze inputs to prevent clicking multiple options
    allOptionButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        selectedButton.classList.add('correct');
        score++;
        updateScoreTracker();
    } else {
        selectedButton.classList.add('wrong');
        // Visually reveal the correct response to help the user
        allOptionButtons[correctIndex].classList.add('correct');
    }

    nextButton.classList.remove('hidden');
}

function updateScoreTracker() {
    scoreTrackerElement.textContent = `Score: ${score}`;
}

// Advance forward or shift views to the final evaluation summary
function handleNextClick() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Calculate percentages and draw the scorecard layout
function showResults() {
    progressBar.style.width = '100%';
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    finalScoreElement.textContent = score;
    totalQuestionsElement.textContent = quizData.length;
    
    const rawPercentage = (score / quizData.length) * 100;
    percentageElement.textContent = `${Math.round(rawPercentage)}%`;
}

// Event Listeners for actions
nextButton.addEventListener('click', handleNextClick);
restartButton.addEventListener('click', initQuiz);

// Bootstrap the execution loop when scripts load
initQuiz();
