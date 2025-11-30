import { createSlice } from '@reduxjs/toolkit'

const saved = JSON.parse(localStorage.getItem('eas_auth') || 'null')

const initialState = saved || { user: null }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action) {
      state.user = action.payload
      localStorage.setItem('eas_auth', JSON.stringify(state))
    },
    logout(state) {
      state.user = null
      localStorage.removeItem('eas_auth')
    }
  }
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
