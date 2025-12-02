# Course Helper AI Agent

A simple Node.js + Express project where an AI agent helps students with course questions.

## Features

- Simple chat interface in the browser
- Backend uses OpenAI API (chat completions)
- Designed as a friendly AI tutor for students

## Requirements

- Node.js 18+
- An OpenAI API key

## Setup

1. **Unzip the project** and open the folder in your editor.

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your `.env` file:

   - Duplicate `.env.example` and rename to `.env`
   - Put your real OpenAI API key:

   ```env
   OPENAI_API_KEY=sk-xxxxx
   PORT=3000
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open your browser:

   - Go to: http://localhost:3000
   - Ask any course-related question (like programming, maths, BCA subjects etc.)

## Folder Structure

- `server.js` - Express backend and AI agent logic
- `public/index.html` - Frontend chat UI
- `public/style.css` - Basic styling
- `public/script.js` - Handles chat and API calls

You can customize the **system prompt** inside `server.js` to make the agent specific to your college, branch, or subject.
