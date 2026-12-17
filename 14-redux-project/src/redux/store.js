import {configureStore} from '@reduxjs/toolkit'
import searchReducers from '../redux/features/searchSlice'

export const store = configureStore({
    reducer: {
        search: searchReducers,
    }
})