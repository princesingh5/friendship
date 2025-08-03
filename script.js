// Global variables
let currentSlide = 1;
const totalSlides = 9;
let currentQuizQuestion = 1;
const totalQuizQuestions = 3;
let memoryMoves = 0;
let flippedCards = [];
let matchedPairs = 0;
let currentDrawingColor = "#000000";
let currentBrushSize = 5;
let isDrawing = false;
let wheelSpinning = false;
let isStampMode = false;
let currentStamp = null;
let quizScore = 0;

// Truth or Dare content
const truthQuestions = [
    "Tera sabse secret crush kaun tha school ya college mein?",
    "Kabhi kisi dost ka WhatsApp message chhupke padh liya?",
    "Aaj tak kis dost ka gift sabse bekar laga, par thank you bol diya?",
    "Kaunsa secret tune abhi tak kisi ko nahi bataya?",
    "Tune kabhi kisi friend ke baare mein gossip kiya hai?",
    "Teri life ka sabse embarrassing moment kya tha?",
    "Tune kabhi kisi friend ka borrowed item wapas nahi kiya?",
    "Last time tune kab jhooth bola tha aur kya tha?",
    "Tere phone mein sabse embarrassing photo kaunsi hai?",
    "Tune kabhi kisi friend ke samne pretend kiya ki tu unhe like karta hai?",
    "Kaunsa secret hai jo tere parents ko nahi pata?",
    "Tune kabhi kisi friend ke crush ko message kiya hai?",
    "Tere dimaag mein sabse weird thought kya aaya hai?",
    "Tune kabhi kisi friend ke saath plan cancel kiya hai just because you were lazy?",
    "Kaunsi cheez tujhe sabse zyada insecure feel karati hai?"
];

const dareQuestions = [
    "Apne kisi guy friend ko message bhej: 'Tu itna cute kyun hai re? 😂' (mujhe chhor ke) (screenshot dikhana padega!)",
    "Apni gallery ka 51st photo ka whatsapp status lga 24hours tak! (No cheating allowed 😜)",
    "Voice recording mein ek filmy dialogue bolo full drama ke saath record karke status lag whatapp par",
    "Apne crush ko ek cheesy pickup line bhej",
    "Apne phone ke last 5 photos sabko dikha",
    "Apne best friend ko call karke 'Happy Birthday' gaa (even if it's not their birthday)",
    "2 minute ke liye chicken dance kar",
    "Apne social media pe ek embarrassing childhood photo post kar",
    "Apne room ka sabse weird item dikha",
    "Apne parents ko message kar 'I love you' without any context",
    "Apni gallery se sabse purani photo dikha",
    "Ek minute ke liye handstand karne ki koshish kar",
    "Apne favorite song ka ek verse gaa without music",
    "Apne hair ka ek weird hairstyle bana for the next 10 minutes",
    "Apne WhatsApp pe sabse last conversation dikha"
];

// Memory game symbols
const memorySymbols = [
    "❤️", "🎁", "🌟", "🎈", "🎉", "✨", "🤝", "🌈",
    "❤️", "🎁", "🌟", "🎈", "🎉", "✨", "🤝", "🌈"
];

// Drawing prompts
const drawingPrompts = [
    "Apne dost ko ek Bollywood hero/heroine ke roop mein draw karo",
    "Apni sabse funny yaad ko draw karo",
    "Emojis ke saath draw karo ki tumhari dosti tumhare liye kya mayne rakhti hai",
    "Apne dost ke spirit animal ko kuch funny karte hue draw karo",
    "Tum dono ko cartoon characters ke roop mein draw karo",
    "Apne dream vacation ko funny details ke saath draw karo",
    "Apni dosti ke baare mein ek meme draw karo",
    "Apne dost ke perfect day ko unki favorite cheezon ke saath draw karo"
];

// Wheel challenges
const wheelChallenges = [
    "30 seconds ke liye apne dost ka best impression karo",
    "Apni gallery se sabse embarrassing photo share karo",
    "Apne dost ko call karke unka favorite gaana gao",
    "Apne crush ko 'Hey, just thinking about you' text karo (screenshot for proof!)",
    "Abhi 10 push-ups karo",
    "Apne dost ko tumhare social media par kuch bhi post karne do",
    "Agle 5 minutes tak apne dost ke accent mein baat karo",
    "Ek aisa joke sunao jo sabko hasaye",
    "30 seconds ke liye ek silly dance karo",
    "Apni sabse embarrassing bachpan ki kahani share karo",
    "Apne dost ko tumhare baal jaise chahe style karne do",
    "Agle 3 minutes tak ulta bolkar baat karo (last word first)",
    "Sabko apne phone ka search history dikhao",
    "Apne dost ki choice ke kisi celebrity ka impression karo",
    "Sabko batao ki tumhara sabse bada dar kya hai"
];

// Never Have I Ever statements
const neverEverStatements = [
    "...kisi dost se milne se bachne ke liye busy hone ka bahana banaya",
    "...bina permission kisi ka text message padha",
    "...dost ke gift ko pasand na aane par bhi thank you bola",
    "...dost ke bhai ya behen par crush kiya",
    "...kisi dost ka birthday bhool gaye",
    "...kisi dost ke peeche unki burai ki",
    "...dost ke ghar se kuch chupke se liya",
    "...pretend kiya ki main kisi celebrity ko jaanta/jaanti hoon jise main kabhi mila/mili nahi",
    "...social event se bachne ke liye bimaar hone ka natak kiya",
    "...secret social media account banaya",
    "...kisi se baat karna suddenly band kar diya (ghosting)",
    "...dost ki koi cheez li aur kho gayi bataya",
    "...ex ko social media par stalk kiya",
    "...apni age ke baare mein jhooth bola to look older/younger",
    "...online ameer ya famous hone ka natak kiya",
    "...galti se embarrassing text wrong person ko bhej diya",
    "...theater mein movie dekhte dekhte so gaya/gayi",
    "...dost ke hobby ko sirf unhe khush karne ke liye pasand karne ka natak kiya",
    "...floor par gira hua khana khaya"
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Check password
    document.getElementById('submit-password').addEventListener('click', checkPassword);
    document.getElementById('password').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });
    
    // Set up navigation buttons
    document.getElementById('prev-btn').addEventListener('click', prevSlide);
    document.getElementById('next-btn').addEventListener('click', nextSlide);
    
    // Set up quiz navigation
    document.getElementById('quiz-prev').addEventListener('click', prevQuestion);
    document.getElementById('quiz-next').addEventListener('click', nextQuestion);
    
    // Set up option buttons
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove selected class from all options in this question
            const currentQuestionDiv = this.closest('.quiz-question');
            const options = currentQuestionDiv.querySelectorAll('.option-btn');
            options.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            this.classList.add('selected');
        });
    });
    
    // Set up Truth or Dare
    document.getElementById('truth-btn').addEventListener('click', () => showTruthOrDare('Truth'));
    document.getElementById('dare-btn').addEventListener('click', () => showTruthOrDare('Dare'));
    document.getElementById('next-td').addEventListener('click', resetTruthDareCard);
    
    // Make the card flippable
    const truthDareCard = document.querySelector('.truth-dare-card');
    truthDareCard.addEventListener('click', function() {
        if (document.getElementById('card-type').textContent !== 'Truth ya Dare Chuno') {
            this.classList.toggle('flipped');
        }
    });
    
    // Set up Memory Game
    initMemoryGame();
    document.getElementById('memory-reset').addEventListener('click', resetMemoryGame);
    
    // Set up Drawing Game
    initDrawingGame();
    document.getElementById('clear-drawing').addEventListener('click', clearDrawing);
    document.getElementById('new-prompt').addEventListener('click', newDrawingPrompt);
    document.getElementById('save-drawing').addEventListener('click', saveDrawing);
    
    // Set up color tools
    const colorTools = document.querySelectorAll('.color-tool');
    colorTools.forEach(tool => {
        tool.addEventListener('click', function() {
            // Remove active class from all color tools
            colorTools.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tool
            this.classList.add('active');
            
            // Set current color
            currentDrawingColor = this.dataset.color;
            
            // Exit stamp mode
            isStampMode = false;
        });
    });
    
    // Set up brush size tools
    const brushSizes = document.querySelectorAll('.brush-size');
    brushSizes.forEach(tool => {
        tool.addEventListener('click', function() {
            // Remove active class from all brush size tools
            brushSizes.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tool
            this.classList.add('active');
            
            // Set current brush size
            currentBrushSize = parseInt(this.dataset.size);
            
            // Exit stamp mode
            isStampMode = false;
        });
    });
    
    // Set up stickers
    const stickers = document.querySelectorAll('.sticker');
    stickers.forEach(sticker => {
        sticker.addEventListener('click', function() {
            isStampMode = true;
            currentStamp = this.dataset.emoji;
        });
    });
    
    // Set up templates
    document.getElementById('template-none').addEventListener('click', () => setDrawingTemplate('none'));
    document.getElementById('template-heart').addEventListener('click', () => setDrawingTemplate('heart'));
    document.getElementById('template-frame').addEventListener('click', () => setDrawingTemplate('frame'));
    
    // Set up Wheel Game
    initWheelGame();
    document.getElementById('spin-wheel').addEventListener('click', spinWheel);
    
    // Set up Never Have I Ever
    const neverCard = document.querySelector('.never-have-i-ever-card');
    neverCard.addEventListener('click', function() {
        this.classList.toggle('never-flipped');
    });
    document.getElementById('next-never').addEventListener('click', nextNeverEver);
    document.getElementById('add-never').addEventListener('click', addCustomNeverEver);
    
    // Set up celebration button
    document.getElementById('celebrate-btn').addEventListener('click', celebrate);
    
    // Make all editable elements work properly
    setupEditableElements();
    
    // Update progress bar
    updateProgressBar();
    
    // Initialize Never Have I Ever
    nextNeverEver();
});

// Password check
function checkPassword() {
    const password = document.getElementById('password').value.toLowerCase();
    if (password === 'november') {
        document.getElementById('password-modal').style.display = 'none';
        startEmojiRain(['🎉', '🎊', '🎈', '🎁', '✨']);
    } else {
        document.getElementById('password-error').classList.remove('hidden');
        setTimeout(() => {
            document.getElementById('password-error').classList.add('hidden');
        }, 3000);
    }
}

// Navigation functions
function nextSlide() {
    if (currentSlide < totalSlides) {
        document.getElementById(`slide-${currentSlide}`).classList.remove('active-slide');
        currentSlide++;
        document.getElementById(`slide-${currentSlide}`).classList.add('active-slide');
        updateProgressBar();
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        document.getElementById(`slide-${currentSlide}`).classList.remove('active-slide');
        currentSlide--;
        document.getElementById(`slide-${currentSlide}`).classList.add('active-slide');
        updateProgressBar();
    }
}

function updateProgressBar() {
    const progressPercentage = ((currentSlide - 1) / (totalSlides - 1)) * 100;
    document.querySelector('.progress-bar').style.width = `${progressPercentage}%`;
}

// Game selection function
function startGame(game) {
    if (game === 'quiz') {
        currentSlide = 3;
        resetQuiz();
    } else if (game === 'memory') {
        currentSlide = 4;
        resetMemoryGame();
    } else if (game === 'truthDare') {
        currentSlide = 5;
        resetTruthDareCard();
    } else if (game === 'drawing') {
        currentSlide = 6;
        initDrawingGame();
    } else if (game === 'wheel') {
        currentSlide = 7;
        initWheelGame();
    } else if (game === 'never') {
        currentSlide = 8;
        nextNeverEver();
    }
    
    // Hide all slides and show the selected game
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active-slide');
    });
    document.getElementById(`slide-${currentSlide}`).classList.add('active-slide');
    updateProgressBar();
}

// Quiz functions
function nextQuestion() {
    if (currentQuizQuestion < totalQuizQuestions) {
        // Check if an option is selected
        const currentQuestionDiv = document.querySelectorAll('.quiz-question')[currentQuizQuestion - 1];
        const selectedOption = currentQuestionDiv.querySelector('.option-btn.selected');
        
        // If an option is selected, check if it's correct
        if (selectedOption) {
            if (selectedOption.classList.contains('correct-answer')) {
                quizScore++;
            }
        }
        
        // Hide current question
        document.querySelectorAll('.quiz-question')[currentQuizQuestion - 1].classList.add('hidden');
        document.querySelectorAll('.quiz-question')[currentQuizQuestion - 1].classList.remove('active');
        
        // Show next question
        currentQuizQuestion++;
        document.querySelectorAll('.quiz-question')[currentQuizQuestion - 1].classList.remove('hidden');
        document.querySelectorAll('.quiz-question')[currentQuizQuestion - 1].classList.add('active');
        
        // Update question counter
        document.getElementById('current-question').textContent = currentQuizQuestion;
        
        // Enable previous button
        document.getElementById('quiz-prev').disabled = false;
        
        // Change next button text on last question
        if (currentQuizQuestion === totalQuizQuestions) {
            document.getElementById('quiz-next').textContent = 'Finish';
        }
    } else {
        // Check if an option is selected for the last question
        const currentQuestionDiv = document.querySelectorAll('.quiz-question')[currentQuizQuestion - 1];
        const selectedOption = currentQuestionDiv.querySelector('.option-btn.selected');
        
        // If an option is selected, check if it's correct
        if (selectedOption) {
            if (selectedOption.classList.contains('correct-answer')) {
                quizScore++;
            }
        }
        
        // Show quiz result
        document.getElementById('quiz-score').textContent = quizScore;
        
        // Set feedback based on score
        const feedbackElement = document.getElementById('quiz-feedback');
        if (quizScore === totalQuizQuestions) {
            feedbackElement.textContent = "Perfect score! Tum apne dost ko bahut achhe se jaante ho! 🎉";
            startEmojiRain(['🎉', '🎊', '🎈', '🏆', '✨']);
        } else if (quizScore >= totalQuizQuestions / 2) {
            feedbackElement.textContent = "Not bad! Tum apne dost ko kaafi achhe se jaante ho! 👍";
        } else {
            feedbackElement.textContent = "Apne dost ko aur better jaanne ka time aa gaya hai! 😊";
        }
        
        document.getElementById('quiz-result').classList.remove('hidden');
        document.getElementById('quiz-next').textContent = 'Games pe Wapas Jao';
        document.getElementById('quiz-next').onclick = function() {
            // Quiz completed, go back to game selection
            currentSlide = 2;
            document.querySelectorAll('.slide').forEach(slide => {
                slide.classList.remove('active-slide');
            });
            document.getElementById(`slide-${currentSlide}`).classList.add('active-slide');
            updateProgressBar();
            resetQuiz();
        };
    }
}

function prevQuestion() {
    if (currentQuizQuestion > 1) {
        // Hide current question
        document.querySelectorAll('.quiz-question')[currentQuizQuestion - 1].classList.add('hidden');
        document.querySelectorAll('.quiz-question')[currentQuizQuestion - 1].classList.remove('active');
        
        // Show previous question
        currentQuizQuestion--;
        document.querySelectorAll('.quiz-question')[currentQuizQuestion - 1].classList.remove('hidden');
        document.querySelectorAll('.quiz-question')[currentQuizQuestion - 1].classList.add('active');
        
        // Update question counter
        document.getElementById('current-question').textContent = currentQuizQuestion;
        
        // Disable previous button on first question
        if (currentQuizQuestion === 1) {
            document.getElementById('quiz-prev').disabled = true;
        }
        
        // Reset next button text
        document.getElementById('quiz-next').textContent = 'Agla';
        document.getElementById('quiz-next').onclick = null;
        
        // Hide result if visible
        document.getElementById('quiz-result').classList.add('hidden');
    }
}

function resetQuiz() {
    currentQuizQuestion = 1;
    quizScore = 0;
    document.getElementById('current-question').textContent = currentQuizQuestion;
    document.getElementById('quiz-prev').disabled = true;
    document.getElementById('quiz-next').textContent = 'Agla';
    document.getElementById('quiz-next').onclick = null;
    document.getElementById('quiz-result').classList.add('hidden');
    
    // Hide all questions and show the first one
    document.querySelectorAll('.quiz-question').forEach((question, index) => {
        if (index === 0) {
            question.classList.remove('hidden');
            question.classList.add('active');
        } else {
            question.classList.add('hidden');
            question.classList.remove('active');
        }
    });
    
    // Reset all selected options
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
}

// Truth or Dare functions
function showTruthOrDare(type) {
    const cardType = document.getElementById('card-type');
    const cardContent = document.getElementById('card-content');
    const card = document.querySelector('.truth-dare-card');
    
    // Reset card if it's flipped
    if (card.classList.contains('flipped')) {
        card.classList.remove('flipped');
        setTimeout(() => {
            updateTruthDareContent(type);
        }, 300);
    } else {
        updateTruthDareContent(type);
    }
}

function updateTruthDareContent(type) {
    const cardType = document.getElementById('card-type');
    const cardContent = document.getElementById('card-content');
    
    cardType.textContent = type;
    
    if (type === 'Truth') {
        const randomTruth = truthQuestions[Math.floor(Math.random() * truthQuestions.length)];
        cardContent.textContent = randomTruth;
    } else {
        const randomDare = dareQuestions[Math.floor(Math.random() * dareQuestions.length)];
        cardContent.textContent = randomDare;
    }
}

function resetTruthDareCard() {
    const card = document.querySelector('.truth-dare-card');
    if (card.classList.contains('flipped')) {
        card.classList.remove('flipped');
    }
    document.getElementById('card-type').textContent = 'Truth ya Dare Chuno';
    document.getElementById('card-content').textContent = 'Tumhara truth ya dare yahan dikhega...';
}

// Memory Game functions
function initMemoryGame() {
    const board = document.getElementById('memory-board');
    board.innerHTML = '';
    
    // Shuffle the symbols
    const shuffledSymbols = [...memorySymbols].sort(() => Math.random() - 0.5);
    
    // Create the cards
    shuffledSymbols.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card relative h-24 cursor-pointer';
        card.dataset.symbol = symbol;
        card.dataset.index = index;
        
        const front = document.createElement('div');
        front.className = 'memory-front bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-3xl';
        front.textContent = '?';
        
        const back = document.createElement('div');
        back.className = 'memory-back bg-white border-2 border-purple-300 text-4xl';
        back.textContent = symbol;
        
        card.appendChild(front);
        card.appendChild(back);
        board.appendChild(card);
        
        card.addEventListener('click', flipCard);
    });
    
    // Reset game state
    memoryMoves = 0;
    document.getElementById('memory-moves').textContent = memoryMoves;
    document.getElementById('memory-pairs').textContent = '0';
    flippedCards = [];
    matchedPairs = 0;
}

function flipCard() {
    // Prevent flipping if two cards are already flipped or this card is already flipped
    if (flippedCards.length >= 2 || this.classList.contains('flipped') || this.classList.contains('matched')) {
        return;
    }
    
    // Flip the card
    this.classList.add('flipped');
    flippedCards.push(this);
    
    // Check for a match if two cards are flipped
    if (flippedCards.length === 2) {
        memoryMoves++;
        document.getElementById('memory-moves').textContent = memoryMoves;
        
        if (flippedCards[0].dataset.symbol === flippedCards[1].dataset.symbol) {
            // Match found
            flippedCards.forEach(card => {
                card.classList.add('matched');
                card.removeEventListener('click', flipCard);
            });
            flippedCards = [];
            matchedPairs++;
            document.getElementById('memory-pairs').textContent = matchedPairs;
            
            // Check if all pairs are matched
            if (matchedPairs === memorySymbols.length / 2) {
                setTimeout(() => {
                    alert('Badhai ho! Tumne memory game ' + memoryMoves + ' moves mein complete kar liya!');
                    startEmojiRain(['🎉', '🎊', '🎈', '🎁', '✨']);
                }, 500);
            }
        } else {
            // No match, flip cards back
            setTimeout(() => {
                flippedCards.forEach(card => {
                    card.classList.remove('flipped');
                });
                flippedCards = [];
            }, 1000);
        }
    }
}

function resetMemoryGame() {
    initMemoryGame();
}

// Drawing Game functions
function initDrawingGame() {
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas width to match container width
    canvas.width = canvas.offsetWidth;
    
    // Clear canvas
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Set up drawing events
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Touch events for mobile
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);
    
    // Set random prompt
    newDrawingPrompt();
    
    // Clear template
    setDrawingTemplate('none');
}

function startDrawing(e) {
    isDrawing = true;
    
    if (isStampMode) {
        addStamp(e);
    } else {
        draw(e);
    }
}

function draw(e) {
    if (!isDrawing || isStampMode) return;
    
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    
    ctx.lineWidth = currentBrushSize;
    ctx.lineCap = 'round';
    ctx.strokeStyle = currentDrawingColor;
    
    // Get correct coordinates
    let x, y;
    if (e.type.includes('touch')) {
        const rect = canvas.getBoundingClientRect();
        x = e.touches[0].clientX - rect.left;
        y = e.touches[0].clientY - rect.top;
    } else {
        x = e.offsetX;
        y = e.offsetY;
    }
    
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

function stopDrawing() {
    isDrawing = false;
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
}

function handleTouch(e) {
    e.preventDefault();
    if (e.type === 'touchstart') {
        startDrawing(e);
    } else if (e.type === 'touchmove') {
        draw(e);
    }
}

function addStamp(e) {
    if (!currentStamp) return;
    
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    
    // Get correct coordinates
    let x, y;
    if (e.type.includes('touch')) {
        const rect = canvas.getBoundingClientRect();
        x = e.touches[0].clientX - rect.left;
        y = e.touches[0].clientY - rect.top;
    } else {
        x = e.offsetX;
        y = e.offsetY;
    }
    
    // Draw the stamp
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(currentStamp, x, y);
}

function clearDrawing() {
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function newDrawingPrompt() {
    const prompt = drawingPrompts[Math.floor(Math.random() * drawingPrompts.length)];
    document.getElementById('drawing-prompt').textContent = prompt;
}

function saveDrawing() {
    const canvas = document.getElementById('drawing-canvas');
    
    try {
        // Create a temporary link
        const link = document.createElement('a');
        link.download = 'dosti-drawing.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        alert('Drawing save ho gaya! Apne downloads folder mein check karo.');
    } catch (e) {
        alert('Drawing save nahi ho paya. Phirse try karo ya screenshot le lo.');
    }
}

function setDrawingTemplate(template) {
    const templateImg = document.getElementById('drawing-template');
    
    if (template === 'none') {
        templateImg.src = '';
        templateImg.style.display = 'none';
    } else if (template === 'heart') {
        // Create heart SVG
        const svgString = `
        <svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <path d="M200 360C193.333 360 186.667 357.333 180 352C100 282.667 40 223.333 40 160C40 110 80 70 130 70C160 70 190 85 200 110C210 85 240 70 270 70C320 70 360 110 360 160C360 223.333 300 282.667 220 352C213.333 357.333 206.667 360 200 360Z" fill="#FFDDDD"/>
        </svg>`;
        
        const blob = new Blob([svgString], {type: 'image/svg+xml'});
        const url = URL.createObjectURL(blob);
        templateImg.src = url;
        templateImg.style.display = 'block';
    } else if (template === 'frame') {
        // Create frame SVG
        const svgString = `
        <svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="20" width="360" height="360" rx="20" ry="20" stroke="#AAAAAA" stroke-width="2" fill="none" stroke-dasharray="10,5"/>
            <text x="200" y="40" font-family="Arial" font-size="16" text-anchor="middle" fill="#AAAAAA">Dosti Frame</text>
        </svg>`;
        
        const blob = new Blob([svgString], {type: 'image/svg+xml'});
        const url = URL.createObjectURL(blob);
        templateImg.src = url;
        templateImg.style.display = 'block';
    }
}

// Wheel Game functions
function initWheelGame() {
    const wheel = document.getElementById('friendship-wheel');
    wheel.innerHTML = '';
    
    // Create wheel sections
    const colors = ['#FF9A9E', '#FAD0C4', '#FFECD2', '#FCB69F', '#667EEA', '#764BA2', '#A78BFA', '#F472B6'];
    
    wheelChallenges.slice(0, 8).forEach((challenge, index) => {
        const section = document.createElement('div');
        section.className = 'wheel-section';
        section.style.backgroundColor = colors[index % colors.length];
        section.style.transform = `rotate(${index * (360 / 8)}deg)`;
        
        const text = document.createElement('div');
        text.className = 'wheel-text';
        text.textContent = `${index + 1}`;
        text.style.transform = `rotate(${45}deg)`;
        text.style.left = '30px';
        
        section.appendChild(text);
        wheel.appendChild(section);
    });
    
    // Reset result
    document.getElementById('wheel-result').textContent = '';
    document.getElementById('wheel-challenge').classList.remove('active');
}

function spinWheel() {
    if (wheelSpinning) return;
    
    wheelSpinning = true;
    const wheel = document.getElementById('friendship-wheel');
    const resultElement = document.getElementById('wheel-result');
    const challengeElement = document.getElementById('wheel-challenge');
    const challengeTextElement = document.getElementById('wheel-challenge-text');
    
    // Hide previous challenge
    challengeElement.classList.remove('active');
    
    // Clear previous result
    resultElement.textContent = '';
    
    // Random rotation between 2 and 5 full rotations plus a random section
    const rotations = 2 + Math.random() * 3;
    const degrees = rotations * 360 + Math.random() * 360;
    
    // Apply rotation
    wheel.style.transform = `rotate(${degrees}deg)`;
    
    // Calculate which section is selected
    setTimeout(() => {
        const normalizedDegrees = degrees % 360;
        const sectionIndex = Math.floor(normalizedDegrees / (360 / 8));
        const selectedChallenge = wheelChallenges[sectionIndex];
        
        // Show the challenge
        challengeTextElement.textContent = selectedChallenge;
        challengeElement.classList.add('active');
        
        // Update result text
        resultElement.textContent = `Challenge #${sectionIndex + 1}`;
        wheelSpinning = false;
        
        // Celebrate
        startEmojiRain(['🎯', '🎪', '🎭', '🎨', '🎪']);
    }, 3000);
}

// Never Have I Ever functions
function nextNeverEver() {
    const card = document.querySelector('.never-have-i-ever-card');
    const content = document.getElementById('never-content');
    
    // Reset card if it's flipped
    if (card.classList.contains('never-flipped')) {
        card.classList.remove('never-flipped');
        
        // Wait for animation to complete before changing content
        setTimeout(() => {
            const randomStatement = neverEverStatements[Math.floor(Math.random() * neverEverStatements.length)];
            content.textContent = randomStatement;
        }, 300);
    } else {
        const randomStatement = neverEverStatements[Math.floor(Math.random() * neverEverStatements.length)];
        content.textContent = randomStatement;
    }
}

function addCustomNeverEver() {
    const customStatement = prompt("Apna custom 'Never Have I Ever' statement daalo:");
    if (customStatement && customStatement.trim() !== '') {
        neverEverStatements.push(customStatement);
        alert("Tumhara statement game mein add ho gaya hai!");
    }
}

// Celebration function
function celebrate() {
    // Create confetti
    for (let i = 0; i < 100; i++) {
        createConfetti();
    }
    
    // Start emoji rain
    startEmojiRain(['❤️', '🎉', '🎊', '✨', '🎈', '🎁', '🤝', '🌈']);
    
    // Show a celebratory message
    alert('Happy Dosti Day! 🎉 Tumhari dosti ek anmol khazana hai!');
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    // Random position
    const startPositionX = Math.random() * window.innerWidth;
    confetti.style.left = startPositionX + 'px';
    confetti.style.top = '-10px';
    
    // Random color
    const colors = ['#ff9a9e', '#fad0c4', '#ffecd2', '#fcb69f', '#667eea', '#764ba2'];
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Random size
    const size = Math.random() * 10 + 5;
    confetti.style.width = size + 'px';
    confetti.style.height = size + 'px';
    
    // Random rotation
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    // Random animation duration
    const duration = Math.random() * 3 + 2;
    confetti.style.animationDuration = duration + 's';
    
    document.body.appendChild(confetti);
    
    // Remove after animation
    setTimeout(() => {
        confetti.remove();
    }, duration * 1000);
}

function startEmojiRain(emojis) {
    // Create container if it doesn't exist
    let container = document.querySelector('.emoji-rain');
    if (!container) {
        container = document.createElement('div');
        container.className = 'emoji-rain';
        document.body.appendChild(container);
    }
    
    // Create emojis
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.className = 'emoji';
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            
            // Random position
            emoji.style.left = `${Math.random() * 100}%`;
            
            // Random animation duration
            const duration = Math.random() * 3 + 2;
            emoji.style.animationDuration = `${duration}s`;
            
            container.appendChild(emoji);
            
            // Remove after animation
            setTimeout(() => {
                emoji.remove();
            }, duration * 1000);
        }, i * 100);
    }
}

// Setup editable elements
function setupEditableElements() {
    const editables = document.querySelectorAll('.editable');
    editables.forEach(el => {
        el.addEventListener('focus', function() {
            // Store the current text to restore if ESC is pressed
            this.dataset.originalText = this.textContent;
        });
        
        el.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                // Restore original text and blur
                this.textContent = this.dataset.originalText;
                this.blur();
            } else if (e.key === 'Enter' && !e.shiftKey) {
                // Save changes and blur on Enter (without Shift)
                e.preventDefault();
                this.blur();
            }
        });
    });
}