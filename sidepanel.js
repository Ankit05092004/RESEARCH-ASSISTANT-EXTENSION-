const textarea = document.getElementById("inputText");

// Connect to background
const port = chrome.runtime.connect({ name: "sidepanel" });

// Receive initial text when panel opens
port.onMessage.addListener((msg) => {
  if (msg.type === "INIT_TEXT") {
    textarea.value = msg.text;
  }
});

// Receive live updates when user selects text
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "UPDATE_SIDEPANEL") {
    textarea.value = msg.text;
  }
});

// Buttons
document.getElementById("summarizeBtn").onclick = () => process("summarize");
document.getElementById("suggestBtn").onclick = () => process("suggest");

async function process(operation) {
  const text = textarea.value;

  const res = await fetch("http://localhost:8081/api/research/process", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      content: text,
      operation: operation
    })
  });

  const result = await res.text();
  document.getElementById("output").innerText = result;
}