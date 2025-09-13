import { createSlice } from '@reduxjs/toolkit'

const initial = (() => {
  try {
    const raw = localStorage.getItem('auth_state')
    return raw ? JSON.parse(raw) : { isAuthenticated: false, user: null }
  } catch {
    return { isAuthenticated: false, user: null }
  }
})()

const authSlice = createSlice({
  name: 'auth',
  initialState: initial,
  reducers: {
    login(state, action) {
      state.isAuthenticated = true
      state.user = action.payload // expected { username }
    },
    logout(state) {
      state.isAuthenticated = false
      state.user = null
    }
  }
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
