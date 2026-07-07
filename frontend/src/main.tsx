import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { RegisterLayout } from './pages/auth/Register'
import { LoginLayout } from './pages/auth/Login'
import { HomeLayout } from './pages/book/home'
import { SearchLayout } from './pages/book/search'
import { BookLayout } from './pages/book/bookLayout'

const router = createBrowserRouter([
  {
    path: "/register",
    element: <RegisterLayout />
  },
  {
    path: "/",
    element: <LoginLayout />
  },
  {
    path: "/home",
    element: <HomeLayout />
  },
  {
    path: "/search",
    element: <SearchLayout />
  },
  {
    path: "/book",
    element: <BookLayout />
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
