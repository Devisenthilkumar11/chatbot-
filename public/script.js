function sendMessage() {
  let input = document.getElementById("user-input");
  let message = input.value.trim();
  if (message === "") return;

  // show user message
  addMessage("user", message);

  // bot reply after a short delay
  setTimeout(() => {
    let reply = getBotReply(message);
    addMessage("bot", reply);
  }, 500);

  input.value = "";
}

function addMessage(sender, text) {
  let chatBox = document.getElementById("chat-box");
  let msg = document.createElement("div");
  msg.className = "message " + sender;
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(message) {
  message = message.toLowerCase();

  if (message.includes("hi") || message.includes("hello")) {
    return "Hello! How can I help you today?";
  } else if (message.includes("time")) {
    return "The current time is " + new Date().toLocaleTimeString();
  } else if (message.includes("date")) {
    return "Today's date is " + new Date().toLocaleDateString();
  } else if (message.includes("bye")) {
    return "Goodbye! Have a nice day.";
  } else {
    return "Sorry, I don’t understand. Try asking about time, date, or say hello!";
  }
}
