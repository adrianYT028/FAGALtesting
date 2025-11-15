const quizData = {
    general: {
        easy: [
            { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], correct: 2 },
            { question: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "What is 10 + 5?", options: ["12", "13", "15", "17"], correct: 2 },
            { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
            { question: "How many days are in a week?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "What color is the sky on a clear day?", options: ["Green", "Blue", "Red", "Yellow"], correct: 1 },
            { question: "How many legs does a spider have?", options: ["6", "8", "10", "12"], correct: 1 },
            { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
            { question: "How many hours are in a day?", options: ["12", "24", "36", "48"], correct: 1 },
            { question: "What is the opposite of hot?", options: ["Warm", "Cool", "Cold", "Freezing"], correct: 2 }
        ],
        medium: [
            { question: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"], correct: 2 },
            { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2 },
            { question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2 },
            { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], correct: 2 },
            { question: "Which country is home to the kangaroo?", options: ["New Zealand", "Australia", "South Africa", "India"], correct: 1 },
            { question: "How many bones are in the human body?", options: ["196", "206", "216", "226"], correct: 1 },
            { question: "What is the hardest natural substance?", options: ["Gold", "Iron", "Diamond", "Platinum"], correct: 2 },
            { question: "Which language has the most native speakers?", options: ["English", "Spanish", "Mandarin Chinese", "Hindi"], correct: 2 },
            { question: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"], correct: 0 },
            { question: "Who wrote Romeo and Juliet?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], correct: 1 }
        ],
        hard: [
            { question: "What is the Planck constant approximately?", options: ["6.626 x 10^-34", "3.14 x 10^-8", "9.81 x 10^-2", "1.602 x 10^-19"], correct: 0 },
            { question: "Which treaty ended the Thirty Years War?", options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Westphalia", "Treaty of Utrecht"], correct: 2 },
            { question: "What is the rarest blood type?", options: ["AB-", "O-", "B-", "A-"], correct: 0 },
            { question: "Who developed the theory of general relativity?", options: ["Isaac Newton", "Niels Bohr", "Albert Einstein", "Stephen Hawking"], correct: 2 },
            { question: "What is the atomic number of uranium?", options: ["82", "88", "92", "94"], correct: 2 },
            { question: "In which year was the first programmable computer invented?", options: ["1936", "1941", "1945", "1950"], correct: 1 },
            { question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], correct: 1 },
            { question: "Who discovered penicillin?", options: ["Louis Pasteur", "Alexander Fleming", "Marie Curie", "Jonas Salk"], correct: 1 },
            { question: "What is the capital of Bhutan?", options: ["Thimphu", "Paro", "Punakha", "Kathmandu"], correct: 0 },
            { question: "How many symphonies did Beethoven compose?", options: ["7", "9", "11", "13"], correct: 1 }
        ]
    },
    science: {
        easy: [
            { question: "What is H2O commonly known as?", options: ["Oxygen", "Hydrogen", "Water", "Carbon"], correct: 2 },
            { question: "What force keeps us on the ground?", options: ["Magnetism", "Gravity", "Friction", "Pressure"], correct: 1 },
            { question: "What is the center of an atom called?", options: ["Electron", "Proton", "Neutron", "Nucleus"], correct: 3 },
            { question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], correct: 1 },
            { question: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correct: 2 },
            { question: "What is the boiling point of water?", options: ["90°C", "100°C", "110°C", "120°C"], correct: 1 },
            { question: "What is the largest organ in the human body?", options: ["Heart", "Brain", "Liver", "Skin"], correct: 3 },
            { question: "How many teeth does an adult human have?", options: ["28", "30", "32", "34"], correct: 2 },
            { question: "What is the main gas in Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Argon"], correct: 1 },
            { question: "What is the process by which plants make food?", options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"], correct: 1 }
        ],
        medium: [
            { question: "What is the chemical formula for table salt?", options: ["NaCl", "KCl", "CaCl2", "MgCl2"], correct: 0 },
            { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"], correct: 2 },
            { question: "What is the speed of sound in air?", options: ["243 m/s", "343 m/s", "443 m/s", "543 m/s"], correct: 1 },
            { question: "What type of bond involves sharing electrons?", options: ["Ionic", "Covalent", "Metallic", "Hydrogen"], correct: 1 },
            { question: "What is the pH of pure water?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "How many chambers does the human heart have?", options: ["2", "3", "4", "5"], correct: 2 },
            { question: "What is Newton's second law of motion?", options: ["F = ma", "E = mc²", "V = IR", "PV = nRT"], correct: 0 },
            { question: "What is the smallest unit of life?", options: ["Atom", "Molecule", "Cell", "Tissue"], correct: 2 },
            { question: "What is the study of fungi called?", options: ["Botany", "Zoology", "Mycology", "Ecology"], correct: 2 },
            { question: "At what temperature are Celsius and Fahrenheit equal?", options: ["-40", "-30", "-20", "-10"], correct: 0 }
        ],
        hard: [
            { question: "What is Avogadro's number?", options: ["6.022 x 10^23", "3.14 x 10^8", "9.81 x 10^2", "1.602 x 10^19"], correct: 0 },
            { question: "What particle is responsible for mass?", options: ["Photon", "Gluon", "Higgs Boson", "Neutrino"], correct: 2 },
            { question: "What is the uncertainty principle?", options: ["Heisenberg", "Schrödinger", "Pauli", "Fermi"], correct: 0 },
            { question: "What is the half-life of carbon-14?", options: ["5,730 years", "10,000 years", "50,000 years", "100,000 years"], correct: 0 },
            { question: "What is the quantum number for spin?", options: ["n", "l", "m", "s"], correct: 3 },
            { question: "What enzyme breaks down starch?", options: ["Pepsin", "Trypsin", "Amylase", "Lipase"], correct: 2 },
            { question: "What is the Schwarzschild radius?", options: ["Event horizon", "Singularity", "Photon sphere", "Ergosphere"], correct: 0 },
            { question: "What is the first law of thermodynamics?", options: ["Conservation of energy", "Entropy increases", "Absolute zero", "Heat flows"], correct: 0 },
            { question: "What is the electron configuration of iron?", options: ["[Ar] 3d6 4s2", "[Ar] 3d7 4s1", "[Ar] 3d8", "[Ar] 4s2 3d6"], correct: 0 },
            { question: "What is the strongest type of intermolecular force?", options: ["London dispersion", "Dipole-dipole", "Hydrogen bonding", "Ion-dipole"], correct: 3 }
        ]
    },
    history: {
        easy: [
            { question: "Who was the first president of the United States?", options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"], correct: 1 },
            { question: "In which year did Columbus discover America?", options: ["1492", "1500", "1520", "1550"], correct: 0 },
            { question: "What was the name of the ship on which the Pilgrims traveled?", options: ["Santa Maria", "Mayflower", "Victoria", "Nina"], correct: 1 },
            { question: "Who was known as the Iron Lady?", options: ["Queen Elizabeth", "Margaret Thatcher", "Indira Gandhi", "Angela Merkel"], correct: 1 },
            { question: "Which ancient wonder still stands today?", options: ["Hanging Gardens", "Colossus of Rhodes", "Great Pyramid", "Lighthouse"], correct: 2 },
            { question: "Who invented the telephone?", options: ["Thomas Edison", "Nikola Tesla", "Alexander Graham Bell", "Benjamin Franklin"], correct: 2 },
            { question: "What year did the Titanic sink?", options: ["1910", "1912", "1914", "1916"], correct: 1 },
            { question: "Who was the first man on the moon?", options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Yuri Gagarin"], correct: 1 },
            { question: "Which city was the first to be hit with an atomic bomb?", options: ["Tokyo", "Nagasaki", "Hiroshima", "Kyoto"], correct: 2 },
            { question: "Who painted the ceiling of the Sistine Chapel?", options: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Donatello"], correct: 2 }
        ],
        medium: [
            { question: "What year did the Berlin Wall fall?", options: ["1987", "1988", "1989", "1990"], correct: 2 },
            { question: "Who was the first Roman Emperor?", options: ["Julius Caesar", "Augustus", "Nero", "Claudius"], correct: 1 },
            { question: "What was the longest dynasty in Chinese history?", options: ["Ming", "Qing", "Zhou", "Han"], correct: 2 },
            { question: "Who wrote the Communist Manifesto?", options: ["Lenin", "Stalin", "Marx and Engels", "Mao"], correct: 2 },
            { question: "What battle ended Napoleon's rule?", options: ["Austerlitz", "Waterloo", "Leipzig", "Borodino"], correct: 1 },
            { question: "When did India gain independence?", options: ["1945", "1946", "1947", "1948"], correct: 2 },
            { question: "Who was the Egyptian queen who had relationships with Caesar and Mark Antony?", options: ["Nefertiti", "Hatshepsut", "Cleopatra", "Nefertari"], correct: 2 },
            { question: "What was the name of the first satellite launched into space?", options: ["Explorer 1", "Vanguard 1", "Sputnik 1", "Luna 1"], correct: 2 },
            { question: "Which empire was ruled by Suleiman the Magnificent?", options: ["Roman", "Ottoman", "Persian", "Mongol"], correct: 1 },
            { question: "What year did the French Revolution begin?", options: ["1776", "1789", "1799", "1804"], correct: 1 }
        ],
        hard: [
            { question: "What treaty ended the War of Spanish Succession?", options: ["Utrecht", "Westphalia", "Paris", "Vienna"], correct: 0 },
            { question: "Who was the Pharaoh during the Exodus?", options: ["Tutankhamun", "Ramses II", "Akhenaten", "Khufu"], correct: 1 },
            { question: "What was the capital of the Byzantine Empire?", options: ["Rome", "Athens", "Constantinople", "Alexandria"], correct: 2 },
            { question: "Who led the Mongol invasion of Europe?", options: ["Genghis Khan", "Kublai Khan", "Batu Khan", "Hulagu Khan"], correct: 2 },
            { question: "What was the Hanseatic League?", options: ["Military alliance", "Trade confederation", "Religious order", "Royal family"], correct: 1 },
            { question: "In what year was the Magna Carta signed?", options: ["1205", "1215", "1225", "1235"], correct: 1 },
            { question: "Who was the last Tsar of Russia?", options: ["Alexander III", "Nicholas II", "Alexander II", "Peter III"], correct: 1 },
            { question: "What battle is considered the turning point of WWII in Europe?", options: ["D-Day", "Stalingrad", "Battle of Britain", "El Alamein"], correct: 1 },
            { question: "Who founded the Maurya Empire?", options: ["Ashoka", "Chandragupta Maurya", "Bindusara", "Brihadratha"], correct: 1 },
            { question: "What was the Code of Hammurabi?", options: ["Religious text", "Legal code", "Epic poem", "Trade agreement"], correct: 1 }
        ]
    },
    technology: {
        easy: [
            { question: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Unit"], correct: 1 },
            { question: "What does WWW stand for?", options: ["World Wide Web", "World Web Wide", "Wide World Web", "Web World Wide"], correct: 0 },
            { question: "What is the most popular programming language?", options: ["Java", "Python", "JavaScript", "C++"], correct: 2 },
            { question: "What does USB stand for?", options: ["Universal Serial Bus", "United Serial Bus", "Universal System Bus", "United System Bus"], correct: 0 },
            { question: "Who is the founder of Microsoft?", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Larry Page"], correct: 1 },
            { question: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Rapid Access Memory", "Real Access Memory"], correct: 1 },
            { question: "Which company makes the iPhone?", options: ["Samsung", "Google", "Apple", "Microsoft"], correct: 2 },
            { question: "What is the brain of the computer?", options: ["RAM", "Hard Drive", "CPU", "Monitor"], correct: 2 },
            { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], correct: 0 },
            { question: "Who founded Facebook?", options: ["Bill Gates", "Mark Zuckerberg", "Elon Musk", "Jeff Bezos"], correct: 1 }
        ],
        medium: [
            { question: "What year was the first iPhone released?", options: ["2005", "2006", "2007", "2008"], correct: 2 },
            { question: "What does API stand for?", options: ["Application Programming Interface", "Advanced Programming Interface", "Application Process Interface", "Advanced Process Interface"], correct: 0 },
            { question: "Which protocol is used for secure websites?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], correct: 2 },
            { question: "What is the maximum length of a tweet on Twitter?", options: ["140", "200", "280", "320"], correct: 2 },
            { question: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "System Query Language"], correct: 0 },
            { question: "What is the name of Google's mobile operating system?", options: ["iOS", "Android", "Windows Phone", "BlackBerry OS"], correct: 1 },
            { question: "What is blockchain most commonly associated with?", options: ["AI", "Cryptocurrency", "Cloud Computing", "Gaming"], correct: 1 },
            { question: "What does VPN stand for?", options: ["Virtual Private Network", "Virtual Public Network", "Verified Private Network", "Verified Public Network"], correct: 0 },
            { question: "Which language is primarily used for iOS development?", options: ["Java", "Kotlin", "Swift", "Python"], correct: 2 },
            { question: "What is the main purpose of an operating system?", options: ["Run applications", "Manage hardware", "Both A and B", "Store data"], correct: 2 }
        ],
        hard: [
            { question: "What is the time complexity of quicksort in the average case?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correct: 1 },
            { question: "What does ACID stand for in databases?", options: ["Atomicity Consistency Isolation Durability", "Access Control Identity Database", "Automatic Consistent Isolated Data", "Advanced Computing Identity Data"], correct: 0 },
            { question: "What is the CAP theorem?", options: ["Consistency Availability Partition-tolerance", "Cache Application Protocol", "Central Access Point", "Computer Algorithm Processing"], correct: 0 },
            { question: "What is the Byzantine Generals Problem?", options: ["Consensus in distributed systems", "Encryption algorithm", "Network protocol", "Database design"], correct: 0 },
            { question: "What is the purpose of a mutex?", options: ["Memory allocation", "Thread synchronization", "Network communication", "File compression"], correct: 1 },
            { question: "What is the Big O notation for binary search?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], correct: 1 },
            { question: "What is a directed acyclic graph used for in version control?", options: ["Branching strategy", "Commit history", "Merge conflicts", "Code review"], correct: 1 },
            { question: "What is the purpose of a bloom filter?", options: ["Sorting", "Searching", "Probabilistic membership testing", "Data compression"], correct: 2 },
            { question: "What is the difference between TCP and UDP?", options: ["Reliability", "Speed", "Both A and B", "None"], correct: 2 },
            { question: "What is a lambda function?", options: ["Anonymous function", "Recursive function", "Callback function", "Generator function"], correct: 0 }
        ]
    }
};

let currentCategory = 'general';
let currentDifficulty = 'easy';
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let questionStartTime = 0;
let timerInterval = null;
let timeRemaining = 30;
let questionTimes = [];

const landingPage = document.getElementById('landing-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');

const categorySelect = document.getElementById('category-select');
const difficultySelect = document.getElementById('difficulty-select');
const startQuizBtn = document.getElementById('start-quiz-btn');

const questionCounter = document.getElementById('question-counter');
const categoryDisplay = document.getElementById('category-display');
const timerDisplay = document.getElementById('timer');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const questionDots = document.getElementById('question-dots');

const totalScoreDisplay = document.getElementById('total-score');
const correctAnswersDisplay = document.getElementById('correct-answers');
const incorrectAnswersDisplay = document.getElementById('incorrect-answers');
const totalTimeDisplay = document.getElementById('total-time');
const questionBreakdown = document.getElementById('question-breakdown');
const restartBtn = document.getElementById('restart-btn');

startQuizBtn.addEventListener('click', startQuiz);
prevBtn.addEventListener('click', previousQuestion);
nextBtn.addEventListener('click', nextQuestion);
submitBtn.addEventListener('click', submitQuiz);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    currentCategory = categorySelect.value;
    currentDifficulty = difficultySelect.value;
    currentQuestions = quizData[currentCategory][currentDifficulty];
    
    currentQuestionIndex = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    questionTimes = new Array(currentQuestions.length).fill(0);
    
    landingPage.classList.remove('active');
    quizPage.classList.add('active');
    
    categoryDisplay.textContent = `${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)} - ${currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1)}`;
    
    createQuestionDots();
    loadQuestion();
}

function createQuestionDots() {
    questionDots.innerHTML = '';
    currentQuestions.forEach((q, index) => {
        const dot = document.createElement('div');
        dot.classList.add('question-dot');
        dot.textContent = index + 1;
        dot.addEventListener('click', () => navigateToQuestion(index));
        questionDots.appendChild(dot);
    });
}

function updateQuestionDots() {
    const dots = questionDots.querySelectorAll('.question-dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('current', 'answered');
        if (index === currentQuestionIndex) {
            dot.classList.add('current');
        } else if (userAnswers[index] !== null) {
            dot.classList.add('answered');
        }
    });
}

function navigateToQuestion(index) {
    saveCurrentAnswer();
    currentQuestionIndex = index;
    loadQuestion();
}

function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    questionText.textContent = question.question;
    
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.classList.add('option');
        optionDiv.textContent = option;
        optionDiv.dataset.index = index;
        
        if (userAnswers[currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionDiv);
    });
    
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === currentQuestions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
    
    updateQuestionDots();
    startTimer();
}

function selectOption(index) {
    const options = optionsContainer.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
    userAnswers[currentQuestionIndex] = index;
    updateQuestionDots();
}

function saveCurrentAnswer() {
    const selectedOption = optionsContainer.querySelector('.option.selected');
    if (selectedOption) {
        userAnswers[currentQuestionIndex] = parseInt(selectedOption.dataset.index);
    }
    
    if (timerInterval) {
        const timeSpent = 30 - timeRemaining;
        questionTimes[currentQuestionIndex] = timeSpent;
        clearInterval(timerInterval);
    }
}

function startTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    timeRemaining = 30;
    timerDisplay.textContent = timeRemaining;
    timerDisplay.classList.remove('warning');
    
    questionStartTime = Date.now();
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        timerDisplay.textContent = timeRemaining;
        
        if (timeRemaining <= 10) {
            timerDisplay.classList.add('warning');
        }
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            autoAdvance();
        }
    }, 1000);
}

function autoAdvance() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        nextQuestion();
    } else {
        submitQuiz();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        saveCurrentAnswer();
        currentQuestionIndex--;
        loadQuestion();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        saveCurrentAnswer();
        currentQuestionIndex++;
        loadQuestion();
    }
}

function submitQuiz() {
    saveCurrentAnswer();
    clearInterval(timerInterval);
    
    calculateResults();
    showResults();
}

function calculateResults() {
    let correct = 0;
    let incorrect = 0;
    let totalTime = 0;
    
    currentQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            correct++;
        } else {
            incorrect++;
        }
        totalTime += questionTimes[index];
    });
    
    totalScoreDisplay.textContent = `${correct}/${currentQuestions.length}`;
    correctAnswersDisplay.textContent = correct;
    incorrectAnswersDisplay.textContent = incorrect;
    totalTimeDisplay.textContent = `${totalTime}s`;
    
    displayDetailedResults();
    createCharts(correct, incorrect);
}

function displayDetailedResults() {
    questionBreakdown.innerHTML = '';
    
    currentQuestions.forEach((question, index) => {
        const resultDiv = document.createElement('div');
        resultDiv.classList.add('question-result');
        
        const isCorrect = userAnswers[index] === question.correct;
        resultDiv.classList.add(isCorrect ? 'correct' : 'incorrect');
        
        const headerDiv = document.createElement('div');
        headerDiv.classList.add('question-result-header');
        
        const questionNum = document.createElement('span');
        questionNum.classList.add('question-number');
        questionNum.textContent = `Question ${index + 1}`;
        
        const statusSpan = document.createElement('span');
        statusSpan.classList.add('question-status', isCorrect ? 'correct' : 'incorrect');
        statusSpan.textContent = isCorrect ? 'Correct' : 'Incorrect';
        
        questionNum.appendChild(statusSpan);
        
        const timeSpan = document.createElement('span');
        timeSpan.classList.add('question-time');
        timeSpan.textContent = `${questionTimes[index]}s`;
        
        headerDiv.appendChild(questionNum);
        headerDiv.appendChild(timeSpan);
        
        const questionTextDiv = document.createElement('div');
        questionTextDiv.classList.add('question-result-text');
        questionTextDiv.textContent = question.question;
        
        const answerInfo = document.createElement('div');
        answerInfo.classList.add('answer-info');
        
        const userAnswerText = userAnswers[index] !== null ? question.options[userAnswers[index]] : 'Not answered';
        const correctAnswerText = question.options[question.correct];
        
        answerInfo.innerHTML = `Your answer: <strong>${userAnswerText}</strong><br>Correct answer: <strong>${correctAnswerText}</strong>`;
        
        resultDiv.appendChild(headerDiv);
        resultDiv.appendChild(questionTextDiv);
        resultDiv.appendChild(answerInfo);
        
        questionBreakdown.appendChild(resultDiv);
    });
}

function createCharts(correct, incorrect) {
    const performanceCtx = document.getElementById('performance-chart').getContext('2d');
    new Chart(performanceCtx, {
        type: 'doughnut',
        data: {
            labels: ['Correct', 'Incorrect'],
            datasets: [{
                data: [correct, incorrect],
                backgroundColor: ['#48bb78', '#f56565'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    const timeCtx = document.getElementById('time-chart').getContext('2d');
    new Chart(timeCtx, {
        type: 'bar',
        data: {
            labels: currentQuestions.map((q, i) => `Q${i + 1}`),
            datasets: [{
                label: 'Time (seconds)',
                data: questionTimes,
                backgroundColor: '#667eea',
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 30
                }
            }
        }
    });
}

function showResults() {
    quizPage.classList.remove('active');
    resultPage.classList.add('active');
}

function restartQuiz() {
    resultPage.classList.remove('active');
    landingPage.classList.add('active');
    
    currentQuestionIndex = 0;
    userAnswers = [];
    questionTimes = [];
    
    if (timerInterval) {
        clearInterval(timerInterval);
    }
}
