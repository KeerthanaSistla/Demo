const messagesContainer = document.getElementById('chatbot-messages');
const input = document.getElementById('chatbot-input');
const sendBtn = document.getElementById('chatbot-send');

function appendMessage(text, sender) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('message');
  msgDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
  msgDiv.textContent = text;
  messagesContainer.appendChild(msgDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Simple canned responses
function getBotResponse(message) {
  const msg = message.toLowerCase();

  if (msg.includes('hello') || msg.includes('hi')) {
    return "Hello! How can I help you today?";
  }
  if (msg.includes('how are you')) {
    return "I'm just a bot, but I'm doing great!";
  }
  if (msg.includes('bye') || msg.includes('goodbye')) {
    return "Goodbye! Have a nice day!";
  }
  return "Sorry, I didn't understand that. Try asking something else.";
}

function sendMessage() {
  const userText = input.value.trim();
  if (!userText) return;

  appendMessage(userText, 'user');
  input.value = '';

  // Simulate bot thinking delay
  setTimeout(() => {
    const botReply = getBotResponse(userText);
    appendMessage(botReply, 'bot');
  }, 600);
}

sendBtn.addEventListener('click', sendMessage);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});
