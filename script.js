const STORAGE_KEY = "grade2-voice-spelling-progress-v2";
const SESSION_WORD_COUNT = 30;
const DIFFICULTY_COUNTS = { easy: 9, medium: 9, hard: 12 };
const SESSION_BUCKET_TARGETS = {
  easy: { weak: 4, new: 3, mastered: 2 },
  medium: { weak: 4, new: 3, mastered: 2 },
  hard: { weak: 7, new: 3, mastered: 2 }
};
const DIFFICULTY_ORDER = ["easy", "medium", "hard"];
const SCORE_VALUES = { easy: 10, medium: 15, hard: 20 };

const easyWords = [
  "apple", "bag", "ball", "barn", "bear", "bed", "bell", "bird", "boat", "book",
  "boot", "box", "bread", "broom", "brush", "cake", "cap", "car", "chair", "cheese",
  "clock", "cloud", "coat", "corn", "cow", "crab", "cup", "deer", "desk", "dish",
  "door", "drum", "duck", "farm", "feet", "fish", "flag", "flower", "fork", "fox",
  "frog", "fruit", "game", "gate", "glove", "goat", "grape", "grass", "hand", "hat",
  "hill", "home", "horse", "house", "juice", "kite", "lake", "leaf", "leg", "lime",
  "lion", "mail", "map", "milk", "moon", "nest", "nose", "orange", "owl", "park",
  "peach", "pear", "pen", "pig", "pizza", "plant", "plate", "pond", "rabbit", "rain",
  "ring", "road", "rock", "rope", "rose", "seed", "sheep", "shirt", "shoe", "shop"
];

const mediumWords = [
  "basket", "blanket", "cactus", "camera", "candle", "carrot", "castle", "cherry", "chicken", "closet",
  "cookie", "corner", "dolphin", "donkey", "feather", "garden", "guitar", "hammer", "helmet", "island",
  "jacket", "kitten", "ladder", "lantern", "magnet", "market", "muffin", "napkin", "noodle", "parrot",
  "peanut", "picnic", "pillow", "pocket", "pumpkin", "ribbon", "saddle", "school", "shadow", "shampoo",
  "silver", "spider", "spring", "squirrel", "subway", "sunset", "tablet", "teacher", "ticket", "tunnel",
  "turkey", "walnut", "window", "winter", "zipper", "anchor", "beaver", "button", "cannon", "carpet",
  "circus", "crayon", "dragon", "engine", "farmer", "finger", "forest", "garlic", "glasses", "goblin",
  "golden", "igloo", "jungle", "locker", "marble", "mirror", "monkey", "number", "pepper", "planet",
  "rocket", "sailor", "bucket", "dentist", "orchard", "postage", "thimble", "toaster", "tractor", "teacup"
];

const hardWords = [
  "airplane", "alphabet", "backpack", "baseball", "bathroom", "birthday", "butterfly", "cafeteria", "calendar", "caterpillar",
  "diamond", "dinosaur", "elephant", "envelope", "firefighter", "football", "furniture", "hamburger", "helicopter", "hospital",
  "jellyfish", "kangaroo", "keyboard", "ladybug", "lighthouse", "marigold", "mountain", "necklace", "notebook", "octopus",
  "pancake", "playground", "popcorn", "princess", "question", "rainbow", "sandwich", "seashell", "skeleton", "snowflake",
  "spaceship", "strawberry", "sunshine", "telescope", "umbrella", "waterfall", "watermelon", "windmill", "worksheet", "adventure",
  "aquarium", "armchair", "astronaut", "backyard", "barnyard", "basement", "basketball", "blueberry", "breakfast", "campfire",
  "classroom", "cupboard", "daylight", "doorbell", "dragonfly", "earmuffs", "earthworm", "eggplant", "everyone", "farmhouse",
  "flashlight", "friendship", "grasshopper", "headphones", "holiday", "homework", "laptop", "laundry", "meadow", "motorboat",
  "newspaper", "nighttime", "paintbrush", "pineapple", "playhouse", "railroad", "raincoat", "recess", "sailboat", "scarecrow",
  "schoolbus", "sidewalk", "snowman", "something", "suitcase", "sunflower", "superhero", "teapot", "teaspoon", "treehouse",
  "triangle", "vacation", "vegetable", "whisper", "wildflower", "wonderful", "afternoon", "alligator", "babysitter", "barbecue",
  "beautiful", "bedspread", "bookshelf", "bracelet", "cinnamon", "clubhouse", "colorful", "crackers", "cupcake", "trombone"
];

const animalWords = new Set([
  "bear", "bird", "cow", "crab", "deer", "duck", "fish", "fox", "frog", "goat",
  "horse", "lion", "owl", "rabbit", "sheep", "chicken", "dolphin", "donkey", "kitten", "parrot",
  "spider", "squirrel", "turkey", "beaver", "monkey", "elephant", "jellyfish", "kangaroo", "ladybug", "caterpillar",
  "dragonfly", "earthworm", "grasshopper", "alligator"
]);
const foodWords = new Set([
  "apple", "bread", "cake", "cheese", "corn", "fruit", "grape", "juice", "lime", "milk",
  "orange", "peach", "pear", "pizza", "carrot", "cherry", "cookie", "muffin", "noodle",
  "peanut", "walnut", "garlic", "pepper", "hamburger", "pancake", "popcorn", "strawberry", "watermelon",
  "blueberry", "breakfast", "eggplant", "pineapple", "vegetable", "barbecue", "crackers", "cupcake", "cinnamon"
]);
const placeWords = new Set([
  "barn", "farm", "home", "house", "park", "shop", "castle", "closet", "corner", "garden",
  "island", "market", "picnic", "school", "subway", "tunnel", "circus", "forest", "jungle", "orchard",
  "cafeteria", "hospital", "playground", "aquarium", "backyard", "barnyard", "basement", "classroom", "farmhouse", "meadow",
  "playhouse", "sidewalk", "treehouse", "clubhouse"
]);
const natureWords = new Set([
  "cloud", "flower", "grass", "hill", "lake", "leaf", "moon", "nest", "pond", "rain",
  "rock", "rose", "seed", "cactus", "feather", "shadow", "spring", "sunset", "forest", "planet",
  "diamond", "lighthouse", "mountain", "rainbow", "seashell", "snowflake", "sunshine", "waterfall", "marigold", "campfire",
  "daylight", "meadow", "nighttime", "sunflower", "wildflower"
]);
const clothingWords = new Set([
  "boot", "cap", "coat", "glove", "hat", "shirt", "shoe", "blanket", "helmet", "jacket", "zipper", "earmuffs"
]);
const schoolWords = new Set([
  "book", "desk", "map", "pen", "camera", "magnet", "school", "tablet", "ticket", "crayon",
  "number", "keyboard", "notebook", "worksheet", "alphabet", "classroom", "homework", "laptop", "newspaper"
]);
const bodyWords = new Set(["feet", "hand", "leg", "nose", "finger"]);
const vehicleWords = new Set([
  "boat", "car", "kite", "rocket", "airplane", "helicopter", "spaceship", "tractor", "motorboat", "railroad", "sailboat", "schoolbus"
]);
const personWords = new Set([
  "teacher", "farmer", "sailor", "princess", "firefighter", "astronaut", "babysitter", "dentist", "superhero"
]);
const ideaWords = new Set([
  "game", "golden", "postage", "adventure", "everyone", "friendship", "holiday", "homework", "question",
  "recess", "vacation", "whisper", "wonderful", "afternoon", "beautiful", "colorful", "something"
]);

const scoreValue = document.getElementById("scoreValue");
const attemptsValue = document.getElementById("attemptsValue");
const correctValue = document.getElementById("correctValue");
const roundValue = document.getElementById("roundValue");
const difficultyValue = document.getElementById("difficultyValue");
const spellingInput = document.getElementById("spellingInput");
const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");
const hearAgainBtn = document.getElementById("hearAgainBtn");
const progressBtn = document.getElementById("progressBtn");
const resetBtn = document.getElementById("resetBtn");
const closeDashboardBtn = document.getElementById("closeDashboardBtn");
const dashboardBackdrop = document.getElementById("dashboardBackdrop");
const dashboardModal = document.getElementById("dashboardModal");
const messageBox = document.getElementById("messageBox");
const detailsPanel = document.getElementById("detailsPanel");
const correctWord = document.getElementById("correctWord");
const meaningText = document.getElementById("meaningText");
const sentenceText = document.getElementById("sentenceText");
const remainingValue = document.getElementById("remainingValue");
const streakValue = document.getElementById("streakValue");
const accuracyValue = document.getElementById("accuracyValue");
const dashMastered = document.getElementById("dashMastered");
const dashRemaining = document.getElementById("dashRemaining");
const dashAccuracy = document.getElementById("dashAccuracy");
const dashStreak = document.getElementById("dashStreak");
const dashDifficulty = document.getElementById("dashDifficulty");
const dashSessionStatus = document.getElementById("dashSessionStatus");
const weakWordsList = document.getElementById("weakWordsList");
const confettiCanvas = document.getElementById("confettiCanvas");

let availableVoice = null;
let confettiParticles = [];
let confettiAnimationId = null;

const masterPool = buildMasterPool();
const masterPoolMap = Object.fromEntries(masterPool.map((entry) => [entry.word, entry]));
validateMasterPool();

let appState = loadState();

function buildMasterPool() {
  return [
    ...easyWords.map((word) => makeWordEntry(word, "easy")),
    ...mediumWords.map((word) => makeWordEntry(word, "medium")),
    ...hardWords.map((word) => makeWordEntry(word, "hard"))
  ];
}

function makeWordEntry(word, difficulty) {
  const category = getCategory(word);
  return {
    word,
    meaning: getMeaning(category),
    sentence: getSentence(category, word),
    difficulty
  };
}

function getCategory(word) {
  if (animalWords.has(word)) return "animal";
  if (foodWords.has(word)) return "food";
  if (placeWords.has(word)) return "place";
  if (natureWords.has(word)) return "nature";
  if (clothingWords.has(word)) return "clothing";
  if (schoolWords.has(word)) return "school";
  if (bodyWords.has(word)) return "body";
  if (vehicleWords.has(word)) return "vehicle";
  if (personWords.has(word)) return "person";
  if (ideaWords.has(word)) return "idea";
  return "object";
}

function getMeaning(category) {
  const meanings = {
    animal: "an animal",
    food: "something people can eat or drink",
    place: "a place people can visit or use",
    nature: "something from nature or outdoors",
    clothing: "something people can wear",
    school: "something used for reading, writing, or learning",
    body: "a part of the body",
    vehicle: "something that helps people move",
    person: "a person with a job or role",
    idea: "a word about a time, activity, or idea",
    object: "an everyday thing people can use or see"
  };
  return meanings[category];
}

function getSentence(category, word) {
  const lower = word.toLowerCase();
  const upper = capitalize(word);
  const sentences = {
    animal: `${upper} can be seen in stories or in nature.`,
    food: `We shared ${lower} during snack time.`,
    place: `We went to the ${lower} today.`,
    nature: `We saw ${lower} outside today.`,
    clothing: `I put on ${lower} before going out.`,
    school: `We used ${lower} in class today.`,
    body: `I moved my ${lower} while I played.`,
    vehicle: `${upper} can help people travel from place to place.`,
    person: `The ${lower} helped us during the day.`,
    idea: `We talked about ${lower} in class today.`,
    object: `I noticed ${lower} during the day.`
  };
  return sentences[category];
}

function validateMasterPool() {
  const easyCount = masterPool.filter((entry) => entry.difficulty === "easy").length;
  const mediumCount = masterPool.filter((entry) => entry.difficulty === "medium").length;
  const hardCount = masterPool.filter((entry) => entry.difficulty === "hard").length;

  if (masterPool.length !== 300 || easyCount !== 90 || mediumCount !== 90 || hardCount !== 120) {
    throw new Error("Master pool must contain exactly 300 words.");
  }

  if (new Set(masterPool.map((entry) => entry.word)).size !== 300) {
    throw new Error("Master pool words must be unique.");
  }
}

function createEmptyDifficultyStats() {
  return {
    easy: { attempts: 0, correct: 0 },
    medium: { attempts: 0, correct: 0 },
    hard: { attempts: 0, correct: 0 }
  };
}

function buildInitialState() {
  return {
    difficultyLevel: "easy",
    bank: ensureBank({}),
    session: createFreshSession()
  };
}

function createFreshSession() {
  return {
    sessionWords: [],
    newQueues: { easy: [], medium: [], hard: [] },
    reviewMap: {},
    completedWords: {},
    currentWord: "",
    currentRound: 0,
    score: 0,
    totalAttempts: 0,
    correctAnswers: 0,
    streak: 0,
    difficultyLevel: "easy",
    difficultyStats: createEmptyDifficultyStats(),
    hasCheckedCurrentWord: false,
    isComplete: false
  };
}

function ensureBank(partialBank) {
  const bank = {};
  masterPool.forEach((entry) => {
    const saved = partialBank[entry.word] || {};
    bank[entry.word] = {
      attempts: Number.isInteger(saved.attempts) ? saved.attempts : 0,
      correct: Number.isInteger(saved.correct) ? saved.correct : 0,
      mastery: Boolean(saved.mastery)
    };
  });
  return bank;
}

function normalizeSession(savedSession) {
  const fallback = createFreshSession();
  if (!savedSession || typeof savedSession !== "object") return fallback;

  return {
    ...fallback,
    ...savedSession,
    newQueues: {
      easy: Array.isArray(savedSession.newQueues?.easy) ? savedSession.newQueues.easy : [],
      medium: Array.isArray(savedSession.newQueues?.medium) ? savedSession.newQueues.medium : [],
      hard: Array.isArray(savedSession.newQueues?.hard) ? savedSession.newQueues.hard : []
    },
    reviewMap: savedSession.reviewMap && typeof savedSession.reviewMap === "object" ? savedSession.reviewMap : {},
    completedWords: savedSession.completedWords && typeof savedSession.completedWords === "object" ? savedSession.completedWords : {},
    difficultyStats: savedSession.difficultyStats || createEmptyDifficultyStats(),
    difficultyLevel: DIFFICULTY_ORDER.includes(savedSession.difficultyLevel) ? savedSession.difficultyLevel : "easy"
  };
}

function loadState() {
  const fallback = buildInitialState();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return fallback;
    return {
      ...fallback,
      ...saved,
      difficultyLevel: DIFFICULTY_ORDER.includes(saved.difficultyLevel) ? saved.difficultyLevel : "easy",
      bank: ensureBank(saved.bank || {}),
      session: normalizeSession(saved.session)
    };
  } catch (error) {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function shuffle(list) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function getAccuracy(correct, attempts) {
  if (!attempts) return 0;
  return Math.round((correct / attempts) * 100);
}

function getGlobalStats() {
  return masterPool.reduce(
    (stats, entry) => {
      const data = appState.bank[entry.word];
      stats.attempts += data.attempts;
      stats.correct += data.correct;
      stats.mastered += data.mastery ? 1 : 0;
      return stats;
    },
    { attempts: 0, correct: 0, mastered: 0 }
  );
}

function getWeakWords() {
  return masterPool
    .map((entry) => {
      const data = appState.bank[entry.word];
      const accuracy = data.attempts ? data.correct / data.attempts : 0;
      return {
        word: entry.word,
        attempts: data.attempts,
        misses: data.attempts - data.correct,
        accuracy,
        mastery: data.mastery
      };
    })
    .filter((entry) => entry.attempts > 0 && !entry.mastery)
    .sort((a, b) => {
      if (b.misses !== a.misses) return b.misses - a.misses;
      return a.accuracy - b.accuracy;
    })
    .slice(0, 8);
}

function classifyWord(word) {
  const data = appState.bank[word];
  if (data.mastery) return "mastered";
  if (data.attempts === 0) return "new";
  return "weak";
}

function takeRandomWords(source, amount, pickedSet) {
  const results = [];
  shuffle(source).forEach((word) => {
    if (results.length >= amount || pickedSet.has(word)) return;
    pickedSet.add(word);
    results.push(word);
  });
  return results;
}

function selectWordsForDifficulty(difficulty) {
  const pool = masterPool.filter((entry) => entry.difficulty === difficulty).map((entry) => entry.word);
  const buckets = {
    weak: pool.filter((word) => classifyWord(word) === "weak"),
    new: pool.filter((word) => classifyWord(word) === "new"),
    mastered: pool.filter((word) => classifyWord(word) === "mastered")
  };

  const selected = [];
  const pickedSet = new Set();
  const targets = SESSION_BUCKET_TARGETS[difficulty];

  selected.push(...takeRandomWords(buckets.weak, targets.weak, pickedSet));
  selected.push(...takeRandomWords(buckets.new, targets.new, pickedSet));
  selected.push(...takeRandomWords(buckets.mastered, targets.mastered, pickedSet));

  shuffle([...buckets.weak, ...buckets.new, ...buckets.mastered]).forEach((word) => {
    if (selected.length >= DIFFICULTY_COUNTS[difficulty] || pickedSet.has(word)) return;
    pickedSet.add(word);
    selected.push(word);
  });

  return shuffle(selected).slice(0, DIFFICULTY_COUNTS[difficulty]);
}

function startNewSession() {
  const selectedEasy = selectWordsForDifficulty("easy");
  const selectedMedium = selectWordsForDifficulty("medium");
  const selectedHard = selectWordsForDifficulty("hard");
  const session = createFreshSession();

  session.sessionWords = shuffle([...selectedEasy, ...selectedMedium, ...selectedHard]);
  session.newQueues = {
    easy: shuffle(selectedEasy),
    medium: shuffle(selectedMedium),
    hard: shuffle(selectedHard)
  };
  session.difficultyLevel = appState.difficultyLevel;

  appState.session = session;
  chooseNextWord();
}

function reviewWordsReady() {
  return Object.entries(appState.session.reviewMap)
    .filter(([, dueRound]) => dueRound <= appState.session.currentRound)
    .map(([word]) => word)
    .filter((word) => !appState.session.completedWords[word]);
}

function getEarliestReviewWord() {
  const pending = Object.entries(appState.session.reviewMap)
    .filter(([word]) => !appState.session.completedWords[word])
    .sort((a, b) => a[1] - b[1]);
  return pending.length ? pending[0][0] : "";
}

function getDifficultyAccuracy(difficulty) {
  const stats = appState.session.difficultyStats[difficulty];
  return stats.attempts ? stats.correct / stats.attempts : 0;
}

function allWordsCompletedForDifficulty(difficulty) {
  return appState.session.sessionWords
    .filter((word) => masterPoolMap[word].difficulty === difficulty)
    .every((word) => Boolean(appState.session.completedWords[word]));
}

function recalculateDifficultyLevel() {
  const level = appState.session.difficultyLevel;
  const easyAccuracy = getDifficultyAccuracy("easy");
  const mediumAccuracy = getDifficultyAccuracy("medium");
  const hardAccuracy = getDifficultyAccuracy("hard");
  let nextLevel = level;

  if (level === "easy") {
    if (easyAccuracy >= 0.8 && allWordsCompletedForDifficulty("easy")) nextLevel = "medium";
  } else if (level === "medium") {
    if (mediumAccuracy <= 0.5) nextLevel = "easy";
    else if (mediumAccuracy >= 0.8 && allWordsCompletedForDifficulty("medium")) nextLevel = "hard";
  } else if (level === "hard" && hardAccuracy <= 0.5) {
    nextLevel = "medium";
  }

  appState.session.difficultyLevel = nextLevel;
  appState.difficultyLevel = nextLevel;
}

function getPreferredDifficultyOrder() {
  const level = appState.session.difficultyLevel;
  if (level === "easy") return ["easy", "medium", "hard"];
  if (level === "medium") return ["medium", "easy", "hard"];
  return ["hard", "medium", "easy"];
}

function chooseNextNewWord() {
  const order = getPreferredDifficultyOrder();
  for (const difficulty of order) {
    const queue = appState.session.newQueues[difficulty];
    while (queue.length) {
      const candidate = queue.shift();
      if (!appState.session.completedWords[candidate]) return candidate;
    }
  }
  return "";
}

function isSessionComplete() {
  return appState.session.sessionWords.length === SESSION_WORD_COUNT &&
    appState.session.sessionWords.every((word) => appState.session.completedWords[word]) &&
    reviewWordsReady().length === 0;
}

function getCurrentWordEntry() {
  return masterPoolMap[appState.session.currentWord];
}

function setMessage(type, title, body) {
  messageBox.className = `message-box message-${type}`;
  messageBox.innerHTML = `
    <p class="message-title">${title}</p>
    <p class="message-body">${body}</p>
  `;
}

function showDetails(wordData) {
  detailsPanel.hidden = false;
  correctWord.textContent = wordData.word;
  meaningText.textContent = wordData.meaning;
  sentenceText.textContent = wordData.sentence;
}

function chooseSimpleVoice() {
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  return (
    voices.find((voice) => /en-(us|gb|ph|au|ca)/i.test(voice.lang) && /google us english|microsoft david|alex|daniel/i.test(voice.name)) ||
    voices.find((voice) => /en-(us|gb|ph|au|ca)/i.test(voice.lang)) ||
    voices.find((voice) => /^en/i.test(voice.lang)) ||
    voices[0]
  );
}

function speakCurrentWord() {
  const wordEntry = getCurrentWordEntry();
  if (!wordEntry) return;

  if (!("speechSynthesis" in window)) {
    setMessage("error", "Voice not ready", "This browser does not support speech.");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(wordEntry.word);
  availableVoice = availableVoice || chooseSimpleVoice();

  if (availableVoice) {
    utterance.voice = availableVoice;
    utterance.lang = availableVoice.lang;
  } else {
    utterance.lang = "en-US";
  }

  utterance.rate = 0.72;
  utterance.pitch = 1;
  utterance.volume = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function playTone(isCorrect) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gainNode = context.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(context.destination);
  oscillator.type = isCorrect ? "triangle" : "sawtooth";
  oscillator.frequency.setValueAtTime(isCorrect ? 660 : 220, context.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(isCorrect ? 880 : 150, context.currentTime + 0.2);
  gainNode.gain.setValueAtTime(0.001, context.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.14, context.currentTime + 0.02);
  gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.24);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.26);
  oscillator.addEventListener("ended", () => context.close());
}

function resizeConfettiCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

function launchConfetti() {
  resizeConfettiCanvas();
  const context = confettiCanvas.getContext("2d");
  const colors = ["#ff7a59", "#ffcf33", "#38c7a3", "#5b7cff", "#ff5ca8"];

  confettiParticles = Array.from({ length: 110 }, () => ({
    x: confettiCanvas.width / 2 + (Math.random() - 0.5) * 120,
    y: confettiCanvas.height * 0.24,
    size: 6 + Math.random() * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 8,
    vy: Math.random() * -6 - 2,
    gravity: 0.14 + Math.random() * 0.06,
    rotation: Math.random() * Math.PI,
    rotationSpeed: (Math.random() - 0.5) * 0.28
  }));

  if (confettiAnimationId) cancelAnimationFrame(confettiAnimationId);

  const render = () => {
    context.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += particle.gravity;
      particle.rotation += particle.rotationSpeed;

      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.fillStyle = particle.color;
      context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.7);
      context.restore();
    });

    confettiParticles = confettiParticles.filter((particle) => particle.y < confettiCanvas.height + 30);
    if (confettiParticles.length) {
      confettiAnimationId = requestAnimationFrame(render);
    } else {
      context.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      confettiAnimationId = null;
    }
  };

  render();
}

function updateWordBank(word, isCorrect) {
  const data = appState.bank[word];
  data.attempts += 1;
  if (isCorrect) {
    data.correct += 1;
    if (data.correct >= 3) data.mastery = true;
  }
}

function updateSessionStats(wordEntry, isCorrect) {
  appState.session.totalAttempts += 1;
  appState.session.difficultyStats[wordEntry.difficulty].attempts += 1;

  if (isCorrect) {
    appState.session.correctAnswers += 1;
    appState.session.score += SCORE_VALUES[wordEntry.difficulty];
    appState.session.streak += 1;
    appState.session.completedWords[wordEntry.word] = true;
    appState.session.difficultyStats[wordEntry.difficulty].correct += 1;
    delete appState.session.reviewMap[wordEntry.word];
  } else {
    appState.session.streak = 0;
    appState.session.reviewMap[wordEntry.word] = appState.session.currentRound + randomInt(2, 4);
  }
}

function updateUi() {
  const globalStats = getGlobalStats();
  const sessionAccuracy = getAccuracy(appState.session.correctAnswers, appState.session.totalAttempts);
  const remaining = appState.session.sessionWords.length
    ? appState.session.sessionWords.filter((word) => !appState.session.completedWords[word]).length
    : SESSION_WORD_COUNT;

  scoreValue.textContent = String(appState.session.score);
  attemptsValue.textContent = String(appState.session.totalAttempts);
  correctValue.textContent = String(appState.session.correctAnswers);
  roundValue.textContent = String(appState.session.currentRound);
  difficultyValue.textContent = capitalize(appState.session.difficultyLevel);
  remainingValue.textContent = String(remaining);
  streakValue.textContent = String(appState.session.streak);
  accuracyValue.textContent = `${sessionAccuracy}%`;

  dashMastered.textContent = String(globalStats.mastered);
  dashRemaining.textContent = String(masterPool.length - globalStats.mastered);
  dashAccuracy.textContent = `${getAccuracy(globalStats.correct, globalStats.attempts)}%`;
  dashStreak.textContent = String(appState.session.streak);
  dashDifficulty.textContent = capitalize(appState.session.difficultyLevel);
  dashSessionStatus.textContent = appState.session.isComplete ? "Complete" : "In progress";

  const weakWords = getWeakWords();
  weakWordsList.innerHTML = weakWords.length
    ? weakWords
        .map((entry) => `<li>${capitalize(entry.word)} · ${Math.round(entry.accuracy * 100)}% accuracy · ${entry.attempts} tries</li>`)
        .join("")
    : "<li>No weak words right now. Great job!</li>";
}

function chooseNextWord() {
  recalculateDifficultyLevel();

  if (isSessionComplete()) {
    appState.session.currentWord = "";
    appState.session.isComplete = true;
    appState.session.hasCheckedCurrentWord = true;
    detailsPanel.hidden = true;
    spellingInput.value = "";
    spellingInput.disabled = true;
    checkBtn.disabled = true;
    nextBtn.textContent = "Start New Session";
    setMessage("success", "Session Complete 🎉", "Every session word was answered correctly at least once. Tap Next Word to begin a fresh session.");
    updateUi();
    saveState();
    return;
  }

  const readyReviews = shuffle(reviewWordsReady());
  const nextWord = readyReviews[0] || chooseNextNewWord() || getEarliestReviewWord();
  if (!nextWord) return;

  appState.session.currentWord = nextWord;
  appState.session.currentRound += 1;
  appState.session.hasCheckedCurrentWord = false;
  appState.session.isComplete = false;
  nextBtn.textContent = "Next Word";
  spellingInput.disabled = false;
  checkBtn.disabled = false;
  spellingInput.value = "";
  spellingInput.focus();
  detailsPanel.hidden = true;
  setMessage("neutral", "Listen closely!", "Type the word you hear, then tap Check Answer.");
  updateUi();
  saveState();
  speakCurrentWord();
}

function checkAnswer() {
  if (appState.session.isComplete) {
    setMessage("success", "Session Complete 🎉", "Tap Next Word to start a new session.");
    return;
  }

  const guess = spellingInput.value.trim().toLowerCase();
  const wordEntry = getCurrentWordEntry();
  if (!guess) {
    setMessage("error", "Type a word first!", "Listen again and type your best spelling guess.");
    spellingInput.focus();
    return;
  }
  if (!wordEntry) return;
  if (appState.session.hasCheckedCurrentWord) {
    setMessage("neutral", "Next step", "Tap Next Word for another spelling challenge.");
    return;
  }

  const isCorrect = guess === wordEntry.word.toLowerCase();
  appState.session.hasCheckedCurrentWord = true;
  updateWordBank(wordEntry.word, isCorrect);
  updateSessionStats(wordEntry, isCorrect);
  recalculateDifficultyLevel();

  if (isCorrect) {
    setMessage("success", "Great job! 🎉", `"${wordEntry.word}" is spelled correctly.`);
    playTone(true);
    launchConfetti();
  } else {
    setMessage("error", "Try again! 💪", `The correct spelling is "${wordEntry.word}". This word will come back again soon.`);
    playTone(false);
  }

  showDetails(wordEntry);

  if (isSessionComplete()) {
    appState.session.isComplete = true;
    nextBtn.textContent = "Start New Session";
    spellingInput.disabled = true;
    checkBtn.disabled = true;
    setMessage("success", "Session Complete 🎉", "Every session word was answered correctly at least once. Tap Next Word to begin a new set.");
  }

  updateUi();
  saveState();
}

function handleNextWord() {
  if (appState.session.isComplete) {
    startNewSession();
    return;
  }
  if (!appState.session.hasCheckedCurrentWord) {
    setMessage("neutral", "Try this one first!", "Check your answer before moving to the next word.");
    return;
  }
  chooseNextWord();
}

function openDashboard() {
  updateUi();
  dashboardModal.hidden = false;
}

function closeDashboard() {
  dashboardModal.hidden = true;
}

function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  appState = buildInitialState();
  detailsPanel.hidden = true;
  spellingInput.disabled = false;
  checkBtn.disabled = false;
  nextBtn.textContent = "Next Word";
  updateUi();
  startNewSession();
}

function initVoice() {
  if (!("speechSynthesis" in window)) return;
  availableVoice = chooseSimpleVoice();
  window.speechSynthesis.onvoiceschanged = () => {
    availableVoice = chooseSimpleVoice();
  };
}

function init() {
  initVoice();
  resizeConfettiCanvas();

  if (!appState.session.sessionWords.length) {
    startNewSession();
    return;
  }

  if (!appState.session.currentWord && !appState.session.isComplete) {
    chooseNextWord();
    return;
  }

  if (appState.session.isComplete) {
    setMessage("success", "Session Complete 🎉", "Tap Next Word to begin a new session.");
    nextBtn.textContent = "Start New Session";
    spellingInput.disabled = true;
    checkBtn.disabled = true;
  } else {
    setMessage("neutral", "Welcome back!", "Your saved session is ready.");
    setTimeout(() => {
      speakCurrentWord();
    }, 350);
  }

  updateUi();
}

checkBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", handleNextWord);
hearAgainBtn.addEventListener("click", speakCurrentWord);
progressBtn.addEventListener("click", openDashboard);
closeDashboardBtn.addEventListener("click", closeDashboard);
dashboardBackdrop.addEventListener("click", closeDashboard);
resetBtn.addEventListener("click", resetProgress);
window.addEventListener("resize", resizeConfettiCanvas);
spellingInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkAnswer();
});

init();
