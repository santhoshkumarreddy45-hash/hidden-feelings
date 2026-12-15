
// HIDDEN FEELINGS - INTERACTIONS

// 1. MOOD RESPONSES

const moodMessages = {
  sad: "It's okay to feel sad. You don't have to pretend to be happy every day. Be gentle with yourself. ❤️",
  lonely: "Even when you feel alone, your feelings matter. You deserve people who listen and understand you. 🌙",
  confused: "You don't need to figure everything out today. Take one small step at a time. ✨",
  hopeful: "Hold on to that little hope. Beautiful things can begin with tiny steps. 💜"
};

document.querySelectorAll(".mood-card").forEach(card => {
  card.addEventListener("click", () => {
    const mood = card.dataset.mood;
    const message = moodMessages[mood];

    if (message) {
      addMessage(message, "bot");
      document.querySelector(".ai-section").scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});


// 2. CHAT COMPANION - DEMO RESPONSES

const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const messages = document.getElementById("messages");

function addMessage(text, type) {
  const bubble = document.createElement("div");
  bubble.className = "bubble " + type;
  bubble.textContent = text;
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

function getReply(text) {
  const msg = text.toLowerCase();

  if (msg.includes("sad") || msg.includes("cry")) {
    return "I'm sorry things feel heavy right now. It's okay to let your feelings out. I'm here to listen. 💜";
  }

  if (msg.includes("lonely") || msg.includes("alone")) {
    return "Feeling lonely can be difficult. You deserve care, connection and understanding. 🌙";
  }

  if (msg.includes("love") || msg.includes("miss")) {
    return "Some feelings are difficult to express. Give yourself time to understand what your heart wants. ❤️";
  }

  if (msg.includes("happy") || msg.includes("good")) {
    return "That makes me happy to hear! Hold on to this beautiful moment. ✨";
  }

  if (msg.includes("advice") || msg.includes("help")) {
    return "Take a breath. Tell me what happened, one small part at a time. You don't need perfect words.";
  }

  return "Thank you for sharing that with me. Your feelings matter. Would you like to tell me a little more? 💜";
}

chatForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const text = chatInput.value.trim();

  if (!text) return;

  addMessage(text, "user");
  chatInput.value = "";

  setTimeout(() => {
    addMessage(getReply(text), "bot");
  }, 500);
});


// 3. SUGGESTION BUTTONS

document.querySelectorAll(".suggestions button").forEach(button => {
  button.addEventListener("click", () => {
    chatInput.value = button.textContent;
    chatForm.requestSubmit();
  });
});


// 4. SECRET CODE PAGES

const secretPages = {
  "MOON2026": {
    title: "Under the Moon 🌙",
    message: "Somewhere between silence and dreams, there are feelings waiting to be understood."
  },

  "HEART2026": {
    title: "A Letter to the Heart ❤️",
    message: "You deserve a love that feels safe, honest and peaceful. Never forget your worth."
  },

  "STARS2026": {
    title: "Written in the Stars ✨",
    message: "Even the darkest nights cannot hide every star. Keep believing in better days."
  },

  "SECRET2026": {
    title: "Your Secret Garden 💜",
    message: "This little corner belongs to your dreams, memories and unspoken feelings."
  }
};

const secretForm = document.getElementById("secret-form");
const secretInput = document.getElementById("secret-code");
const secretResult = document.getElementById("secret-result");
const privateContent = document.getElementById("private-content");

secretForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const code = secretInput.value.trim().toUpperCase();
  const page = secretPages[code];

  privateContent.hidden = true;
  privateContent.replaceChildren();

  if (page) {
    secretResult.textContent = "✨ Secret unlocked!";

    const heading = document.createElement("h2");
    heading.textContent = page.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = page.message;

    privateContent.append(heading, paragraph);
    privateContent.hidden = false;

  } else {
    secretResult.textContent =
      "That code doesn't open a page. Try another secret code. 🌙";
  }
});


// END OF HIDDEN FEELINGS
