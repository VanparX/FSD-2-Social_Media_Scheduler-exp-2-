import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  byId: {},
  allIds: [],
}

const postsSlice = createSlice({
  name: 'posts',
  initialState,

  reducers: {
    addPost: {
      reducer(state, action) {
        const post = action.payload
        state.byId[post.id] = post
        state.allIds.push(post.id)
      },

      prepare({ title, content, platform, scheduledDate }) {
        return {
          payload: {
            id: nanoid(),
            title,
            content,
            platform,
            status: scheduledDate ? 'Scheduled' : 'Draft',
            scheduledDate: scheduledDate || null,
            createdAt: new Date().toLocaleString(),
          },
        }
      },
    },

    updatePost(state, action) {
      const { id, changes } = action.payload

      if (state.byId[id]) {
        state.byId[id] = {
          ...state.byId[id],
          ...changes,
        }
      }
    },

    deletePost(state, action) {
      const id = action.payload

      delete state.byId[id]
      state.allIds = state.allIds.filter((postId) => postId !== id)
    },

    changePostStatus(state, action) {
      const { id, status } = action.payload

      if (state.byId[id]) {
        state.byId[id].status = status
      }
    },
  },
})

export const {
  addPost,
  updatePost,
  deletePost,
  changePostStatus,
} = postsSlice.actions

export default postsSlice.reducer