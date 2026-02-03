import './Home.css'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaRegEye, FaRegHeart } from 'react-icons/fa'
import banner_1 from "./redmi-pad-se-to-go-for-first-sale-today-in-india1713933896.png"
import mobile_1 from './moli.png';
import air_1 from './boAt.webp'
import cam_1 from './Canon.png'
import wat from './TACH.webp'
import { FiTruck } from 'react-icons/fi'
import { FaIndianRupeeSign } from 'react-icons/fa6'
import { HiMiniReceiptPercent } from 'react-icons/hi2'
import { ImHeadphones } from 'react-icons/im'
import HomeProduct from '../homeproduct/HomeProduct'
import { MdOutlineShoppingCart } from 'react-icons/md';
import { IoMdCloseCircleOutline } from 'react-icons/io';

export default function Home({ detail, close, setClose, view ,addToCart}) {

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

            <div className='top_banner'>
                <div className='container'>
                    <div className='detail'>
                        <h2> The Best Note Book Collection 2023</h2>
                        <Link to='/product' className='link'>  Shop Now <FaArrowRight /></Link>
                    </div>

                    <div className='img_box'>
                        <img src={banner_1} alt="banner!!" />
                    </div>
                </div>
            </div>
            {/* ------------------------------------------------------------------------------------------- */}

            <div className="product_type">
                <div className="container">
                    <div className="box">
                        <div className="img_box">
                            <img src={mobile_1} alt="mobile1" />
                        </div>
                        <div className="details">
                            <p> 68 product </p>
                        </div>
                    </div>
                    <div className="box">
                        <div className="img_box">
                            <img src={air_1} alt="airpod" />
                        </div>
                        <div className="details">
                            <p> 78 product </p>
                        </div>
                    </div>

                    <div className="box">
                        <div className="img_box">
                            <img src={cam_1} alt="camera" />
                        </div>
                        <div className="details">
                            <p> 58 product </p>
                        </div>
                    </div>

                    <div className="box">
                        <div className="img_box">
                            <img src={wat} alt="watch" />
                        </div>
                        <div className="details">
                            <p> 64 product </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* ---------------------------------------------------------- */}

            <div className="about">
                <div className="container">
                    <div className="box">
                        <div className="icon">
                            <FiTruck />
                        </div>
                        <div className="detail">
                            <h3> Free Shopping</h3>
                            <p>Order Above To ₹5000</p>
                        </div>
                    </div>
                    <div className="box">
                        <div className="icon">
                            <FaIndianRupeeSign />
                        </div>
                        <div className="detail">
                            <h3> Refund & Return</h3>
                            <p> Money Back Gaurenty</p>
                        </div>
                    </div>
                    <div className="box">
                        <div className="icon">
                            <HiMiniReceiptPercent />
                        </div>
                        <div className="detail">
                            <h3> Member discount</h3>
                            <p> On Every order</p>
                        </div>
                    </div>
                    <div className="box">
                        <div className="icon">
                            <ImHeadphones />
                        </div>
                        <div className="detail">
                            <h3>Customer Support</h3>
                            <p> Every Time call Suppourt</p>
                        </div>
                    </div>

                </div>
            </div>
            {/* ----------------------------------------------------------------- */}

            <div className="product">
                <h1>#Top Products</h1>
                <div className="container">
                    {
                        HomeProduct.map((curElm) => {
                            return (
                                <div className='box' key={curElm.id}>
                                    <div className="img_box">
                                        <img src={curElm.Img} alt={curElm.Title} />
                                        <div className="icon">
                                            <li onClick={() => addToCart(curElm)}><MdOutlineShoppingCart /></li>
                                            <li onClick={() => view(curElm)} ><FaRegEye /></li>
                                            <li><FaRegHeart /></li>
                                        </div>
                                    </div>
                                    <div className="detail">
                                        <p> {curElm.Cat}</p>
                                        <h3> {curElm.Title}</h3>
                                        <h4> ₹{curElm.Price}</h4>
                                    </div>
                                </div>
                            )
                        })
                    }

                </div>
            </div>
            {/* -------------------------------------------------------------- */}

            <div className="banner">
                <div className="container">
                    <div className="detail">
                        <h4> LATEST TECHNOLOGY ADDED</h4>
                        <h3> Apple i Pad 10.9 9th Gen -2025</h3>
                        <p>₹5001</p>
                        <Link to='/product' className='link'>Shop Now <FaArrowRight /></Link>
                    </div>
                    <div className="img_box">
                        <img src={banner_1} alt="sliderimag" />
                    </div>
                </div>
            </div>
        </>
    )
}


