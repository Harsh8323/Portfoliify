// First, so Tailwind's layers are declared before the stage kit's and the kit's spacing wins over preflight
import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router'
import { Toaster } from 'sonner'
import { store, startPersistence } from './store/index.js'
import App from './App.jsx'

const isRender = new URLSearchParams(window.location.search).get('preview') === '1' || window.location.pathname.startsWith('/render')
if (!isRender) startPersistence()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        {!isRender && (
          <Toaster
            position="top-right"
            offset={{ top: 72 }}
            mobileOffset={{ top: 64 }}
            toastOptions={{
              classNames: {
                toast: 'rounded-xl! border-ink/10! bg-card! text-ink! shadow-float! font-sans!',
                description: 'text-ink-2!',
                actionButton: 'bg-ink! text-paper! rounded-md!',
              },
            }}
          />
        )}
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
