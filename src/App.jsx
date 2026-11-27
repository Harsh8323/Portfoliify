import { Navigate, Route, Routes } from 'react-router'
import Landing from './pages/Landing.jsx'
import Builder from './pages/Builder.jsx'
import Render from './pages/Render.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/build" element={<Navigate to="/build/upload" replace />} />
      <Route path="/build/:step" element={<Builder />} />
      <Route path="/render" element={<Render />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
