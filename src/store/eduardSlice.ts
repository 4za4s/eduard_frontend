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
    coinPrice: 0.67,

    mapDetails: {
        nnType: 1,
        illumination: 0,
        generalization: {
            macro: 50,
            micro: 5
        },
        aerial: 50,
        contrast: 50,
        terrain: [40, 60],
        flat: {
            ammount: 50,
            size: 5
        }
    },
    reliefMap: ''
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
        defaultMapDetails: (state) => {
            state.mapDetails = initialState.mapDetails;
        },
        setMapDetails: (state, { payload }) => {
            state.mapDetails = payload;
        },
        setReliefMap: (state, { payload }) => {
            state.reliefMap = payload;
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
    defaultMapDetails,
    setMapDetails,
    setReliefMap,
    resetStore
} = eduardSlice.actions;

export default eduardSlice.reducer;
