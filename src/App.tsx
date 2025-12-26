import { Routes, Route, Navigate } from 'react-router-dom'
import { PublicMenu } from './pages/PublicMenu'
import { RestaurantDashboard } from './pages/RestaurantDashboard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicMenu />} />
      <Route path="/dashboard" element={<RestaurantDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
