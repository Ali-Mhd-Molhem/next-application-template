import { combineReducers, configureStore } from "@reduxjs/toolkit"
import { appSliceReducer } from "./slices/appSlice"
import { setupListeners } from "@reduxjs/toolkit/query"
import { exampleApi } from "./rtk-query/example-api"
import { swapiApi } from "./rtk-query/swapi-api"

const rootReducer = combineReducers({
  app: appSliceReducer,
  [exampleApi.reducerPath]: exampleApi.reducer,
  [swapiApi.reducerPath]: swapiApi.reducer,
})

export const reduxStore = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(exampleApi.middleware, swapiApi.middleware),
})

setupListeners(reduxStore.dispatch)

export const store = reduxStore

// Export types
export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof reduxStore.dispatch

// Export hooks
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
