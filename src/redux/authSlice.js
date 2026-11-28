import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLoggedIn: false,
    id: null,
    nickname: '',
    img: ''
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginAction: (state, action) => {
            const { id, nickname, img } = action.payload;
            state.isLoggedIn = true;
            state.id = id;
            state.nickname = nickname;
            state.img = img ?? '';  
        },
        logoutAction: (state) => {
            state.isLoggedIn = false;
            state.id = null;
            state.nickname = '';
            state.img = '';
        },
        updateUserAction: (state, action) => {
            const { nickname, img } = action.payload;
            if (nickname !== undefined) {
                state.nickname = nickname;
            }
            if (img !== undefined) {
                state.img = img;
            }
        }
    }


});

// export const authSlice = createSlice({
//     name: 'auth',
//     initialState,
//     reducers: {
//         loginAction: (state, action) => {
//             state.isLoggedIn = true;
//             state.id = action.payload.id;
//             state.nickname = action.payload.nickname;
//         },
//         logoutAction: (state) => {
//             state.initialState = false;
//             state.nickname = '';
//             state.id = null;
//         }
//     }
// });

export const { loginAction, logoutAction, updateUserAction } = authSlice.actions;
export default authSlice.reducer;