🧠 Research Assistant Chrome Extension

An AI-powered Chrome Extension that helps users summarize content and discover related topics instantly from selected text on any webpage.

🚀 Features
✨ Select any text from a webpage (e.g., Gmail)
📄 Automatically captures selected text in a side panel
🧾 Generate concise summaries
🔍 Get related topic suggestions
⚡ Real-time processing using AI (Gemini API)
🧩 Clean and interactive Chrome Side Panel UI
🏗️ Tech Stack

Frontend (Extension)

JavaScript (Manifest V3)
Chrome Extension APIs (Content Script, Service Worker, Side Panel)
HTML + CSS

Backend

Java + Spring Boot
WebClient (for API calls)

AI Integration

Google Gemini API
🔄 How It Works
User selects text on any webpage
Content script captures the selected text
Text is sent to the side panel via background service worker
User clicks:
Summarize → generates a short summary
Suggest → provides related topics
Backend (Spring Boot) processes request
Gemini API returns AI-generated response
Result is displayed in the side panel
