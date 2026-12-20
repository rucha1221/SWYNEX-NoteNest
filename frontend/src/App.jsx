import Landing from './Landing/Landing'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Signup from './Signup/signup'
import Login from './Login/login'
import Dashboard from './Dashboard/Dashboard'
import CreateNote from './CreateNote/CreateNote'
import EditNote from './EditNote/EditNote'
import ViewNote from './ViewNote/ViewNote'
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
