import { configureStore } from '@reduxjs/toolkit';
import eduardReducer from './eduardSlice';

export const store = configureStore({
    reducer: { eduard: eduardReducer }
});

export type RootState = ReturnType<typeof store.getState>;
