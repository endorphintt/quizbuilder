# Quiz Builder

quiz-builder/
├── backend/ # NestJS API
└── frontend/ # Next.js app

## How to run locally

### 1. Clone and install

2. Backend
   cd backend
   npm install

PORT=5000
DATABASE_URL=postgres://user:password@localhost:5432/quizbuilder

npm run start:dev

API: http://localhost:5000

Swagger docs: http://localhost:5000/docs

3. Frontend

In another terminal:

cd frontend
npm install
npm run dev

Open: http://localhost:3000
