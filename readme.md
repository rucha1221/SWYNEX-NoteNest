# NoteNest – Personal Notes Management System

NoteNest is a full-stack personal notes management application built using the MERN stack. It allows users to securely create, view, edit, and delete their personal notes through a clean, responsive, and user-friendly interface.

## Features

- **User Authentication:** Secure signup, login, and logout functionality.
- **Create Notes:** Create and save personal notes.
- **View Notes:** View all saved notes and individual note details.
- **Edit Notes:** Update existing notes whenever required.
- **Delete Notes:** Delete notes that are no longer needed.
- **Protected Routes:** Restrict access to notes based on user authentication.
- **Responsive Design:** User-friendly interface that adapts to different screen sizes.
- **Loading States:** Display loading indicators during asynchronous operations.
- **MVC Architecture:** Follows the Model-View-Controller pattern with separate models, controllers, and a React-based presentation layer for better code organization and maintainability.

## Tech Stack

**Frontend:**
- React.js
- Material UI
- CSS
- Vite

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/rucha1221/SWYNEX-NoteNest.git
cd SWYNEX-NoteNest
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
SECRET=your_session_secret
```

Start the backend server:

```bash
node index.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## API Documentation

For detailed API endpoints and documentation, refer to the [Task 1 Repository](https://github.com/rucha1221/SWYNEX-Project-Architecture.git).

---

**Developed as part of the SWYNEX Full Stack Developer Internship.**
:::