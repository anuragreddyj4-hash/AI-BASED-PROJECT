// Simple rule-based "AI" response engine.
// Matches keywords in the user's mood input to give tailored advice,
// simulating how a basic AI assistant responds to natural language input.

const responses = [
  { keywords: ["stress", "stressed", "anxious", "anxiety", "overwhelmed"],
    reply: "Take a slow breath in for 4 seconds, hold for 4, and out for 4. Break your task into one small next step instead of the whole mountain." },
  { keywords: ["tired", "sleepy", "exhausted", "fatigue"],
    reply: "Your body is asking for rest. Even a 10-minute break away from the screen can reset your focus — hydrate and stretch." },
  { keywords: ["happy", "excited", "great", "good", "awesome"],
    reply: "Love that energy! Ride this momentum — it's a great time to start something you've been putting off." },
  { keywords: ["sad", "down", "low", "upset"],
    reply: "It's okay to not be okay. Do one small kind thing for yourself today — a walk, music, or reaching out to a friend." },
  { keywords: ["angry", "frustrated", "mad", "annoyed"],
    reply: "Frustration often means you care about the outcome. Step away for 5 minutes before responding to anything." },
  { keywords: ["confused", "lost", "stuck"],
    reply: "When stuck, explain the problem out loud to yourself or write it down — it often reveals the next step." },
  { keywords: ["motivated", "focused", "productive"],
    reply: "Great headspace to be in — tackle your hardest task first while your focus is fresh." }
];

const fallback = "I hear you. Whatever you're feeling right now is valid — take a moment, breathe, and be kind to yourself.";

const input = document.getElementById("moodInput");
const button = document.getElementById("askBtn");
const box = document.getElementById("response");

function getAdvice(text) {
  const lower = text.toLowerCase();
  for (const entry of responses) {
    if (entry.keywords.some(k => lower.includes(k))) {
      return entry.reply;
    }
  }
  return fallback;
}

function handleAsk() {
  const text = input.value.trim();
  if (!text) {
    box.innerHTML = '<span class="placeholder">Please type how you\'re feeling first.</span>';
    return;
  }
  const advice = getAdvice(text);
  box.textContent = advice;
}

button.addEventListener("click", handleAsk);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleAsk();
});
