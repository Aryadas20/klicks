Klickks Authentication System
🚀 Project Overview
This project implements a basic full-stack authentication system with a login and logout flow. The application allows users to register a new account, log in with their credentials, and access a protected dashboard. The system uses session-based authentication to maintain the user's logged-in state.

🛠️ Tech Stack
Frontend:

React.js

axios for API calls

react-router-dom for client-side routing

Backend:

Node.js

Express.js

express-session for session management

cookie-parser for handling session cookies

bcrypt for password hashing

cors to handle cross-origin requests

Database:

SQLite (lightweight, file-based database)

✨ Features
User Registration: Create a new account with a unique email and a hashed password.

User Login: Authenticate and establish a session using stored credentials.

Session Management: The user's session is stored in a cookie, allowing them to remain logged in.

Protected Route: The /dashboard page is only accessible to authenticated users.

Logout: Clear the user's session and redirect them to the login page.

📂 Project Structure
project-root/
│── backend/
│   ├── routes/
│   │   └── auth.js       # Authentication endpoints (login, register, etc.)
│   ├── db.js             # Database connection & table setup
│   ├── server.js         # Main Express server
│   └── package.json
│
│── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   └── App.js          # React router setup
│   └── package.json

🚀 Getting Started
Follow these steps to set up and run the project locally.

Backend
Navigate to the backend directory.

cd backend

Install the required Node.js dependencies.

npm install

Start the backend server. The database file (users.db) will be created automatically.

npm start

The server will run on http://localhost:5000.

Frontend
Navigate to the frontend directory in a new terminal window.

cd frontend

Install the required React dependencies.

npm install

Start the React development server.

npm start

The frontend will run on http://localhost:3000.

📦 Deliverables
Upon completion, the final deliverables for this assignment are:

A link to the GitHub repository containing the complete source code.

A link to the live, deployed application (e.g., on Vercel, Netlify, or Render).

A screen recording demonstrating the full login and logout flow.