import { clientes } from "./db.js";

const form = document.getElementById("form");
const input = document.getElementById("texto");
const chat = document.getElementById("chat");

// 🎙️ Function to speak aloud
function hablar(text) {
  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = "en-US"; // English voice
  speechSynthesis.speak(msg);
}

// Add messages to chat
function agregarMensaje(text, type = "bot") {
  const div = document.createElement("div");
  div.classList.add("mensaje", type);
  div.innerHTML = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight; // autoscroll
}

// Show typing animation...
function mostrarEscribiendo(callback) {
  const cont = document.createElement("div");
  cont.classList.add("mensaje", "bot");
  cont.innerHTML = `<span class="typing"></span><span class="typing"></span><span class="typing"></span>`;
  chat.appendChild(cont);
  chat.scrollTop = chat.scrollHeight;

  setTimeout(() => {
    cont.remove();
    callback();
  }, 1200);
}

// Form event
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  // User message
  agregarMensaje(text, "user");

  // Search in DB
  const query = text.toLowerCase();
  const cliente = clientes.find(c =>
    c.empresa.toLowerCase().includes(query) ||
    c.account.toLowerCase().includes(query)
  );

  // Simulate typing...
  mostrarEscribiendo(() => {
    let responseText;
    if (cliente) {
      responseText = `I found the account manager: ${cliente.account}. Extension ${cliente.extension}.`;
      agregarMensaje(`✅ I found the account manager: <b>${cliente.account}</b><br>📞 Extension: <b>${cliente.extension}</b>`);
    } else {
      responseText = "I couldn't identify your account manager. I will connect you to the help desk.";
      agregarMensaje("⚠️ I couldn't find your account manager.<br>👉 I will connect you to the help desk.");
    }
    // Speak aloud
    hablar(responseText);
  });

  input.value = "";
});

// Initial bot message
window.addEventListener("DOMContentLoaded", () => {
  agregarMensaje("👋 Hello, I am the assistant. What is your company name or account manager?");
  hablar("Hello, I am the assistant. What is your company name or account manager?");
});

