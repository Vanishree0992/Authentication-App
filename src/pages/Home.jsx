import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { openLoginModal } from '../features/uiSlice'
import { logout } from '../features/authSlice'

export default function Home(){
  const auth = useSelector(s => s.auth)
  const dispatch = useDispatch()
  return (
    <section className="max-w-4xl mx-auto p-6">
      <div className="rounded-3xl p-8 card">
        <h1 className="text-3xl font-bold text-indigo-700">Welcome to AuthRedux</h1>
        <p className="mt-3 text-gray-600">This demo stores authentication status in Redux and persists it to localStorage.</p>

        <div className="mt-6 flex items-center gap-4">
          {auth.isAuthenticated ? (
            <>
              <div className="px-3 py-2 rounded bg-indigo-50 text-indigo-700">Signed in: <strong>{auth.user?.username}</strong></div>
              <button onClick={() => dispatch(logout())} className="px-4 py-2 rounded border">Sign out</button>
            </>
          ) : (
            <button onClick={() => dispatch(openLoginModal())} className="px-4 py-2 rounded bg-indigo-600 text-white">Sign in</button>
          )}
        </div>
      </div>
    </section>
  )
}
