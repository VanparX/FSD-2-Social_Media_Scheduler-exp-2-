import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  byId: {
    instagram: {
      id: 'instagram',
      name: 'Instagram',
      domain: 'instagram.com',
      color: '#E1306C',
    },
    linkedin: {
      id: 'linkedin',
      name: 'LinkedIn',
      domain: 'linkedin.com',
      color: '#0A66C2',
    },
    twitter: {
      id: 'twitter',
      name: 'X (Twitter)',
      domain: 'x.com',
      color: '#111111',
    },
  },

  allIds: ['instagram', 'linkedin', 'twitter'],
  activePlatform: 'instagram',
}

const platformsSlice = createSlice({
  name: 'platforms',
  initialState,

  reducers: {
    setActivePlatform(state, action) {
      state.activePlatform = action.payload
    },
  },
})

export const { setActivePlatform } = platformsSlice.actions

export default platformsSlice.reducer