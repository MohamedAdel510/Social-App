import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout';
import Register from './Components/Register/Register';
import Notfound from './Components/Notfound/Notfound';
import Login from './Components/Login/Login';
import Home from './Components/Home/Home';
import Profile from './Components/Profile/Profile';
import AuthContextProvider from './contexts/AuthContext';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PostDetails from './Components/PostDetails/PostDetails';
  import { ToastContainer } from 'react-toastify';



const router = createBrowserRouter([

  {path: "", element: <Layout/>, children:[
    {path: "", element: <ProtectedRoute>
      <Home/>
    </ProtectedRoute>},
    {path: "home", element: <ProtectedRoute>
      <Home/>
    </ProtectedRoute>},
    {path: "postDetails/:id", element: <ProtectedRoute>
      <PostDetails/>
    </ProtectedRoute>},
    {path: "profile", element: <Profile/>},
    {path: "register", element: <Register/>},
    {path: "login", element: <Login/>},
    {path: "*", element: <Notfound/>}
  ]}
])

const client = new QueryClient();

function App() {
 

  return (
    <>
      <AuthContextProvider>
        <QueryClientProvider client={client}>
          <RouterProvider router={ router }/>
        </QueryClientProvider>
      </AuthContextProvider>


      <ToastContainer />
    </>
  )
}

export default App
