import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        user: null,
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
        },
        logout: (state) => {
            state.user = null;
        },
        updateSubscription: (state, action) => {
            if(state.user) state.user.subscribed = action.payload;
        }
    }
});

export const { setUser, logout, updateSubscription } = userSlice.actions;
export default userSlice.reducer;