import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import ProtectedRoute from './utils/ProtectedRoute'

import userAuthStore from './store/loginRecord'

const App = () => {
  const isLoggIn = userAuthStore((state) => state.isAuthenticated);

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/admin' element={
          <ProtectedRoute isAuth={isLoggIn} >
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path='/user' element={
          <ProtectedRoute isAuth={isLoggIn}>
            <UserDashboard />
          </ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  )
}
export default App