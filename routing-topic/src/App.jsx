// import React from 'react'
// import Navbar from './Navbar'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import HomePage from './pages/HomePage'
// import Employee from './pages/Employee'
// import Products from './pages/Products'
// import AbousUs from './pages/AbousUs'
// import Login from './pages/Login'
// import Register from './pages/Register'

// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path='/' element={<HomePage />} />
//           <Route path='/employee' element={<Employee />} />
//           <Route path='/products' element={<Products />} />
//           <Route path='/about' element={<AbousUs />} />
//           <Route path='/login' element={<Login />} />
//           <Route path='/register' element={<Register />} />

//         </Routes>
//       </BrowserRouter>
//     </div>
//   )
// }

// export default App




//! After 16.4 version

import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout'
import HomePage from './pages/HomePage'
import Employee from './pages/Employee'
import Products from './pages/Products'
import AbousUs from './pages/AbousUs'
import Login from './pages/Login'
import Register from './pages/Register'

const App = () => {

  let router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <HomePage />
        },
        {
          path: '/employee',
          element: <Employee />
        },
        {
          path: '/products',
          element: <Products />
        },
        {
          path: "/about",
          element: <AbousUs />
        },
        {
          path: '/login',
          element: <Login />
        },
        {
          path: '/register',
          element: <Register />
        }
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router}>
    
      </RouterProvider>
    </div>
  )
}

export default App