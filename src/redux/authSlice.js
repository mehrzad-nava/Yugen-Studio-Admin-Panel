import { createSlice } from "@reduxjs/toolkit";

const storage = localStorage.getItem("token") ? localStorage : sessionStorage;

const initialState = {
  token: storage.getItem("token"),
  userId: storage.getItem("userId"),
  roles: JSON.parse(storage.getItem("roles") ?? "[]"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },

    setUserId: (state, action) => {
      state.userId = action.payload;
    },

    setRoles: (state, action) => {
      state.roles = action.payload;
    },

    logout: (state) => {
      state.token = null;
      state.userId = null;
      state.roles = [];
    },
  },
});

export const { setToken, setUserId, setRoles, logout } = authSlice.actions;

export default authSlice.reducer;
