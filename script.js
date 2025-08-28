// Would You Rather questions
const wouldYouRatherQuestions = [
    "Would you rather have the ability to fly OR be invisible?",
    "Would you rather eat pizza for every meal OR never eat pizza again?",
    "Would you rather have fingers as long as legs OR legs as short as fingers?",
    "Would you rather always have to sing instead of speak OR dance everywhere you go?",
    "Would you rather have a rewind button for your life OR a pause button?",
    "Would you rather be able to read minds OR predict the future?",
    "Would you rather have unlimited money OR unlimited time?",
    "Would you rather live in a world without music OR without colors?",
    "Would you rather always be 10 minutes late OR 20 minutes early?",
    "Would you rather have the ability to talk to animals OR speak all human languages?",
    "Would you rather have super strength OR super speed?",
    "Would you rather never be able to use the internet again OR never be able to watch TV/movies again?",
    "Would you rather be famous but poor OR rich but unknown?",
    "Would you rather have a personal chef OR a personal driver?",
    "Would you rather live underwater OR in space?",
    "Would you rather have a photographic memory OR be able to forget anything you want?"
];

// Truth questions
const truthQuestions = [
    "What's the most embarrassing thing you've ever done in public?",
    "Who was your first crush and how old were you?",
    "What's the weirdest food combination you actually enjoy?",
    "If you could only wear one color for the rest of your life, what would it be?",
    "What's the most childish thing you still do?",
    "What's your most irrational fear?",
    "If you had to eat one food for the rest of your life, what would it be?",
    "What's the worst haircut you've ever had?",
    "What's something you've never told your parents?",
    "If you could be any animal, what would you be and why?",
    "What's the most trouble you've ever gotten into?",
    "What's your guilty pleasure TV show or movie?"
];

// Dare challenges
const dareQuestions = [
    "Do your best impression of a chicken for 30 seconds!",
    "Sing 'Happy Birthday' in a funny voice!",
    "Do 10 jumping jacks while saying the alphabet backwards!",
    "Try to lick your elbow (spoiler: it's impossible for most people)!",
    "Do your best robot dance for 20 seconds!",
    "Speak in an accent for the next 5 minutes!",
    "Do your best animal impression and let others guess what it is!",
    "Try to juggle 3 small objects for 30 seconds!",
    "Do a silly walk across the room!",
    "Pretend to be a news reporter and give a weather report!",
    "Do your best superhero pose and hold it for 10 seconds!",
    "Sing the last song you heard but replace every other word with 'banana'!"
];

// Random challenges
const randomChallenges = [
    "🎯 Take a photo making the silliest face possible!",
    "🎭 Act out your favorite movie scene without words!",
    "🎵 Create a 30-second song about the last thing you ate!",
    "🤸 Do a weird dance move and teach it to someone!",
    "🎨 Draw your dream vacation using only your non-dominant hand!",
    "📱 Text someone a random compliment right now!",
    "🎪 Balance something on your head for 60 seconds!",
    "🎲 Make up a story using the last 3 things you touched!",
    "🎊 Give someone the most creative handshake you can think of!",
    "🎈 Try to make someone laugh without saying a word!"
];

// Silly name components
const sillyAdjectives = [
    "Giggly", "Bouncy", "Sparkly", "Wiggly", "Fluffy", "Dizzy", "Bubbly", "Silly",
    "Wobbly", "Fuzzy", "Jiggly", "Squishy", "Peppy", "Zany", "Quirky", "Goofy"
];

const sillyNouns = [
    "Pancake", "Buttercup", "Noodle", "Pickle", "Marshmallow", "Cupcake", "Muffin",
    "Cookie", "Banana", "Pumpkin", "Jellybean", "Sprinkles", "Waffle", "Unicorn", "Rainbow"
];

// Moods with emojis
const moods = [
    { mood: "Absolutely Fantastic", emoji: "🌟", color: "#FFD700" },
    { mood: "Super Energetic", emoji: "⚡", color: "#FF6B35" },
    { mood: "Chill & Relaxed", emoji: "😎", color: "#4ECDC4" },
    { mood: "Feeling Creative", emoji: "🎨", color: "#FF6B9D" },
    { mood: "Adventure Ready", emoji: "🚀", color: "#6C5CE7" },
    { mood: "Wonderfully Weird", emoji: "🦄", color: "#A29BFE" },
    { mood: "Happy & Giggly", emoji: "😄", color: "#FD79A8" },
    { mood: "Mysteriously Cool", emoji: "🕶️", color: "#2D3436" },
    { mood: "Absolutely Radiant", emoji: "✨", color: "#FDCB6E" },
    { mood: "Ready to Party", emoji: "🎉", color: "#E17055" }
];

function generateWouldYouRather() {
    const container = document.getElementById('wyr-result-container');
    const randomQuestion = wouldYouRatherQuestions[Math.floor(Math.random() * wouldYouRatherQuestions.length)];
    
    container.innerHTML = `<p class="question-text">${randomQuestion}</p>`;
    container.classList.add('highlight');
    
    setTimeout(() => {
        container.classList.remove('highlight');
    }, 1000);
}

function generateTruthOrDare() {
    const selectElement = document.getElementById('tod-type');
    const type = selectElement.value;
    const container = document.getElementById('tod-result-container');
    let result;
    
    console.log('Selected type:', type); // Debug log
    
    if (type === 'random') {
        const isTrue = Math.random() < 0.5;
        if (isTrue) {
            result = truthQuestions[Math.floor(Math.random() * truthQuestions.length)];
        } else {
            result = dareQuestions[Math.floor(Math.random() * dareQuestions.length)];
        }
    } else if (type === 'truth') {
        result = truthQuestions[Math.floor(Math.random() * truthQuestions.length)];
    } else if (type === 'dare') {
        result = dareQuestions[Math.floor(Math.random() * dareQuestions.length)];
    }
    
    container.innerHTML = `<p class="dare-text">${result}</p>`;
    container.classList.add('highlight', 'pulse');
    
    setTimeout(() => {
        container.classList.remove('highlight', 'pulse');
    }, 1000);
}

function generateSillyName() {
    const nameInput = document.getElementById('real-name');
    const realName = nameInput.value.trim();
    const container = document.getElementById('name-result-container');
    
    console.log('Input value:', realName); // Debug log
    
    if (!realName) {
        container.innerHTML = '<p>Please enter your name first!</p>';
        container.classList.add('shake');
        setTimeout(() => container.classList.remove('shake'), 500);
        nameInput.focus(); // Focus back on input
        return;
    }
    
    const adjective = sillyAdjectives[Math.floor(Math.random() * sillyAdjectives.length)];
    const noun = sillyNouns[Math.floor(Math.random() * sillyNouns.length)];
    const sillyName = `${adjective} ${noun}`;
    
    container.innerHTML = `
        <div class="big-emoji">🎭</div>
        <p><strong>${realName}</strong> is now...</p>
        <p class="question-text">${sillyName}!</p>
    `;
    container.classList.add('highlight');
    
    setTimeout(() => {
        container.classList.remove('highlight');
    }, 1000);
}

function generateChallenge() {
    const container = document.getElementById('challenge-result-container');
    const challenge = randomChallenges[Math.floor(Math.random() * randomChallenges.length)];
    
    container.innerHTML = `<p class="dare-text">${challenge}</p>`;
    container.classList.add('highlight', 'pulse');
    
    setTimeout(() => {
        container.classList.remove('highlight', 'pulse');
    }, 1000);
}

function detectMood() {
    const container = document.getElementById('mood-result-container');
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    
    // Show loading first
    container.innerHTML = '<p>🔮 Reading your vibe...</p>';
    container.style.backgroundColor = 'rgba(255, 107, 157, 0.1)';
    
    setTimeout(() => {
        container.innerHTML = `
            <div class="big-emoji">${randomMood.emoji}</div>
            <p class="question-text">You're feeling ${randomMood.mood}!</p>
        `;
        container.style.backgroundColor = randomMood.color + '20';
        container.classList.add('highlight');
        
        setTimeout(() => {
            container.classList.remove('highlight');
        }, 1000);
    }, 1500);
}

// Add some keyboard shortcuts for fun
document.addEventListener('keydown', function(e) {
    if (e.key === ' ' && e.target === document.body) {
        e.preventDefault();
        generateWouldYouRather();
    }
});

// Allow Enter key for name input
document.getElementById('real-name').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        generateSillyName();
    }
});

// Initialize with a fun mood detection
window.addEventListener('load', function() {
    setTimeout(() => {
        detectMood();
    }, 1000);
});