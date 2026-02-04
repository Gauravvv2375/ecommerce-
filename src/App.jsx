import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './login'
import Products from './products'
import Productfilter from './pfilter'
import Header from './header'
import Footer from './footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header></Header>
    <Login></Login> 
    <Products></Products>
    
    <Footer></Footer>

    </>
  )
}

export default App
