import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { combineReducers } from '@reduxjs/toolkit'

// Import slices
import productReducer from './slices/product.slice'
import cartReducer from './slices/cart.slice'

// Import API
import { baseApi } from './api/baseApi'

// Root persist configuration
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['product', 'cart'], // Persist product and cart slices
  blacklist: ['api'] // Don't persist API cache
}

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  product: productReducer,
  cart: cartReducer
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
    }).concat(baseApi.middleware)
})

export const persistor = persistStore(store)

export default store

