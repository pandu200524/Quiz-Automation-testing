// Quiz Data - Organized by Category and Difficulty
const quizData = {
    general: {
        easy: [
            { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], correct: 2 },
            { question: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "What color is the sky on a clear day?", options: ["Green", "Blue", "Red", "Yellow"], correct: 1 },
            { question: "How many days are in a week?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], correct: 1 },
            { question: "Which planet do we live on?", options: ["Mars", "Venus", "Earth", "Jupiter"], correct: 2 },
            { question: "How many months are in a year?", options: ["10", "11", "12", "13"], correct: 2 },
            { question: "What is the opposite of hot?", options: ["Warm", "Cool", "Cold", "Freezing"], correct: 2 },
            { question: "How many legs does a spider have?", options: ["6", "8", "10", "12"], correct: 1 },
            { question: "What is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 }
        ],
        medium: [
            { question: "Who painted the Mona Lisa?", options: ["Van Gogh", "Da Vinci", "Picasso", "Rembrandt"], correct: 1 },
            { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2 },
            { question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2 },
            { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1 },
            { question: "How many hearts does an octopus have?", options: ["1", "2", "3", "4"], correct: 2 },
            { question: "What is the currency of Japan?", options: ["Yuan", "Won", "Yen", "Ringgit"], correct: 2 },
            { question: "Who wrote Romeo and Juliet?", options: ["Dickens", "Shakespeare", "Austen", "Hemingway"], correct: 1 },
            { question: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"], correct: 0 },
            { question: "How many bones are in the human body?", options: ["196", "206", "216", "226"], correct: 1 },
            { question: "What is the largest mammal?", options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"], correct: 1 }
        ],
        hard: [
            { question: "What is the Planck constant value?", options: ["6.626×10⁻³⁴ J·s", "9.109×10⁻³¹ kg", "1.602×10⁻¹⁹ C", "3.14159"], correct: 0 },
            { question: "Who discovered penicillin?", options: ["Marie Curie", "Louis Pasteur", "Alexander Fleming", "Jonas Salk"], correct: 2 },
            { question: "What is the capital of Bhutan?", options: ["Thimphu", "Kathmandu", "Dhaka", "Colombo"], correct: 0 },
            { question: "In which year was the first iPhone released?", options: ["2005", "2006", "2007", "2008"], correct: 2 },
            { question: "What is the rarest blood type?", options: ["AB-", "O-", "AB+", "B-"], correct: 0 },
            { question: "How many elements are in the periodic table?", options: ["108", "118", "128", "138"], correct: 1 },
            { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], correct: 2 },
            { question: "Who invented the World Wide Web?", options: ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "Mark Zuckerberg"], correct: 2 },
            { question: "What is the melting point of iron?", options: ["1538°C", "1200°C", "2000°C", "800°C"], correct: 0 },
            { question: "How many time zones are there in Russia?", options: ["9", "10", "11", "12"], correct: 2 }
        ]
    },
    science: {
        easy: [
            { question: "What gas do plants absorb?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correct: 1 },
            { question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], correct: 1 },
            { question: "What is H2O?", options: ["Oxygen", "Hydrogen", "Water", "Carbon"], correct: 2 },
            { question: "What force keeps us on the ground?", options: ["Magnetism", "Gravity", "Friction", "Pressure"], correct: 1 },
            { question: "What is the largest planet?", options: ["Earth", "Mars", "Jupiter", "Saturn"], correct: 2 },
            { question: "What do bees collect from flowers?", options: ["Water", "Nectar", "Pollen", "Seeds"], correct: 1 },
            { question: "What is the center of an atom called?", options: ["Electron", "Proton", "Nucleus", "Neutron"], correct: 2 },
            { question: "What is the boiling point of water?", options: ["90°C", "100°C", "110°C", "120°C"], correct: 1 },
            { question: "What is the nearest star to Earth?", options: ["Moon", "Sun", "Mars", "Venus"], correct: 1 },
            { question: "How many legs does an insect have?", options: ["4", "6", "8", "10"], correct: 1 }
        ],
        medium: [
            { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"], correct: 2 },
            { question: "What is the speed of sound?", options: ["243 m/s", "343 m/s", "443 m/s", "543 m/s"], correct: 1 },
            { question: "What is DNA?", options: ["Protein", "Carbohydrate", "Nucleic Acid", "Lipid"], correct: 2 },
            { question: "What is Newton's first law?", options: ["F=ma", "Inertia", "Action-Reaction", "Gravity"], correct: 1 },
            { question: "What is photosynthesis?", options: ["Respiration", "Making food from light", "Cell division", "Reproduction"], correct: 1 },
            { question: "How many chromosomes do humans have?", options: ["23", "46", "48", "52"], correct: 1 },
            { question: "What is the pH of pure water?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "What is an exothermic reaction?", options: ["Absorbs heat", "Releases heat", "No heat change", "Creates light"], correct: 1 },
            { question: "What is the smallest unit of life?", options: ["Atom", "Molecule", "Cell", "Organ"], correct: 2 },
            { question: "What type of animal is a dolphin?", options: ["Fish", "Mammal", "Reptile", "Amphibian"], correct: 1 }
        ],
        hard: [
            { question: "What is Avogadro's number?", options: ["6.022×10²³", "3.14×10²³", "1.602×10²³", "9.81×10²³"], correct: 0 },
            { question: "What is quantum entanglement?", options: ["Particle spin", "Correlated quantum states", "Energy levels", "Wave function"], correct: 1 },
            { question: "What is the half-life of Carbon-14?", options: ["4,730 years", "5,730 years", "6,730 years", "7,730 years"], correct: 1 },
            { question: "What is CRISPR?", options: ["Protein", "Gene editing tool", "Cell type", "Virus"], correct: 1 },
            { question: "What is dark matter?", options: ["Black holes", "Unknown matter", "Antimatter", "Radiation"], correct: 1 },
            { question: "What is the uncertainty principle?", options: ["Position-momentum limit", "Energy conservation", "Wave-particle duality", "Relativity"], correct: 0 },
            { question: "What is RNA polymerase?", options: ["Enzyme for transcription", "DNA repair", "Cell membrane", "Hormone"], correct: 0 },
            { question: "What is the Krebs cycle?", options: ["Photosynthesis", "Cellular respiration", "DNA replication", "Protein synthesis"], correct: 1 },
            { question: "What is superconductivity?", options: ["High resistance", "Zero resistance", "High voltage", "Magnetism"], correct: 1 },
            { question: "What are telomeres?", options: ["Chromosome ends", "Genes", "Proteins", "Enzymes"], correct: 0 }
        ]
    },
    history: {
        easy: [
            { question: "Who was the first president of the USA?", options: ["Lincoln", "Washington", "Jefferson", "Adams"], correct: 1 },
            { question: "In which year did Columbus discover America?", options: ["1392", "1492", "1592", "1692"], correct: 1 },
            { question: "What was the first wonder of the ancient world?", options: ["Colosseum", "Pyramids", "Taj Mahal", "Great Wall"], correct: 1 },
            { question: "Who was the first man on the moon?", options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"], correct: 1 },
            { question: "When did World War I start?", options: ["1912", "1914", "1916", "1918"], correct: 1 },
            { question: "Who built the Taj Mahal?", options: ["Akbar", "Aurangzeb", "Shah Jahan", "Humayun"], correct: 2 },
            { question: "What year did the Berlin Wall fall?", options: ["1987", "1988", "1989", "1990"], correct: 2 },
            { question: "Who invented the printing press?", options: ["Da Vinci", "Gutenberg", "Edison", "Bell"], correct: 1 },
            { question: "What was the Roman Empire's capital?", options: ["Athens", "Rome", "Sparta", "Troy"], correct: 1 },
            { question: "When was the Declaration of Independence signed?", options: ["1774", "1775", "1776", "1777"], correct: 2 }
        ],
        medium: [
            { question: "Who was the first female Prime Minister of the UK?", options: ["Elizabeth I", "Victoria", "Margaret Thatcher", "Theresa May"], correct: 2 },
            { question: "What year did the Titanic sink?", options: ["1910", "1911", "1912", "1913"], correct: 2 },
            { question: "Who was the last Pharaoh of Egypt?", options: ["Tutankhamun", "Ramses", "Cleopatra", "Nefertiti"], correct: 2 },
            { question: "What was the Byzantine Empire's capital?", options: ["Rome", "Athens", "Constantinople", "Alexandria"], correct: 2 },
            { question: "When did the French Revolution begin?", options: ["1789", "1799", "1809", "1819"], correct: 0 },
            { question: "Who discovered America for Spain?", options: ["Magellan", "Columbus", "Vespucci", "Cortes"], correct: 1 },
            { question: "What year did India gain independence?", options: ["1945", "1946", "1947", "1948"], correct: 2 },
            { question: "Who was the first emperor of Rome?", options: ["Julius Caesar", "Augustus", "Nero", "Trajan"], correct: 1 },
            { question: "When was the Great Fire of London?", options: ["1566", "1616", "1666", "1716"], correct: 2 },
            { question: "What was the Cold War?", options: ["Ice age", "US-USSR conflict", "European war", "Trade war"], correct: 1 }
        ],
        hard: [
            { question: "What was the Treaty of Westphalia?", options: ["End of WWI", "End of Thirty Years War", "European Alliance", "Trade Agreement"], correct: 1 },
            { question: "Who was the Mongol ruler who conquered most of Asia?", options: ["Kublai Khan", "Genghis Khan", "Tamerlane", "Attila"], correct: 1 },
            { question: "What year was the Magna Carta signed?", options: ["1115", "1215", "1315", "1415"], correct: 1 },
            { question: "What was the Silk Road?", options: ["Fabric trade", "Ancient trade route", "Railway", "Ocean route"], correct: 1 },
            { question: "Who was the last Byzantine Emperor?", options: ["Constantine XI", "Justinian", "Basil II", "Alexios"], correct: 0 },
            { question: "What was the Hundred Years' War about?", options: ["Religion", "Trade", "English-French throne", "Territory"], correct: 2 },
            { question: "When was the Battle of Hastings?", options: ["1006", "1066", "1106", "1166"], correct: 1 },
            { question: "What was the Reconquista?", options: ["Spanish colonization", "Christian reconquest of Iberia", "Muslim conquest", "Trade expansion"], correct: 1 },
            { question: "Who established the Maurya Empire?", options: ["Ashoka", "Chandragupta", "Bindusara", "Samudragupta"], correct: 1 },
            { question: "What was the Meiji Restoration?", options: ["Chinese reform", "Japanese modernization", "Korean unification", "Vietnamese independence"], correct: 1 }
        ]
    },
    technology: {
        easy: [
            { question: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Unity"], correct: 1 },
            { question: "What is the most popular search engine?", options: ["Bing", "Yahoo", "Google", "DuckDuckGo"], correct: 2 },
            { question: "What does WWW stand for?", options: ["World Wide Web", "World Web Wide", "Web World Wide", "Wide World Web"], correct: 0 },
            { question: "What company makes the iPhone?", options: ["Samsung", "Google", "Apple", "Microsoft"], correct: 2 },
            { question: "What is RAM?", options: ["Read Access Memory", "Random Access Memory", "Rapid Access Memory", "Real Access Memory"], correct: 1 },
            { question: "What does USB stand for?", options: ["Universal Serial Bus", "Universal System Bus", "Unique Serial Bus", "United Serial Bus"], correct: 0 },
            { question: "What is the most used social media platform?", options: ["Twitter", "Instagram", "Facebook", "TikTok"], correct: 2 },
            { question: "What is Wi-Fi?", options: ["Wireless Fidelity", "Wireless Internet", "Web Fidelity", "Wire-Free"], correct: 0 },
            { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Markup Language", "HyperText Making Language", "HighText Making Language"], correct: 0 },
            { question: "Who founded Microsoft?", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"], correct: 1 }
        ],
        medium: [
            { question: "What is blockchain?", options: ["Cloud storage", "Distributed ledger", "Database", "Network protocol"], correct: 1 },
            { question: "What programming language is used for Android apps?", options: ["Swift", "Python", "Java/Kotlin", "C++"], correct: 2 },
            { question: "What is machine learning?", options: ["Robot programming", "AI learning from data", "Computer repair", "Network security"], correct: 1 },
            { question: "What is an API?", options: ["Application Programming Interface", "Advanced Programming Interface", "Application Protocol Interface", "Advanced Protocol Interface"], correct: 0 },
            { question: "What is cloud computing?", options: ["Sky observation", "Internet-based computing", "Weather prediction", "Satellite technology"], correct: 1 },
            { question: "What is DNS?", options: ["Domain Name System", "Data Network System", "Digital Name Service", "Domain Network Service"], correct: 0 },
            { question: "What is encryption?", options: ["Data compression", "Data security", "Data transfer", "Data storage"], correct: 1 },
            { question: "What is open source software?", options: ["Free to modify", "Expensive software", "Closed code", "Microsoft product"], correct: 0 },
            { question: "What is a firewall?", options: ["Hardware only", "Network security", "Antivirus", "Web browser"], correct: 1 },
            { question: "What is IoT?", options: ["Internet of Things", "Integration of Technology", "Internet of Tools", "Intelligence of Things"], correct: 0 }
        ],
        hard: [
            { question: "What is quantum computing?", options: ["Fast processors", "Quantum mechanics-based computing", "Cloud computing", "Supercomputers"], correct: 1 },
            { question: "What is the OSI model?", options: ["Operating System Interface", "7-layer network model", "Security protocol", "Programming framework"], correct: 1 },
            { question: "What is Kubernetes?", options: ["Programming language", "Container orchestration", "Database", "Operating system"], correct: 1 },
            { question: "What is a compiler?", options: ["Code executor", "Code translator", "Code editor", "Code debugger"], correct: 1 },
            { question: "What is TCP/IP?", options: ["Programming language", "Network protocol suite", "Operating system", "Database system"], correct: 1 },
            { question: "What is microservices architecture?", options: ["Small computers", "Distributed system design", "Mobile apps", "Web design"], correct: 1 },
            { question: "What is DevOps?", options: ["Development software", "Development and operations integration", "Developer tools", "Device operations"], correct: 1 },
            { question: "What is neural network?", options: ["Internet network", "AI model inspired by brain", "Computer network", "Social network"], correct: 1 },
            { question: "What is REST API?", options: ["Sleep protocol", "Representational State Transfer", "Network protocol", "Database query"], correct: 1 },
            { question: "What is edge computing?", options: ["Computer borders", "Processing at data source", "Cloud computing", "Network edges"], correct: 1 }
        ]
    }
};

// Quiz State Variables
let currentCategory = '';
let currentDifficulty = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let questionStartTime = 0;
let totalTimeSpent = 0;
let timerInterval = null;
let timeLimit = 30; // seconds per question

// DOM Elements
const setupScreen = document.getElementById('setupScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const categorySelect = document.getElementById('category');
const difficultySelect = document.getElementById('difficulty');
const startQuizBtn = document.getElementById('startQuiz');
const questionNumber = document.getElementById('questionNumber');
const categoryDisplay = document.getElementById('categoryDisplay');
const difficultyDisplay = document.getElementById('difficultyDisplay');
const timer = document.getElementById('timer');
const progressFill = document.getElementById('progressFill');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitQuiz = document.getElementById('submitQuiz');
const restartQuiz = document.getElementById('restartQuiz');

// Event Listeners
startQuizBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
prevBtn.addEventListener('click', previousQuestion);
submitQuiz.addEventListener('click', showResults);
restartQuiz.addEventListener('click', resetQuiz);

// Start Quiz Function
function startQuiz() {
    currentCategory = categorySelect.value;
    currentDifficulty = difficultySelect.value;
    currentQuestions = [...quizData[currentCategory][currentDifficulty]];
    currentQuestionIndex = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    totalTimeSpent = 0;

    // Set time limit based on difficulty
    switch(currentDifficulty) {
        case 'easy':
            timeLimit = 30;
            break;
        case 'medium':
            timeLimit = 45;
            break;
        case 'hard':
            timeLimit = 60;
            break;
    }

    setupScreen.classList.remove('active');
    quizScreen.classList.add('active');

    categoryDisplay.textContent = currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1);
    difficultyDisplay.textContent = currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);

    loadQuestion();
}

// Load Question Function
function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];

    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    questionText.textContent = question.question;

    // Clear previous options
    optionsContainer.innerHTML = '';

    // Create option buttons
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('div');
        optionBtn.className = 'option';
        optionBtn.textContent = option;
        optionBtn.dataset.index = index;

        // Check if this option was previously selected
        if (userAnswers[currentQuestionIndex] !== null &&
            userAnswers[currentQuestionIndex].selectedAnswer === index) {
            optionBtn.classList.add('selected');
        }

        optionBtn.addEventListener('click', selectOption);
        optionsContainer.appendChild(optionBtn);
    });

    // Update progress bar
    const progress = ((currentQuestionIndex) / currentQuestions.length) * 100;
    progressFill.style.width = progress + '%';

    // Update navigation buttons
    prevBtn.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === currentQuestions.length - 1) {
        nextBtn.style.display = 'none';
        submitQuiz.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitQuiz.style.display = 'none';
    }

    // Start timer
    startTimer();
}

// Select Option Function
function selectOption(e) {
    const selectedIndex = parseInt(e.target.dataset.index);
    const startTime = questionStartTime;
    const endTime = Date.now();
    const timeSpent = Math.round((endTime - startTime) / 1000);

    // Remove previous selection
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));

    // Add selection to clicked option
    e.target.classList.add('selected');

    // Store answer
    userAnswers[currentQuestionIndex] = {
        selectedAnswer: selectedIndex,
        timeSpent: timeSpent,
        question: currentQuestions[currentQuestionIndex].question,
        options: currentQuestions[currentQuestionIndex].options,
        correctAnswer: currentQuestions[currentQuestionIndex].correct
    };
}

// Timer Function
function startTimer() {
    questionStartTime = Date.now();
    let timeRemaining = timeLimit;
    timer.textContent = timeRemaining;
    document.querySelector('.timer-container').classList.remove('warning');

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeRemaining--;
        timer.textContent = timeRemaining;

        if (timeRemaining <= 10) {
            document.querySelector('.timer-container').classList.add('warning');
        }

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);

            // Auto-save time spent if no answer selected
            if (userAnswers[currentQuestionIndex] === null) {
                userAnswers[currentQuestionIndex] = {
                    selectedAnswer: null,
                    timeSpent: timeLimit,
                    question: currentQuestions[currentQuestionIndex].question,
                    options: currentQuestions[currentQuestionIndex].options,
                    correctAnswer: currentQuestions[currentQuestionIndex].correct
                };
            }

            // Auto-advance to next question
            if (currentQuestionIndex < currentQuestions.length - 1) {
                nextQuestion();
            } else {
                showResults();
            }
        }
    }, 1000);
}

// Next Question Function
function nextQuestion() {
    // Save time spent if answer not selected
    if (userAnswers[currentQuestionIndex] === null) {
        const endTime = Date.now();
        const timeSpent = Math.round((endTime - questionStartTime) / 1000);
        userAnswers[currentQuestionIndex] = {
            selectedAnswer: null,
            timeSpent: timeSpent,
            question: currentQuestions[currentQuestionIndex].question,
            options: currentQuestions[currentQuestionIndex].options,
            correctAnswer: currentQuestions[currentQuestionIndex].correct
        };
    }

    clearInterval(timerInterval);
    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    }
}

// Previous Question Function
function previousQuestion() {
    clearInterval(timerInterval);
    currentQuestionIndex--;
    loadQuestion();
}

// Show Results Function
function showResults() {
    clearInterval(timerInterval);

    // Calculate results
    let correctCount = 0;
    let incorrectCount = 0;

    userAnswers.forEach(answer => {
        totalTimeSpent += answer.timeSpent;
        if (answer.selectedAnswer === answer.correctAnswer) {
            correctCount++;
        } else {
            incorrectCount++;
        }
    });

    const totalQuestions = currentQuestions.length;
    const scorePercentage = Math.round((correctCount / totalQuestions) * 100);
    const avgTime = Math.round(totalTimeSpent / totalQuestions);

    // Display results
    document.getElementById('scorePercentage').textContent = scorePercentage + '%';
    document.getElementById('scoreText').textContent = `You scored ${correctCount} out of ${totalQuestions}`;
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('incorrectCount').textContent = incorrectCount;
    document.getElementById('totalTime').textContent = totalTimeSpent + 's';
    document.getElementById('avgTime').textContent = avgTime + 's';

    // Create review items
    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = '';

    userAnswers.forEach((answer, index) => {
        const reviewItem = document.createElement('div');
        reviewItem.className = answer.selectedAnswer === answer.correctAnswer ?
            'review-item correct' : 'review-item incorrect';

        const isCorrect = answer.selectedAnswer === answer.correctAnswer;
        const selectedText = answer.selectedAnswer !== null ?
            answer.options[answer.selectedAnswer] : 'No answer';
        const correctText = answer.options[answer.correctAnswer];

        reviewItem.innerHTML = `
            <div class="review-question">Q${index + 1}: ${answer.question}</div>
            <div class="review-answer">
                <span>Your answer:</span> ${selectedText} ${isCorrect ? '✓' : '✗'}
            </div>
            ${!isCorrect ? `<div class="review-answer"><span>Correct answer:</span> ${correctText}</div>` : ''}
            <div class="review-time">Time spent: ${answer.timeSpent}s</div>
        `;

        reviewContainer.appendChild(reviewItem);
    });

    // Create chart
    createTimeChart();

    // Show results screen
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');
}

// Create Time Chart Function
function createTimeChart() {
    const canvas = document.getElementById('timeChart');
    const ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = 300;

    const padding = 40;
    const chartWidth = canvas.width - 2 * padding;
    const chartHeight = canvas.height - 2 * padding;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Find max time
    const maxTime = Math.max(...userAnswers.map(a => a.timeSpent));
    const barWidth = chartWidth / userAnswers.length;

    // Draw bars
    userAnswers.forEach((answer, index) => {
        const barHeight = (answer.timeSpent / maxTime) * chartHeight;
        const x = padding + index * barWidth;
        const y = canvas.height - padding - barHeight;

        // Bar color based on correctness
        const isCorrect = answer.selectedAnswer === answer.correctAnswer;
        ctx.fillStyle = isCorrect ? '#4caf50' : '#f44336';
        ctx.fillRect(x + 5, y, barWidth - 10, barHeight);

        // Question number
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Q' + (index + 1), x + barWidth / 2, canvas.height - padding + 20);

        // Time value
        ctx.fillText(answer.timeSpent + 's', x + barWidth / 2, y - 10);
    });

    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
}

// Reset Quiz Function
function resetQuiz() {
    clearInterval(timerInterval);
    currentQuestionIndex = 0;
    userAnswers = [];
    totalTimeSpent = 0;

    resultsScreen.classList.remove('active');
    setupScreen.classList.add('active');
}