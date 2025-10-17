import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'

export type ContactEntry = {
  id: string
  name: string
  email: string
  message: string
  submittedAt: string
}

type ContactState = {
  entries: ContactEntry[]
}

const initialState: ContactState = {
  entries: [],
}

type SubmitPayload = {
  name: string
  email: string
  message: string
}

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    submitEntry: {
      reducer(state, action: PayloadAction<ContactEntry>) {
        state.entries.unshift(action.payload)
        if (state.entries.length > 5) {
          state.entries.pop()
        }
      },
      prepare({ name, email, message }: SubmitPayload) {
        return {
          payload: {
            id: nanoid(),
            name,
            email,
            message,
            submittedAt: new Date().toISOString(),
          },
        }
      },
    },
  },
})

export const { submitEntry } = contactSlice.actions
export default contactSlice.reducer
export type { ContactState }
