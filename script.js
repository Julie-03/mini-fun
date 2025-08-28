// Calculator
function calculate() {
    const input = document.getElementById('calc-input').value;
    const resultEl = document.getElementById('calc-result');
    const container = document.getElementById('calc-result-container');
    
    try {
        // Basic validation for security
        if (/[a-zA-Z;{}]/.test(input)) {
            throw new Error('Invalid characters');
        }
        
        const result = eval(input);
        resultEl.textContent = `Result: ${result}`;
        container.classList.add('highlight');
        
        setTimeout(() => {
            container.classList.remove('highlight');
        }, 1000);
    } catch (e) {
        resultEl.textContent = 'Please enter a valid expression (e.g., 5+3*2)';
        container.classList.add('highlight');
        
        setTimeout(() => {
            container.classList.remove('highlight');
        }, 1000);
    }
}

// Allow Enter key for calculator
document.getElementById('calc-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculate();
    }
});

// Dice Roller
function rollDice() {
    const diceResult = document.getElementById('dice-result');
    const diceEmoji = document.getElementById('dice-emoji');
    const container = document.getElementById('dice-result-container');
    
    // Add rolling animation
    diceEmoji.classList.add('rolling');
    diceResult.textContent = 'Rolling...';
    
    setTimeout(() => {
        const dice = Math.floor(Math.random() * 6) + 1;
        
        // Remove rolling animation
        diceEmoji.classList.remove('rolling');
        
        // Update dice emoji based on result
        const diceEmojis = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
        diceEmoji.textContent = diceEmojis[dice - 1];
        
        diceResult.textContent = `You rolled: ${dice}`;
        container.classList.add('highlight');
        
        setTimeout(() => {
            container.classList.remove('highlight');
        }, 1000);
    }, 700);
}

// Random Quote Generator
const quotes = [
    "Be yourself; everyone else is already taken. - Oscar Wilde",
    "Do one thing every day that scares you. - Eleanor Roosevelt",
    "Happiness is not something ready made. It comes from your own actions. - Dalai Lama",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
    "Life is short, smile while you still have teeth. - Unknown",
    "Dream big and dare to fail. - Norman Vaughan",
    "Keep it simple, keep it smart. - Unknown",
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Innovation distinguishes between a leader and a follower. - Steve Jobs",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt"
];

function newQuote() {
    const quoteEl = document.getElementById('quote-result');
    const container = document.getElementById('quote-result-container');
    
    // Fade out effect
    container.style.opacity = 0.5;
    
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteEl.textContent = quotes[randomIndex];
        
        // Fade in effect
        container.style.opacity = 1;
        container.classList.add('highlight');
        
        setTimeout(() => {
            container.classList.remove('highlight');
        }, 1000);
    }, 300);
}