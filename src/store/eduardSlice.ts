import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '.';

const sliceName: string = 'eduardSlice';

export const initialState = {
    test: 0
};

export const eduardSlice = createSlice({
    name: sliceName,
    initialState,
    reducers: {
        setTest: (state, { payload }) => {
            state.test = payload;
        },
        resetStore: () => {
            return initialState;
        }
    }
});

export const getEduard = (state: RootState) => state.eduard;

export const { setTest, resetStore } = eduardSlice.actions;

export default eduardSlice.reducer;
