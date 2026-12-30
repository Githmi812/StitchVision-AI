
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Collections from './pages/Collections'
import VirtualTryOn from './pages/VirtualTryOn'
import FindTailors from './pages/FindTailors'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
        {/* Future pages will be added here */}

        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/virtual-try-on" element={<VirtualTryOn />} />
        <Route path="/tailors" element={<FindTailors />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
