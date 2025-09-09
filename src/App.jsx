import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Default from './Pages/Default'
import Landing from './components/Landing'
import Register from './Pages/Register'
import Login from './Pages/Login'
import Home from './Pages/Home'
import { PrivateRoute, PublicRoute } from './components/RouteGuards'
import Products from './Pages/Products'
import AddProduct from './Pages/AddProduct'
import EditProduct from './Pages/EditProduct'
import Cart from './Pages/Cart'
import Success from './Pages/Succes'
import Cancel from './Pages/Cancel'
import AdminDashboard from './Pages/AdminDashboard'
const router = createBrowserRouter([
  {
    path: '/',
    element: <Default />,
    children: [
      {
        path: '/',
        element: <Landing />
      },
      {
        path: '/home',
        element: (
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        )
      },
      {
        path: '/login',
        element: (
          <PublicRoute>
            <Login />
          </PublicRoute>
        )
      },
      {
        path: '/register',
        element: (
          <PublicRoute>
            <Register />
          </PublicRoute>
        )
      },
      {
        path: '/products',
        element: (
          <PrivateRoute>
            <Products />
          </PrivateRoute>
        )
      },
      {
        path: '/product/add',
        element: (
          <PrivateRoute>
            <AddProduct />
          </PrivateRoute>
        )
      },
      {
        path: '/cart',
        element: (
          <PrivateRoute>
            <Cart />
          </PrivateRoute>
        )
      },
      {
    path: '/products/edit/:id',  
    element: (
      <PrivateRoute>
        <EditProduct />
      </PrivateRoute>
    )
  },  
  {
    path: '/success', 
    element: (
      <PrivateRoute>
        <Success />
      </PrivateRoute>
    )
  },
  {
    path: '/cancel', 
    element: (
      <PrivateRoute>
        <Cancel />
      </PrivateRoute>
    )
  },
  {
  path: '/admin',
  element: (
    <PrivateRoute>
      <AdminDashboard />
    </PrivateRoute>
  )
},
    ]
  }
]);



function App() {
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App