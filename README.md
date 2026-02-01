# 🖥️ Frontend (Client) Setup

The frontend is built using React (Vite) and communicates with the backend using cookie-based authentication.


## 💻 Client Structure (React)
```text
Client/
├── public/               # Static assets (favicon, index.html)
├── src/
│   ├── Components/       # Reusable UI components
│   │   ├── AddTask.jsx       # Component to create tasks
│   │   ├── EditTaskModal.jsx # Modal for updating tasks
│   │   ├── Home.jsx          # Dashboard
│   │   ├── Login.jsx         # User login page
│   │   ├── Navbar.jsx        # Navigation bar
│   │   ├── ProtectedRoute.jsx # Wrapper for auth-only routes
│   │   ├── Signup.jsx        # User registration page
│   │   ├── TaskCard.jsx      # Individual task item UI
│   │   └── TaskList.jsx      # List of TaskCards
│   ├── Contexts/         # State Management (Context API)
│   │   ├── TaskContext.jsx   # Context initialization
│   │   └── TaskStates.jsx    # Global state and API logic
│   ├── App.jsx           # Main routing and layout
│   └── main.jsx          # Application entry point
├── .gitignore            # Git exclusion file
├── package.json          # Frontend dependencies
└── eslint.config.js      # Linting configuration



Start the development server:
npm run dev


🔐 Authentication Flow
Uses cookie-based authentication

JWT token is stored in HTTP-only cookies

ProtectedRoute ensures only authenticated users can access protected pages

Navbar appears only when the user is logged in
```

## 🌐 Live Demo
🔗 Live Project Link:
https://task-manager-frontend-seven-beige.vercel.app/login
