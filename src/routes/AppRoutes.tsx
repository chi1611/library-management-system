import { Navigate, useRoutes } from 'react-router-dom'
import DashboardPage from '../pages/Dashboard'
import BooksPage from '../pages/Books'
import InventoryPage from '../pages/Inventory'
import UsersPage from '../pages/Users'
import PatronsPage from '../pages/Patrons'
import CirculationPage from '../pages/Circulation'
import FinesPage from '../pages/Fines'
import NotFoundPage from '../pages/NotFound'
import WelcomePage from '../pages/Auth/Welcome'
import LoginPage from '../pages/Auth/Login'

export default function AppRoutes() {
  return useRoutes([
    { path: '/', element: <Navigate to="/welcome" replace /> },
    { path: '/welcome', element: <WelcomePage /> },
    { path: '/login', element: <LoginPage /> },
    { path: '/dashboard', element: <DashboardPage /> },
    { path: '/books', element: <BooksPage /> },
    { path: '/inventory', element: <InventoryPage /> },
    { path: '/users', element: <UsersPage /> },
    { path: '/patrons', element: <PatronsPage /> },
    { path: '/circulation', element: <CirculationPage /> },
    { path: '/fines', element: <FinesPage /> },
    { path: '*', element: <NotFoundPage /> },
  ])
}
