import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './Layouts/MainLayout.jsx'
import AuthLayout from './Layouts/AuthLayout.jsx'
import FeedPage from './Pages/FeedPage.jsx'
import ProfilePage from './Pages/ProfilePage.jsx'
import PostDetailsPage from './Pages/PostDetailsPage.jsx'
import Register from './Pages/Register.jsx'
import Login from './Pages/Login.jsx'
import ProtectedRoot from './Layouts/ProtectedRoot.jsx'
import AuthProtectedRoute from './Layouts/AuthProtectedRoute.jsx'
import NotFoundPage from './Pages/NotFoundPage.jsx'
const routers=createBrowserRouter([{
path:'',element:<MainLayout/>,children:[
  {index:true,element:<ProtectedRoot><FeedPage/></ProtectedRoot>},
  {path:'profile',element:<ProtectedRoot><ProfilePage/></ProtectedRoot>},
  {path:'post-details/:id',element:<ProtectedRoot><PostDetailsPage/></ProtectedRoot>},
  {path:'*',element:<NotFoundPage/>}


]},
{path:'',element:<AuthLayout/>,children:[
  {path:'register',element:<AuthProtectedRoute><Register/></AuthProtectedRoute>},
  {path:'login',element:<AuthProtectedRoute><Login/></AuthProtectedRoute>},
]},

])
export default function App() {
  return<>
  
  <RouterProvider router={routers}/>
   </>
}
