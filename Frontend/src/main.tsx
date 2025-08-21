import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/index.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { store } from './store'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import AddProducts from './pages/AddProducts'

const qc = new QueryClient()
const router = createBrowserRouter([
  { path: '/', element: <Login/> },
  { path: '/register', element: <Register/> },
  { path: '/add-products', element: <AddProducts/> }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={qc}>
        <RouterProvider router={router}/>
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>
)
