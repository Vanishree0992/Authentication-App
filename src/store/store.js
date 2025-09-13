import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/authSlice'
import uiReducer from '../features/uiSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer
  }
})

// persist auth slice to localStorage
store.subscribe(() => {
  try {
    const { auth } = store.getState()
    localStorage.setItem('auth_state', JSON.stringify(auth))
  } catch (e) { /* ignore */ }
})
