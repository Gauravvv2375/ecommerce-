import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './login'
import Products from './products'
import Productfilter from './pfilter'
import Header from './header'
import Footer from './footer'
import Cart from './cart'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Logout from './Logout'
import AuthGuard from './AuthGuard'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Header title = "MSSU Mumbai"></Header>
        <Navbar></Navbar>
          <Routes>
            <Route path='login' element={<Login></Login> }></Route>
            <Route path='logout' element={<Logout></Logout>}></Route>
            <Route path='products' element={<Products></Products>}></Route>
            <Route path='cart/:name' element={              
               <AuthGuard>
                <Cart> </Cart>
               </AuthGuard>
              }></Route>
              <Route path= 'logout' element={ <Logout></Logout>}> </Route>
            
            
          </Routes>
          
        <Footer></Footer>
      </BrowserRouter>

    </>
  )
}

export default App
