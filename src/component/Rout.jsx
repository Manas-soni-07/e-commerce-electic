import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../component/home/Home'
import Product from './product/Product'
import Cart from './cart/Cart'
import Contact from './contact/Contact'

export default function Rout({product,setProduct,detail,view,close,setClose,cart,setCart,addToCart}) {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home  detail={detail} view={view} close={close}  setClose={setClose} addToCart={addToCart} />} />      
         <Route path='product' element={<Product  product={product} setProduct={setProduct}  detail={detail} view={view} close={close}  setClose={setClose} addToCart={addToCart}/>} />
        <Route  path='cart' element={<Cart cart={cart} setCart={setCart}/>}/>
        <Route path='contact' element={<Contact />}/>
      </Routes>
    </div>
  )
}
