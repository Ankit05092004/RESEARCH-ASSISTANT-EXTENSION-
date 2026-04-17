let timeout;

document.addEventListener("mouseup", () => {
  clearTimeout(timeout);

  timeout = setTimeout(() => {
    const text = window.getSelection().toString().trim();

    if (text.length > 0) {
      chrome.runtime.sendMessage({
        type: "TEXT_SELECTED",
        text: text
      });
    }
  }, 300);
});