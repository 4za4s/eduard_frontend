import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '.';

const sliceName: string = 'eduardSlice';

export const initialState = {
    test: 1,
    defaultSettings: {
        mock1: 1,
        mock2: 1,
        mock3: 1,
        mock4: 1
    }
};

export const eduardSlice = createSlice({
    name: sliceName,
    initialState,
    reducers: {
        setTest: (state, { payload }) => {
            state.test = payload;
        },
        setDefaultSettings: (state, { payload }) => {
            state.defaultSettings = payload;
        },
        resetStore: () => {
            return initialState;
        }
    }
});

export const getEduard = (state: RootState) => state.eduard;

export const { setTest, setDefaultSettings, resetStore } = eduardSlice.actions;

export default eduardSlice.reducer;
