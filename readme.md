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

## Live Demo

**NoteNest:** [View Live Website](https://notenest-49aj.onrender.com)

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

## Responsive Design

NoteNest provides a responsive experience across mobile, tablet, and desktop devices.

### Mobile Screenshots

### Landing Page
<img width="342" height="742" alt="landing page" src="https://github.com/user-attachments/assets/317d468f-7562-4cee-a2d5-341b8456f7db" />


### Home Page
<img width="343" height="747" alt="home page" src="https://github.com/user-attachments/assets/8c8fc80f-e911-4ed5-89f7-bb626796a653" />


### Create-Note Page
<img width="345" height="742" alt="create note page" src="https://github.com/user-attachments/assets/29aba555-d78f-41bb-a6b2-6378089c2a02" />


### View-Note Page
<img width="342" height="745" alt="view note page" src="https://github.com/user-attachments/assets/875a2fa9-cd2f-4e4e-9da9-8a1536deeb81" />


### Edit-Note Page
<img width="340" height="736" alt="edit note page" src="https://github.com/user-attachments/assets/3df480f0-80fc-41b5-88ed-d65f8d5548b4" />


**Developed as part of the SWYNEX Full Stack Developer Internship.**
