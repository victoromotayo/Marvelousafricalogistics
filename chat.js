let currentIndex = 0;

// Open Chat
function openChat() {
  const chatbotPrompt = document.getElementById("chatbotPrompt");
  const chatbotDialog = document.getElementById("chatbotDialog");

  chatbotPrompt.style.display = "none";
  chatbotDialog.style.display = "flex";
}

// Close Chat
function closeChat() {
  const chatbotPrompt = document.getElementById("chatbotPrompt");
  const chatbotDialog = document.getElementById("chatbotDialog");

  chatbotPrompt.style.display = "flex";
  chatbotDialog.style.display = "none";
}

// Send Message
function sendMessage() {
  const chatInput = document.getElementById("chatInput");
  const chatBody = document.getElementById("chatBody");

  if (chatInput.value.trim() === "") {
    alert("Please enter a message.");
    return;
  }

  // Add User Message
  const userMessage = document.createElement("div");
  userMessage.classList.add("chat-message", "user-message");
  userMessage.textContent = chatInput.value;
  chatBody.appendChild(userMessage);

  // Clear Input
  chatInput.value = "";

  // Show Typing Indicator
  const typingIndicator = document.getElementById("typingIndicator");
  typingIndicator.style.display = "block";

  // Simulate Bot Response
  setTimeout(() => {
    typingIndicator.style.display = "none";

    const botMessage = document.createElement("div");
    botMessage.classList.add("chat-message", "bot-message");

    // Simulate Bot Responses
    const userText = userMessage.textContent.toLowerCase();
    if (userText.includes("hello") || userText.includes("hi")) {
      botMessage.textContent = "Hello! 👋 How can I assist you today?";
    } else if (userText.includes("training")) {
      botMessage.textContent = "We offer certifications in Port Management, Hazardous Materials Handling, and more. Check out our Training Programs!";
    } else if (userText.includes("job")) {
      botMessage.textContent = "We have job openings in logistics, supply chain, and more. Upload your CV to get started! ";
    } else if (userText.includes("contact")) {
      botMessage.textContent = "You can reach us at info@marvelousafrica.com or call +234 123 456 7890.";
    } else {
      botMessage.textContent = "I'm here to help! Feel free to ask me anything.";
    }

    chatBody.appendChild(botMessage);

    // Scroll to Bottom
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 2000);
}

// Send Quick Reply
function sendQuickReply(reply) {
  const chatInput = document.getElementById("chatInput");
  chatInput.value = reply;
  sendMessage();
}

// Handle Enter Key Press
function handleKeyPress(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
}

// Close Chat on Outside Click
document.addEventListener("click", (event) => {
  const chatbotDialog = document.getElementById("chatbotDialog");
  const chatbotPrompt = document.getElementById("chatbotPrompt");

  if (!chatbotDialog.contains(event.target) && !chatbotPrompt.contains(event.target)) {
    closeChat();
  }
});