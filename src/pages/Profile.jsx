import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../features/authSlice'

export default function Profile(){
  const auth = useSelector(s => s.auth)
  const dispatch = useDispatch()
  return (
    <div className="max-w-3xl mx-auto p-6 card">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Profile</h2>
          <p className="mt-1 text-gray-600">Username: <strong>{auth.user?.username}</strong></p>
        </div>

        <div>
          <button onClick={() => dispatch(logout())} className="px-4 py-2 rounded border">Logout</button>
        </div>
      </div>
    </div>
  )
}
