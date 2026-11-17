import { Suspense } from 'react'
import AppRoutes from './routes/AppRoutes'
import './App.css'

/**
 * App — routing only with a Suspense boundary for lazy-loaded route chunks.
 *
 * Route components are code-split via React.lazy in AppRoutes. The Suspense
 * fallback keeps the shell visible while a route chunk loads.
 */
const App = () => (
  <Suspense fallback={
    <div className="container page-section" role="status" aria-live="polite">
      <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
        <div style={{
          width: '40px', height: '40px',
          border: '4px solid var(--c-border)',
          borderTopColor: 'var(--c-amber-btn)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
          margin: '0 auto 1rem',
        }} />
        <p>Loading…</p>
        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
    </div>
  }>
    <AppRoutes />
  </Suspense>
)

export default App
