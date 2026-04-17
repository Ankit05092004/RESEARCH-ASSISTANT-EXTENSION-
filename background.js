let latestText = "";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "TEXT_SELECTED") {
    latestText = message.text;

    // send to side panel if open
    chrome.runtime.sendMessage({
      type: "UPDATE_SIDEPANEL",
      text: latestText
    });
  }
});

// When side panel opens, send last selected text
chrome.runtime.onConnect.addListener((port) => {
  if (port.name === "sidepanel") {
    port.postMessage({
      type: "INIT_TEXT",
      text: latestText
    });
  }
});

// open side panel on extension click
chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
});