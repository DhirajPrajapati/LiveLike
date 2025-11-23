import React, { useState, useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { store, persistor } from './store'
import theme from './theme'
import AppRouter from './router'
import LoadingScreen from './components/common/LoadingScreen'
import './App.css'

function App() {
  const [showLoading, setShowLoading] = useState(true)

  useEffect(() => {
    // Prevent scrolling while loading screen is visible
    if (showLoading) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    // Hide loading screen after 2.5 seconds
    const timer = setTimeout(() => {
      setShowLoading(false)
    }, 2500)

    return () => {
      clearTimeout(timer)
      document.body.style.overflow = 'unset'
    }
  }, [showLoading])

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {showLoading && <LoadingScreen />}
          <BrowserRouter>
            <AppRouter />
          </BrowserRouter>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  )
}

export default App
