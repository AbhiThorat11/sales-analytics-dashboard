import { createSlice } from "@reduxjs/toolkit";

// ✅ SAFE localStorage read
const storedAuth = localStorage.getItem("auth");

const initialState = storedAuth
  ? JSON.parse(storedAuth)
  : {
      token: null,
      user: null
    };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;

      // ✅ ALWAYS stringify before saving
      localStorage.setItem(
        "auth",
        JSON.stringify({
          token: action.payload.token,
          user: action.payload.user
        })
      );
    },

    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem("auth");
    }
  }
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
