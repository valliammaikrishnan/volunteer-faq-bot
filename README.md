# Volunteer Info FAQ Bot (Demo Project)

A small chat-based FAQ assistant built to practice using the Claude API for a real-world nonprofit use case: helping volunteers get quick answers about shifts, requirements, and sign-up without emailing a staff member.

**This is a demo project.** "Elm & Fifth Community Garden" is a fictional organization created for this project — it is not affiliated with any real garden or nonprofit.

## What it does

- Shows a small set of common volunteer questions as quick-tap buttons
- Also accepts free-typed questions
- Sends the question, along with the garden's FAQ facts, to the Claude API
- Displays Claude's answer in a simple chat interface

The goal was to show that a question like *"is Saturday morning still open?"* and *"when can I come by?"* can both be answered correctly, even though they're phrased completely differently — something a plain keyword search or static FAQ page can't do.

## Stack

- HTML
- CSS (vanilla, no framework)
- JavaScript (vanilla, no framework)
- [Claude API](https://docs.claude.com) for the question-answering logic

No backend server or real database — this is a static site (HTML/CSS/JS) that calls the Claude API directly from the browser.

## Important: live answers need an API key you provide

This demo calls `https://api.anthropic.com/v1/messages` directly from the browser, but intentionally **does not include an API key** in the code — putting a real key in front-end code is a security risk, since anyone viewing the page source (or this repo) could copy and misuse it.

That means:
- **Inside Claude's own chat interface** (e.g. as a Claude artifact), the request is authenticated automatically and you'll get real, live Claude answers.
- **Run standalone** (opened locally, or hosted on GitHub Pages), the API call has no credentials and will fail. When that happens, the bot automatically falls back to a small set of **offline demo answers** — clearly labeled as such — so the page still works and demonstrates the intended behavior, instead of just showing an error.

A production version of this would need a lightweight backend (e.g. a serverless function) to hold the API key securely and act as a go-between, so the key is never exposed in the browser.

## How it works (short version)

1. The FAQ facts for the garden (shift times, what to bring, sign-up steps, etc.) are stored as a block of text and sent to Claude as a `system` prompt.
2. When a user asks a question, it's sent to the Claude API along with those facts.
3. Claude answers using only the provided facts, and the answer is displayed in the chat window.
4. If the API call fails for any reason (most commonly: no API key, since this is a static demo with none included), the bot instead matches the question against a small offline keyword list and shows a pre-written answer, clearly marked `(Offline demo mode...)` so it's never mistaken for a live response.

## Files

- `index.html` — page structure and markup
- `styles.css` — all styling
- `script.js` — chat logic and the Claude API call

## Running it

Open `index.html` in a browser (just double-click it, or use a simple local server). No build step or install required — it's plain HTML/CSS/JS with no dependencies.

## What I'd improve

- Connect it to a real organization's actual FAQ content
- Give non-technical staff a way to update the facts without editing code (e.g., a simple form or spreadsheet-backed source)
- Add a small backend to hold the API key securely, so live Claude answers work outside of Claude's own interface too (see "Important" section above)
- Add logging for unanswered questions so a human could follow up on gaps in the FAQ
- Originally built the quick-question buttons as styled `<div>` elements instead of semantic `<button>` elements, which meant they weren't keyboard-accessible. Caught this during review and fixed it.
- Originally, a failed API call just showed a generic "something went wrong" error with no explanation. Replaced this with the offline fallback described above, so the demo still works — and fails gracefully — for anyone running it outside Claude's interface.

## Status

Built as a learning/practice project, not a production tool.
