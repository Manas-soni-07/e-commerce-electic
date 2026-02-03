import React from 'react'
import './Product.css'
import ProductDetail from './ProductDetail'
import { MdOutlineShoppingCart } from 'react-icons/md'
import { FaRegEye, FaRegHeart } from 'react-icons/fa'
import { IoMdCloseCircleOutline } from 'react-icons/io'
import { useAuth0 } from "@auth0/auth0-react";
export default function Product({ setProduct, product, view, detail, close, setClose, addToCart }) {

    const { loginWithRedirect, isAuthenticated, } = useAuth0();
    const filterproduct = (product) => {
        const update = ProductDetail.filter((x) => {
            return x.Cat === product;
        })
        setProduct(update);
    }

    const Allproduct = () => {
        setProduct(ProductDetail)
    }
    return (
        <>
            {
                close ?
                    <div className='product_detail'>
                        <div className='contianer'>
                            <button className='closebtn' onClick={() => setClose(false)}> <IoMdCloseCircleOutline /></button>
                            {
                                detail.map((curElm) => {
                                    return (
                                        <div className='Prductbox'>
                                            <div className='img-box'>
                                                <img src={curElm.Img} alt={curElm.Title} />
                                            </div>
                                            <div className='detail'>
                                                <h4> {curElm.Cat}</h4>
                                                <h2> {curElm.Title}</h2>
                                                <p> A screen will Everyone Love : Whether Your Family is stream or video chating With friend Moblies  </p>
                                                <h3> {curElm.Price}</h3>
                                                <button className='Addc'> Add To Cart</button>
                                            </div>
                                        </div>
                                    )
                                })
                            }

                        </div>
                    </div>
                    : null
            }

            <div className="product">
                <h2> # Products</h2>
                <p>Home .Product</p>
                <div className="container">
                    <div className="filter">
                        <div className="categories">
                            <h3> Categories</h3>
                            <ul>
                                <li onClick={() => Allproduct()}>All Product</li>
                                <li onClick={() => filterproduct("Mobile")}>Mobile</li>
                                <li onClick={() => filterproduct("Watch")}>Watch</li>
                                <li onClick={() => filterproduct("Speakers")}> Speakers</li>
                                <li onClick={() => filterproduct("Earphone")}>Earphone</li>
                                <li onClick={() => filterproduct("TV")}> TV</li>
                                <li onClick={() => filterproduct("Camera")}> Camera</li>
                            </ul>
                        </div>
                    </div>

                    <div className='productBox' >
                        <div className="contant">
                            {
                                product.map((curElm) => {
                                    return (
                                        <>
                                            <div className='box' key={curElm.id}>
                                                <div className="img_box">
                                                    <img src={curElm.Img} alt={curElm.Title} />
                                                    <div className="icon">
                                                        {
                                                            isAuthenticated ?
                                                                <li onClick={() => addToCart(curElm)}><MdOutlineShoppingCart /></li>
                                                                :
                                                                <li onClick={() => loginWithRedirect()}><MdOutlineShoppingCart /></li>

                                                        }

                                                        <li onClick={() => view(curElm)}><FaRegEye /></li>
                                                        <li><FaRegHeart /></li>
                                                    </div>
                                                </div>
                                                <div className="detail">
                                                    <p> {curElm.Cat}</p>
                                                    <h3> {curElm.Title}</h3>
                                                    <h4> ₹{curElm.Price}</h4>
                                                </div>
                                            </div>
                                        </>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
