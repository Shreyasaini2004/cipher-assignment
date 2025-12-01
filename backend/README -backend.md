# CipherSQLStudio - Interview Assignment

## Quick start

### Prereqs
- Node >= 18, npm
- PostgreSQL (create DB)
- MongoDB

### Setup backend
cd backend
cp .env.example .env   # fill values
npm install
# Create Postgres DB (example): createdb ciphersql_sandbox
npm run seed           # creates assignments in Mongo and creates sample tables in Postgres
npm run dev            # start backend

### Setup frontend
cd frontend
cp .env.example .env   # set VITE_API_BASE=http://localhost:4000/api
npm install
npm run start

Open http://localhost:5173

## Notes
- Only SELECT queries allowed; sanitization enforces that query starts with SELECT and only references assignment tables.
- LLM hint uses OpenAI; set OPENAI_API_KEY in backend .env.
- For production you'd add safer SQL parsing and per-user sandboxing.
