import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Shop from './Pages/Shop';
import Navbar from './components/Navbar/Navbar'
import ShopCategory from './Pages/ShopCategory';
import LoginSignup from './Pages/LoginSignup';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import Footer from './components/Footer/Footer';
import banner_men from './components/Assets/banner_mens.png'
import banner_women from './components/Assets/banner_women.png'
import banner_kid from './components/Assets/banner_kids.png'

function App() {
 
  return (
  
      <div>
        <BrowserRouter>


      <Navbar />
      <Routes>
        <Route path='/' element={<Shop/>}/>
        <Route path='/men' element={<ShopCategory banner={banner_men} category="men"/>}/>
        <Route path='/women' element={<ShopCategory  banner={banner_women} category="women"/>}/>
        <Route path='/kids' element={<ShopCategory banner={banner_kid} category="kids"/>}/>
        <Route path="/product" element={<Product />}>

           <Route path='productId' element={<shop />}/>
        </Route>
        <Route path="/cart" element={<Cart />}/>
         <Route path="/login" element={<LoginSignup />}>
          </Route>

      </Routes>
         <Footer />
      </BrowserRouter>
      
   
        </div>
  )
}

export default App
