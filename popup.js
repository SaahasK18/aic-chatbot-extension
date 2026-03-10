const messagesEl = document.getElementById("messages");
const form = document.getElementById("chatForm");
const input = document.getElementById("text");
const sendBtn = document.getElementById("sendBtn");
const typingEl = document.getElementById("typing");
const clearBtn = document.getElementById("clearBtn");

function nowTime() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function addMessage(role, text) {
  const wrap = document.createElement("div");
  wrap.className = "msg " + (role === "user" ? "me" : "bot");

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  wrap.appendChild(bubble);

  // optional timestamp for user messages
  if (role === "user") {
    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = nowTime();
    bubble.appendChild(meta);
  }

  messagesEl.appendChild(wrap);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function setTyping(on) {
  typingEl.classList.toggle("hidden", !on);
  if (on) messagesEl.scrollTop = messagesEl.scrollHeight;
}

function fakeBotReply(userText) {
  // Replace this later with your backend call
  const reply =
    userText.length < 8
      ? "Got it. Want to tell me a bit more?"
      : `You said: "${userText}".\n\n(Next: I’ll connect this to a real LLM.)`;

  setTyping(true);
  setTimeout(() => {
    setTyping(false);
    addMessage("assistant", reply);
  }, 650);
}

function clearChat() {
  messagesEl.innerHTML = "";
  setTyping(false);
  input.focus();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addMessage("user", text);
  input.value = "";
  fakeBotReply(text);
});

clearBtn.addEventListener("click", clearChat);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") clearChat();
  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
    // ⌘ Enter / Ctrl Enter sends even if input is focused
    e.preventDefault();
    form.requestSubmit();
  }
});

// welcome message
addMessage("assistant", "Hey — I’m ready. Ask me anything.");
input.focus();
