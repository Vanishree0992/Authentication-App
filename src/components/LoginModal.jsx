import React, { useState } from 'react'
import Modal from './Modal'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../features/authSlice'
import { closeLoginModal } from '../features/uiSlice'
import { useNavigate } from 'react-router-dom'

export default function LoginModal() {
  const open = useSelector(s => s.ui.loginModalOpen)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)

  if (!open) return null

  const doClose = () => dispatch(closeLoginModal())

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = username.trim()
    if (!name) return
    setLoading(true)
    // simulate async login
    setTimeout(() => {
      dispatch(login({ username: name }))
      dispatch(closeLoginModal())
      setLoading(false)
      navigate('/profile') // go to profile after login
    }, 600)
  }

  return (
    <Modal onClose={doClose}>
      <div className="card">
        <h3 className="text-xl font-semibold">Sign In</h3>
        <p className="mt-2 text-sm text-gray-600">Enter a username to simulate login.</p>

        <form onSubmit={handleSubmit} className="mt-4">
          <input
            autoFocus
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="username"
            className="w-full p-3 rounded border"
          />

          <div className="mt-4 flex justify-end gap-2">
            <button type="button" onClick={doClose} className="px-4 py-2 rounded border">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white">
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  )
}
