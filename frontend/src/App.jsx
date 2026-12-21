import Landing from './Landing/Landing.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Signup from './Signup/Signup.jsx'
import Login from './Login/Login.jsx'
import Dashboard from './Dashboard/Dashboard.jsx'
import CreateNote from './CreateNote/CreateNote.jsx'
import EditNote from './EditNote/EditNote.jsx'
import ViewNote from './ViewNote/ViewNote.jsx'
import ProtectedRoute from "./ProtectedRoute.jsx";

function App() {

  return (
    <div>
      <BrowserRouter>
          <Routes>
            <Route path='/' element={<Landing></Landing>} />
            <Route path='/signup' element={<Signup></Signup>} />
            <Route path='/login' element={<Login></Login>} />
            <Route path='/notes' element={<ProtectedRoute><Dashboard></Dashboard></ProtectedRoute>} />
            <Route path='/notes/create' element={<ProtectedRoute><CreateNote></CreateNote></ProtectedRoute>} />
            <Route path='/notes/edit/:id' element={<ProtectedRoute><EditNote></EditNote></ProtectedRoute>} />
            <Route path='/notes/view/:id' element={<ProtectedRoute><ViewNote></ViewNote></ProtectedRoute>} />
          </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App
