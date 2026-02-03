import React, { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Navbars from './component/navbar/Navbars'
import Rout from './component/Rout'
import Footer from './component/footer/Footer'
import ProductDetail from './component/product/ProductDetail'


export default function App() {
  // add to cart 
  const [cart, setCart] = useState([])

  const [close, setClose] = useState(false)
  // procuct detail 
  const [detail, setDetail] = useState([])

  //filter product 
  const [product, setProduct] = useState(ProductDetail)
  const searchbtn = (product) => {

    const change = ProductDetail.filter((x) => {

      return x.Cat === product
    })
    setProduct(change)
  }

  // product view 
  const view = (product) => {
    setDetail([{ ...product }])
    setClose(true)
  }

  // add  to  cart 


  const addToCart = (product) => {
    const exsit = cart.find((x) => {
      return x.id === product.id
    })

    if (exsit) {
      alert("This product is already added to cart")
    }
    else {
      setCart([...cart, { ...product, qty: 1 }])
      alert("product is add to cart")
    }
  }
 console.log(cart)

  return (
    <div>
      <BrowserRouter >
        <Navbars searchbtn={searchbtn} />
        <Rout product={product} setProduct={setProduct} detail={detail} view={view} close={close} setClose={setClose} cart={cart} setCart={setCart} addToCart={addToCart} />
        <Footer />
      </BrowserRouter>
    </div>
  )
}
