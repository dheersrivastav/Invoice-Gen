import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type User = { id: string; name: string; email: string } | null
type State = { user: User, token: string | null }

const initialState: State = {
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
  token: localStorage.getItem('token')
}

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (s, a: PayloadAction<{ user: User, token: string }>) => {
      s.user = a.payload.user
      s.token = a.payload.token
      localStorage.setItem('user', JSON.stringify(a.payload.user))
      localStorage.setItem('token', a.payload.token)
    },
    logout: (s) => {
      s.user = null; s.token = null
      localStorage.removeItem('user'); localStorage.removeItem('token')
    }
  }
})

export const { setAuth, logout } = slice.actions
export default slice.reducer
