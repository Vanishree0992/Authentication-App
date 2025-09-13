import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { openLoginModal } from '../features/uiSlice'

const AccessDenied = () => {
  const dispatch = useDispatch()
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="card text-center max-w-md">
        <h3 className="text-2xl font-semibold">Access Denied</h3>
        <p className="mt-2 text-gray-500">You need to sign in to view this page.</p>
        <div className="mt-4 flex justify-center gap-2">
          <button onClick={() => dispatch(openLoginModal())} className="px-4 py-2 rounded bg-indigo-600 text-white">Sign In</button>
        </div>
      </div>
    </div>
  )
}

export default function withAuth(WrappedComponent) {
  return function Protected(props) {
    const isAuthenticated = useSelector(s => s.auth.isAuthenticated)
    if (isAuthenticated) return <WrappedComponent {...props} />
    return <AccessDenied />
  }
}
