📘 CipherSQL Studio

A Full-Stack SQL Learning & Query Execution Platform
CipherSQL Studio is a full-stack web application designed to help users practice SQL queries based on predefined assignments. It includes sample datasets, live SQL execution, hints powered by AI, and a clean UI with filters and difficulty labels.

🚀 Features

🔹 Frontend
Modern UI using React + Vite
Assignment listing with:
Difficulty tags: Easy / Medium / Hard
Search and filters
Clean card-based layout
SQL Editor with syntax highlighting
Live results table
Hint generator (AI-powered)
Responsive design

🔹 Backend
Built using Node.js + Express
SQL execution using PostgreSQL
MongoDB for assignment storage
LLM-based Hint Generator
Proper sanitization for preventing SQL injection
Clean folder structure (controllers, routes, services, config)

🗂 Tech Stack
Frontend
React
Vite
SCSS
Axios
Backend
Node.js
Express
PostgreSQL
MongoDB (Mongoose)
OpenAI API (Hints)

📁 Project Structure
cipher-sql-studio/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── models/
│   │   ├── utils/
│   │   ├── seed/
│   ├── package.json
│   └── .env (NOT INCLUDED)
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   ├── styles/
│   ├── package.json
│   ├── .env (NOT INCLUDED)
│
└── README.md


⚙️ Environment Variables
Backend .env

MONGO_URL=mongodb://localhost:27017/cipher-sql

PG_HOST=localhost

PG_PORT=5432

PG_USER=postgres

PG_PASSWORD=YOUR_PASSWORD

PG_DATABASE=cipher

OPENAI_API_KEY=your_key_here

Frontend .env

VITE_API_BASE=http://localhost:5000

⚠️ Note: Do NOT upload .env files to GitHub.

🧑‍💻 How To Run The Project
1️⃣ Start Backend
cd backend
npm install
npm run seed
npm run dev

Backend will run at:
http://localhost:5000

2️⃣ Start Frontend
cd frontend
npm install
npm start

Frontend will run at:
http://localhost:5173

📸 Screenshots
🔹 Assignment List Page
🔹 SQL Editor & Execution Page


📝 Submission Details
This project is made as part of CipherSchools Full Stack Assignment – CipherSQL Studio.
It demonstrates:
Full-stack development
API integration
Database management
Clean UI/UX
Secure secret-handling
Practical SQL playground

🙋‍♀️ Author
Shreya Saini
