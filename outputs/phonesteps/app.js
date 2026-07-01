const lessons = [
  {
    id: "send-photo",
    day: 1,
    title: "How to send a photo in a text",
    category: "Communication",
    summary: "Choose a photo and send it to someone in Messages.",
    intro: "You will practice sharing a picture with a friend or family member.",
    why: "Photos help you stay connected and share small moments without needing a long phone call.",
    steps: [
      "Open the Messages app.",
      "Tap the conversation with the person you want to send the photo to.",
      "Tap the photo button or the plus button near the message box.",
      "Choose the photo you want to send.",
      "Tap the send arrow."
    ],
    practice: "Keep this checklist open, then try sending a photo to yourself or to a trusted family member.",
    simulation: {
      steps: [
        { instruction: "Tap the Messages icon.", target: "messages-app", screen: "home" },
        { instruction: "Tap Maria's conversation.", target: "contact-maria", screen: "messages-list" },
        { instruction: "Tap the photo button.", target: "photo-button", screen: "conversation" },
        { instruction: "Choose a photo.", target: "photo-choice", screen: "photo-picker" },
        { instruction: "Tap the send arrow.", target: "send-button", screen: "ready-to-send" }
      ]
    }
  },
  {
    id: "facetime",
    day: 2,
    title: "How to FaceTime a family member",
    category: "Communication",
    summary: "Start a video call with someone saved in Contacts.",
    intro: "FaceTime lets you see someone while you talk.",
    why: "Video calls can make family conversations feel warmer and easier.",
    steps: [
      "Open the FaceTime app.",
      "Tap New FaceTime.",
      "Type the name or phone number of the person you want to call.",
      "Tap their name when it appears.",
      "Tap FaceTime to start the call."
    ],
    practice: "Ask a family member when they are free, then try a short FaceTime call."
  },
  {
    id: "flashlight",
    day: 3,
    title: "How to use the flashlight",
    category: "Everyday Tools",
    summary: "Turn your phone light on and off quickly.",
    intro: "Your phone can work like a small flashlight.",
    why: "This is helpful when finding keys, reading a label, or walking in a dark room.",
    steps: [
      "Wake your iPhone screen.",
      "Look for the flashlight button on the lock screen.",
      "Press and hold the flashlight button to turn it on.",
      "Press and hold it again to turn it off.",
      "You can also ask Siri, 'Turn on the flashlight.'"
    ],
    practice: "Turn the flashlight on, point it at the floor or a table, then turn it off."
  },
  {
    id: "large-text",
    day: 4,
    title: "How to make text bigger",
    category: "Everyday Tools",
    summary: "Increase text size so your phone is easier to read.",
    intro: "You can make many apps easier to read with one setting.",
    why: "Larger text can reduce eye strain and make buttons easier to understand.",
    steps: [
      "Open Settings.",
      "Tap Display & Brightness.",
      "Tap Text Size.",
      "Drag the slider to make text larger.",
      "Open an app and check if the size feels comfortable."
    ],
    practice: "Try moving the text size slider one step larger, then read a text message."
  },
  {
    id: "maps",
    day: 5,
    title: "How to use Google Maps",
    category: "Getting Around",
    summary: "Search for a place and get directions.",
    intro: "Google Maps can guide you to stores, offices, restaurants, and homes.",
    why: "Maps can help you feel more confident when going somewhere new.",
    steps: [
      "Open Google Maps.",
      "Tap the search bar at the top.",
      "Type the place you want to go.",
      "Tap Directions.",
      "Choose driving, walking, or transit, then tap Start."
    ],
    practice: "Search for a nearby grocery store and look at the route without starting a trip."
  },
  {
    id: "scam-text",
    day: 6,
    title: "How to spot a scam text",
    category: "Safety",
    summary: "Look for warning signs before tapping a link.",
    intro: "Some texts pretend to be banks, delivery companies, or family members.",
    why: "Taking a pause before tapping links can protect your money and private information.",
    steps: [
      "Read the message slowly.",
      "Be careful if it says urgent, final warning, or act now.",
      "Do not tap links from unknown numbers.",
      "Do not share passwords, codes, or banking details by text.",
      "Ask a trusted person if you are unsure."
    ],
    practice: "Look at an old suspicious message and name one warning sign."
  },
  {
    id: "download-app",
    day: 7,
    title: "How to download an app",
    category: "Everyday Tools",
    summary: "Use the App Store to safely install an app.",
    intro: "The App Store is where iPhones get new apps.",
    why: "Knowing how to install apps helps you use services like maps, food delivery, and medical portals.",
    steps: [
      "Open the App Store.",
      "Tap Search.",
      "Type the name of the app.",
      "Check the app name and company before installing.",
      "Tap Get, then follow the sign-in or Face ID step."
    ],
    practice: "Search for a free app you recognize, but stop before tapping Get."
  },
  {
    id: "voice-text",
    day: 8,
    title: "How to use voice-to-text",
    category: "Communication",
    summary: "Speak a message instead of typing it.",
    intro: "Voice-to-text turns your spoken words into written text.",
    why: "This can make texting easier if small keyboards are frustrating.",
    steps: [
      "Open Messages or Notes.",
      "Tap where you would normally type.",
      "Tap the microphone button on the keyboard.",
      "Say your message clearly.",
      "Tap the keyboard button or Done, then check the words before sending."
    ],
    practice: "Open Notes and say, 'I am practicing voice typing today.'"
  },
  {
    id: "create-contact",
    day: 9,
    title: "How to create a contact",
    category: "Communication",
    summary: "Save someone’s phone number for later.",
    intro: "Contacts help your phone remember names, numbers, and email addresses.",
    why: "Saved contacts make calling, texting, and FaceTime easier.",
    steps: [
      "Open Contacts or the Phone app.",
      "Tap Contacts.",
      "Tap the plus button.",
      "Type the person's name and phone number.",
      "Tap Done."
    ],
    practice: "Create a practice contact named Test Contact, then delete it when you are done."
  },
  {
    id: "app-store",
    day: 10,
    title: "How to use the App Store",
    category: "Everyday Tools",
    summary: "Find apps, read ratings, and update apps.",
    intro: "The App Store helps you find trusted apps for your iPhone.",
    why: "Reading names, reviews, and update buttons helps you avoid fake or confusing apps.",
    steps: [
      "Open the App Store.",
      "Tap Search to find an app by name.",
      "Read the app name and developer.",
      "Look at the rating and screenshots.",
      "Tap your profile picture to check for app updates."
    ],
    practice: "Search for Weather and compare two app listings before choosing one."
  },
  {
    id: "uber",
    day: 11,
    title: "How to order an Uber",
    category: "Getting Around",
    summary: "Request a ride and check the car details.",
    intro: "Uber can help you request a ride from your phone.",
    why: "Ride apps can make transportation easier when driving is not available.",
    steps: [
      "Open Uber.",
      "Tap Where to?",
      "Enter the address you want to go to.",
      "Check the pickup location and price.",
      "Confirm the ride only when you are ready."
    ],
    practice: "Open Uber and enter a destination, but do not confirm the ride."
  },
  {
    id: "uber-eats",
    day: 12,
    title: "How to use Uber Eats",
    category: "Shopping & Food",
    summary: "Find food delivery and review the total before ordering.",
    intro: "Uber Eats lets you order meals from nearby restaurants.",
    why: "Food delivery can help on busy days or when leaving home is difficult.",
    steps: [
      "Open Uber Eats.",
      "Search for a restaurant or food type.",
      "Tap an item and read the options.",
      "Check the delivery address and total cost.",
      "Place the order only when everything looks correct."
    ],
    practice: "Browse one restaurant and find the total price before checkout."
  },
  {
    id: "doctor-portal",
    day: 13,
    title: "How to make a doctor appointment online",
    category: "Health",
    summary: "Use a medical app or portal to request a visit.",
    intro: "Many doctor offices use patient portals for appointments.",
    why: "Online scheduling can save a phone call and helps you see available times.",
    steps: [
      "Open your doctor's app or website.",
      "Sign in using your username and password.",
      "Look for Appointments or Schedule a Visit.",
      "Choose the doctor, reason, date, and time.",
      "Review the details before confirming."
    ],
    practice: "Open your portal and find the appointment section without booking anything."
  }
];

const storageKey = "phonesteps-state-v3";
const state = loadState();
let selectedCategory = "All";
let activeLessonId = lessons[0].id;
let previousScreenId = "home-screen";
let activeMode = "watch";
let practiceStepIndex = 0;

const screens = [...document.querySelectorAll(".screen")];
const tabs = [...document.querySelectorAll(".tab")];
const lessonList = document.querySelector("#lesson-list");
const savedList = document.querySelector("#saved-list");
const completedList = document.querySelector("#completed-list");
const categoryFilter = document.querySelector("#category-filter");
const searchInput = document.querySelector("#lesson-search");
const modeTabs = [...document.querySelectorAll(".mode-tab")];
const lessonModes = [...document.querySelectorAll(".lesson-mode")];
const simulatorShell = document.querySelector("#simulator-shell");

function loadState() {
  const fallback = {
    completed: [],
    favorites: [],
    largeText: false,
    reduceMotion: false,
    lastCompletedDate: null
  };

  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(storageKey)) };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function todayLesson() {
  const start = new Date("2026-07-01T00:00:00");
  const now = new Date();
  const dayOffset = Math.max(0, Math.floor((now - start) / 86400000));
  return lessons[dayOffset % lessons.length];
}

function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle("active", screen.id === id));
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.screen === id));
  window.scrollTo({ top: 0, behavior: state.reduceMotion ? "auto" : "smooth" });
}

function setLessonMode(mode) {
  activeMode = mode;
  modeTabs.forEach((button) => button.classList.toggle("active", button.dataset.mode === mode));
  lessonModes.forEach((section) => section.classList.toggle("active", section.id === `${mode}-mode`));

  if (mode === "practice") {
    renderSimulator();
  }
}

function openLesson(id) {
  const lesson = lessons.find((item) => item.id === id) || lessons[0];
  previousScreenId = document.querySelector(".screen.active")?.id || "home-screen";
  activeLessonId = lesson.id;
  activeMode = "watch";
  practiceStepIndex = 0;

  document.querySelector("#lesson-category").textContent = lesson.category;
  document.querySelector("#lesson-title").textContent = lesson.title;
  document.querySelector("#lesson-intro").textContent = lesson.intro;
  document.querySelector("#lesson-why").textContent = lesson.why;
  document.querySelector("#practice-text").textContent = lesson.practice;
  document.querySelector("#favorite-button").textContent = state.favorites.includes(lesson.id) ? "Saved" : "Save";
  document.querySelector("#complete-lesson-button").textContent = state.completed.includes(lesson.id) ? "Done" : "I did it";
  document.querySelector("#complete-lesson-button").classList.toggle("completed", state.completed.includes(lesson.id));
  document.querySelector("#success-note").hidden = !state.completed.includes(lesson.id);
  document.querySelector("#help-note").hidden = true;
  document.querySelector("#watch-text").textContent = lesson.simulation
    ? "Watch the pattern, then practice the same taps on a fake iPhone screen."
    : "Read the short walkthrough, then use the checklist to try it for real.";

  const stepList = document.querySelector("#step-list");
  stepList.innerHTML = "";
  lesson.steps.forEach((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    stepList.append(item);
  });

  renderSimulator();
  setLessonMode("watch");
  showScreen("lesson-screen");
}

function createLessonCard(lesson) {
  const button = document.createElement("button");
  button.className = "lesson-card";
  button.type = "button";
  button.dataset.lessonId = lesson.id;

  const status = state.completed.includes(lesson.id) ? "Completed" : `Day ${lesson.day}`;
  const modeLabel = lesson.simulation ? "Practice" : "Checklist";
  button.innerHTML = `
    <small>${status} - ${modeLabel} - ${lesson.category}</small>
    <strong>${lesson.title}</strong>
    <span>${lesson.summary}</span>
  `;

  button.addEventListener("click", () => openLesson(lesson.id));
  return button;
}

function renderCategories() {
  const categories = ["All", ...new Set(lessons.map((lesson) => lesson.category))];
  categoryFilter.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.className = "filter-chip";
    button.type = "button";
    button.textContent = category;
    button.classList.toggle("active", selectedCategory === category);
    button.addEventListener("click", () => {
      selectedCategory = category;
      renderCategories();
      renderLessonLists();
    });
    categoryFilter.append(button);
  });
}

function filteredLessons() {
  const query = searchInput.value.trim().toLowerCase();
  return lessons.filter((lesson) => {
    const matchesCategory = selectedCategory === "All" || lesson.category === selectedCategory;
    const haystack = `${lesson.title} ${lesson.summary} ${lesson.category} ${lesson.steps.join(" ")}`.toLowerCase();
    return matchesCategory && haystack.includes(query);
  });
}

function renderLessonLists() {
  lessonList.innerHTML = "";
  filteredLessons().forEach((lesson) => lessonList.append(createLessonCard(lesson)));
  if (!lessonList.children.length) {
    lessonList.innerHTML = `<p class="empty-state">No lessons found. Try a simpler search like text, maps, or scam.</p>`;
  }

  savedList.innerHTML = "";
  lessons
    .filter((lesson) => state.favorites.includes(lesson.id))
    .forEach((lesson) => savedList.append(createLessonCard(lesson)));
  if (!savedList.children.length) {
    savedList.innerHTML = `<p class="empty-state">Saved lessons will appear here.</p>`;
  }

  completedList.innerHTML = "";
  lessons
    .filter((lesson) => state.completed.includes(lesson.id))
    .forEach((lesson) => completedList.append(createLessonCard(lesson)));
  if (!completedList.children.length) {
    completedList.innerHTML = `<p class="empty-state">Completed lessons will appear here.</p>`;
  }
}

function renderHome() {
  const lesson = todayLesson();
  document.querySelector("#daily-label").textContent = `Day ${lesson.day} daily skill`;
  document.querySelector("#daily-title").textContent = lesson.title;
  document.querySelector("#daily-summary").textContent = lesson.summary;
  document.querySelector("#start-daily-button").onclick = () => openLesson(lesson.id);
  document.querySelector("#save-daily-button").textContent = state.favorites.includes(lesson.id) ? "Saved" : "Save";
  document.querySelector("#save-daily-button").onclick = () => toggleFavorite(lesson.id);
}

function renderStats() {
  const completedCount = state.completed.length;
  const favoriteCount = state.favorites.length;
  const streak = completedCount > 0 ? Math.min(completedCount, 10) : 0;
  document.querySelector("#complete-count").textContent = completedCount;
  document.querySelector("#favorite-count").textContent = favoriteCount;
  document.querySelector("#streak-count").textContent = streak;
  document.querySelector("#progress-total").textContent = completedCount;
}

function toggleFavorite(id) {
  const favoriteSet = new Set(state.favorites);
  favoriteSet.has(id) ? favoriteSet.delete(id) : favoriteSet.add(id);
  state.favorites = [...favoriteSet];
  saveState();
  renderAll();
  if (document.querySelector("#lesson-screen").classList.contains("active")) {
    document.querySelector("#favorite-button").textContent = state.favorites.includes(activeLessonId) ? "Saved" : "Save";
  }
}

function completeLesson(id) {
  if (!state.completed.includes(id)) {
    state.completed = [...state.completed, id];
    state.lastCompletedDate = new Date().toISOString().slice(0, 10);
    saveState();
  }
  document.querySelector("#complete-lesson-button").textContent = "Done";
  document.querySelector("#complete-lesson-button").classList.add("completed");
  document.querySelector("#success-note").hidden = false;
  document.querySelector("#help-note").hidden = true;
  renderAll();
}

function activeLesson() {
  return lessons.find((lesson) => lesson.id === activeLessonId) || lessons[0];
}

function renderSimulator() {
  const lesson = activeLesson();

  if (!lesson.simulation) {
    document.querySelector("#practice-instruction").textContent =
      "This lesson uses a checklist today. Interactive practice can be added here later.";
    simulatorShell.innerHTML = `
      <div class="simple-practice">
        <strong>Checklist practice</strong>
        <p>Read each step out loud, then tap Try for real when you are ready.</p>
      </div>
    `;
    return;
  }

  const step = lesson.simulation.steps[practiceStepIndex];
  document.querySelector("#practice-instruction").textContent = step.instruction;
  simulatorShell.innerHTML = createSimulationScreen(step.screen, step.target);
  simulatorShell.querySelectorAll("[data-sim-target]").forEach((button) => {
    button.addEventListener("click", () => handleSimulationTap(button.dataset.simTarget));
  });
}

function createSimulationScreen(screen, target) {
  const highlight = (id) => (id === target ? " target" : "");

  if (screen === "home") {
    return `
      <div class="fake-phone">
        <div class="fake-status">9:41</div>
        <div class="fake-home-grid">
          <button class="fake-app${highlight("messages-app")}" data-sim-target="messages-app" type="button">
            <span class="app-icon messages">Msg</span>
            <span>Messages</span>
          </button>
          <button class="fake-app" data-sim-target="wrong" type="button"><span class="app-icon photos">Pic</span><span>Photos</span></button>
          <button class="fake-app" data-sim-target="wrong" type="button"><span class="app-icon phone">Call</span><span>Phone</span></button>
          <button class="fake-app" data-sim-target="wrong" type="button"><span class="app-icon maps">Map</span><span>Maps</span></button>
        </div>
      </div>
    `;
  }

  if (screen === "messages-list") {
    return `
      <div class="fake-phone">
        <div class="fake-status">Messages</div>
        <button class="conversation-row${highlight("contact-maria")}" data-sim-target="contact-maria" type="button">
          <span class="avatar">M</span>
          <span><strong>Maria</strong><small>Can you send the garden photo?</small></span>
        </button>
        <button class="conversation-row" data-sim-target="wrong" type="button">
          <span class="avatar blue">J</span>
          <span><strong>James</strong><small>See you later.</small></span>
        </button>
      </div>
    `;
  }

  if (screen === "conversation") {
    return `
      <div class="fake-phone">
        <div class="fake-status">Maria</div>
        <div class="chat-area">
          <div class="chat-bubble">Can you send the garden photo?</div>
        </div>
        <div class="message-bar">
          <button class="round-tool${highlight("photo-button")}" data-sim-target="photo-button" type="button">Photo</button>
          <span class="message-field">Text Message</span>
        </div>
      </div>
    `;
  }

  if (screen === "photo-picker") {
    return `
      <div class="fake-phone">
        <div class="fake-status">Photos</div>
        <div class="photo-grid">
          <button class="photo-thumb garden${highlight("photo-choice")}" data-sim-target="photo-choice" type="button">Garden</button>
          <button class="photo-thumb meal" data-sim-target="wrong" type="button">Dinner</button>
          <button class="photo-thumb porch" data-sim-target="wrong" type="button">Porch</button>
          <button class="photo-thumb sky" data-sim-target="wrong" type="button">Sky</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="fake-phone">
      <div class="fake-status">Maria</div>
      <div class="chat-area">
        <div class="chat-bubble">Can you send the garden photo?</div>
        <div class="photo-preview">Garden photo ready</div>
      </div>
      <div class="message-bar">
        <span class="message-field">Photo attached</span>
        <button class="send-arrow${highlight("send-button")}" data-sim-target="send-button" type="button">Send</button>
      </div>
    </div>
  `;
}

function handleSimulationTap(target) {
  const lesson = activeLesson();
  const step = lesson.simulation?.steps[practiceStepIndex];
  if (!step) return;

  if (target !== step.target) {
    document.querySelector("#practice-instruction").textContent = "Almost. Try the highlighted item.";
    simulatorShell.classList.add("nudge");
    window.setTimeout(() => simulatorShell.classList.remove("nudge"), 260);
    return;
  }

  if (practiceStepIndex < lesson.simulation.steps.length - 1) {
    practiceStepIndex += 1;
    renderSimulator();
    return;
  }

  document.querySelector("#practice-instruction").textContent = "Nice. You completed the practice. Now try it for real.";
  setLessonMode("real");
}

function applyPreferences() {
  document.body.classList.toggle("large-text", state.largeText);
  document.body.classList.toggle("reduce-motion", state.reduceMotion);
  document.querySelector("#large-text-toggle").checked = state.largeText;
  document.querySelector("#motion-toggle").checked = state.reduceMotion;
}

function renderAll() {
  renderHome();
  renderStats();
  renderCategories();
  renderLessonLists();
  applyPreferences();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showScreen(tab.dataset.screen));
});

document.querySelector("#back-button").addEventListener("click", () => showScreen(previousScreenId));
document.querySelector("#favorite-button").addEventListener("click", () => toggleFavorite(activeLessonId));
document.querySelector("#complete-lesson-button").addEventListener("click", () => completeLesson(activeLessonId));
document.querySelector("#need-help-button").addEventListener("click", () => {
  document.querySelector("#success-note").hidden = true;
  document.querySelector("#help-note").hidden = false;
  if (!state.favorites.includes(activeLessonId)) {
    toggleFavorite(activeLessonId);
  }
});
document.querySelector("#watch-next-button").addEventListener("click", () => setLessonMode("practice"));
document.querySelector("#practice-reset-button").addEventListener("click", () => {
  practiceStepIndex = 0;
  renderSimulator();
});
document.querySelector("#practice-skip-button").addEventListener("click", () => {
  const lesson = activeLesson();
  if (lesson.simulation && practiceStepIndex < lesson.simulation.steps.length - 1) {
    practiceStepIndex += 1;
    renderSimulator();
  } else {
    setLessonMode("real");
  }
});
modeTabs.forEach((button) => {
  button.addEventListener("click", () => setLessonMode(button.dataset.mode));
});
document.querySelector("#text-size-button").addEventListener("click", () => {
  state.largeText = !state.largeText;
  saveState();
  renderAll();
});
document.querySelector("#large-text-toggle").addEventListener("change", (event) => {
  state.largeText = event.target.checked;
  saveState();
  applyPreferences();
});
document.querySelector("#motion-toggle").addEventListener("change", (event) => {
  state.reduceMotion = event.target.checked;
  saveState();
  applyPreferences();
});
document.querySelector("#random-lesson-button").addEventListener("click", () => {
  const lesson = lessons[Math.floor(Math.random() * lessons.length)];
  openLesson(lesson.id);
});
document.querySelectorAll(".practice-tile").forEach((button) => {
  button.addEventListener("click", () => openLesson(button.dataset.lessonId));
});
searchInput.addEventListener("input", renderLessonLists);

renderAll();
