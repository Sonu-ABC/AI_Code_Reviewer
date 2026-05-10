# AI Code Reviewer 🚀

![Live Demo](https://img.shields.io/badge/Live%20Demo-Click%20Here-success?style=for-the-badge&logo=vercel)

**Live Application:** [https://ai-code-reviewer-blond-kappa.vercel.app/](https://ai-code-reviewer-blond-kappa.vercel.app/)

An intelligent, AI-powered application that acts as your personal Senior Code Reviewer. Simply paste your code, and receive instant, comprehensive feedback on code quality, best practices, performance bottlenecks, and security vulnerabilities.

---

## ✨ Features

- **Instant Code Analysis:** Get real-time feedback on your code snippets.
- **Smart Syntax Highlighting:** Integrated `react-simple-code-editor` and `prismjs` for a smooth, IDE-like typing experience.
- **Markdown Formatting:** AI reviews are beautifully formatted with `react-markdown` and `rehype-highlight` for easy reading.
- **Actionable Feedback:** Identifies issues and provides a recommended "Fixed Code" snippet.
- **Modern UI:** Split-pane design separating your raw code from the AI's review.

## 🛠️ Tech Stack

**Frontend:**
- React (Vite)
- Axios (for API requests)
- PrismJS & React Simple Code Editor (for code input)
- React Markdown (for rendering AI output)

**Backend:**
- Node.js & Express
- Google Gemini API (`@google/genai`)
- CORS & Dotenv

---

## 💻 Local Installation

To run this project on your local machine:

### 1. Clone the repository
```bash
git clone https://github.com/Sonu-ABC/AI_Code_Reviewer.git
cd AI_Code_Reviewer
```

### 2. Setup the Backend
```bash
cd Backend
npm install
```
- Create a `.env` file inside the `Backend` folder.
- Add your Google Gemini API key:
  ```env
  GEMINI_API_KEY=your_api_key_here
  PORT=3000
  ```
- Start the server:
  ```bash
  npm run dev
  # or
  npm start
  ```

### 3. Setup the Frontend
Open a new terminal window:
```bash
cd Frontend
npm install
```
- Create a `.env` file inside the `Frontend` folder.
- Add the local backend URL:
  ```env
  VITE_API_URL=http://localhost:3000
  ```
- Start the frontend development server:
  ```bash
  npm run dev
  ```

---

## 🚀 Deployment

- The **Frontend** is deployed on Vercel.
- The **Backend** is deployed on Render.

*Note: Because the backend is hosted on Render's free tier, the first request after a period of inactivity may take up to 50 seconds to respond as the server "wakes up".*
