import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '.';

const sliceName: string = 'eduardSlice';

export const initialState = {
    credential: {
        Name: undefined,
        Image: undefined,
        token: undefined
    },
    userDetails: {
        EduardCoin: undefined,
        OT_apiKey: undefined
    },
    coinPrice: 0
};

export const eduardSlice = createSlice({
    name: sliceName,
    initialState,
    reducers: {
        setCredential: (state, { payload }) => {
            state.credential = payload;
        },
        setUserDetails: (state, { payload }) => {
            state.userDetails = payload;
        },
        setKey: (state, { payload }) => {
            state.userDetails.OT_apiKey = payload;
        },
        setTokenPrice: (state, { payload }) => {
            state.coinPrice = payload;
        },
        resetStore: () => {
            return initialState;
        }
    }
});

export const getEduard = (state: RootState) => state.eduard;

export const {
    setCredential,
    setUserDetails,
    setKey,
    setTokenPrice,
    resetStore
} = eduardSlice.actions;

export default eduardSlice.reducer;
