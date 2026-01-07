import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notifications",
  initialState: {
    list: [],
    unreadCount: 0,
  },
  reducers: {
    addNotification: (state, action) => {
      state.list.unshift(action.payload);
      state.unreadCount += 1;
    },
    clearAllNotifications: (state) => {
      state.list = [];
      state.unreadCount = 0;
    },
    markAsRead: (state) => {
      state.unreadCount = 0;
    },
  },
});
export const { addNotification, clearAllNotifications, markAsRead } =
  notificationSlice.actions;

export default notificationSlice.reducer;
