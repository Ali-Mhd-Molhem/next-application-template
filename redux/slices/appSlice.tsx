import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface AppState {
  theme: 'light' | 'dark' | 'system'
}

const initialState: AppState = {
  theme: 'system',
}

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'system'>) => {
      state.theme = action.payload
    },
  },
})

export const { setTheme } = appSlice.actions
export const appSliceReducer = appSlice.reducer
