import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Profile from './pages/Profile'
import LoginModal from './components/LoginModal'
import withAuth from './hoc/withAuth'
import { useSelector, useDispatch } from 'react-redux'
import { openLoginModal, closeLoginModal } from './features/uiSlice'
import { logout } from './features/authSlice'

const ProtectedProfile = withAuth(Profile)

export default function App(){
  const auth = useSelector(s => s.auth)
  const ui = useSelector(s => s.ui)
  const dispatch = useDispatch()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <header className="max-w-6xl mx-auto py-6 px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold text-indigo-600">AuthRedux</Link>
          <nav className="hidden md:flex gap-4 text-sm">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/profile">Profile</Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {auth.isAuthenticated ? (
            <>
              <div className="text-sm text-gray-600">Hi, <strong>{auth.user?.username}</strong></div>
              <button onClick={() => dispatch(logout())} className="px-3 py-2 rounded bg-indigo-600 text-white">Logout</button>
            </>
          ) : (
            <button onClick={() => dispatch(openLoginModal())} className="px-3 py-2 rounded border text-indigo-600">Login</button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<ProtectedProfile />} />
        </Routes>
      </main>

      {/* login modal (portal) */}
      <LoginModal />
    </div>
  )
}
