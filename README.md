# ResearchMate 🔍

### AI-Powered Research Assistant

ResearchMate is an AI-powered research assistant that helps users explore research questions, discover relevant information, and organize findings into structured reports.

## 🚀 Problem Statement

Research often involves searching multiple websites, comparing information, and manually organizing findings. This process can be time-consuming and difficult to manage.

ResearchMate simplifies this process by bringing AI-powered research and web search together in one interface.

## ✨ Features

- **AI-Powered Research:** Generate structured research findings from user queries.
- **Web Search:** Discover additional relevant web results.
- **Research Sources:** Access source links associated with research findings.
- **Latest News:** Display separate news results when returned by the search API.
- **Research History:** Revisit previous research reports.
- **Copy Report:** Copy research findings for future use.
- **Download Report:** Download reports as text files.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Python, FastAPI |
| Research API | You.com Research API |
| Search API | You.com Search API |
| Data Exchange | JSON |
| Version Control | Git, GitHub |

## 🏗️ Architecture

ResearchMate follows a frontend-backend architecture:

1. Users enter a research question through the React interface.
2. The frontend sends the query to the FastAPI backend.
3. The backend communicates with You.com Research and Search APIs.
4. The backend returns research findings and search results.
5. The frontend displays the results in an organized report.

## ⚙️ Setup and Installation

### Prerequisites

- Python
- Node.js and npm
- A You.com API key

### 1. Clone the repository

```bash
git clone https://github.com/ManaviSharma27/ResearchMate.git
cd ResearchMate
```

### 2. Set up the backend

```bash
cd backend
pip install fastapi uvicorn requests python-dotenv
```

Create a `.env` file inside the backend folder:

```env
YDC_API_KEY=your_api_key_here
```

Start the backend:

```bash
python -m uvicorn app:app --reload
```

Backend address: `http://127.0.0.1:8000`

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend address shown in your terminal (usually `http://localhost:5173`).

## 🔐 Security

- API keys are stored in environment variables.
- The `.env` file is excluded through `.gitignore`.
- Never publish API keys in the repository.

## 🎯 Project Goal

ResearchMate aims to make information exploration more accessible, organized, and efficient by combining research generation, web search, and report management in one application.

---

**Built for Hack the Flame 2.0.**