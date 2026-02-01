🖥️ Frontend (Client) Setup

The frontend is built using React (Vite) and communicates with the backend using cookie-based authentication.


📁 Folder Structure
client/
├── dist/                 # Production build
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── Components/
│   │   ├── AddTask.jsx
│   │   ├── EditTaskModal.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Signup.jsx
│   │   ├── TaskCard.jsx
│   │   └── TaskList.jsx
│   ├── Contexts/
│   │   ├── TaskContext.jsx
│   │   └── TaskStates.jsx
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── eslint.config.js
└── package.json


Start the development server:
npm run dev


🔐 Authentication Flow

Uses cookie-based authentication

JWT token is stored in HTTP-only cookies

ProtectedRoute ensures only authenticated users can access protected pages

Navbar appears only when the user is logged in