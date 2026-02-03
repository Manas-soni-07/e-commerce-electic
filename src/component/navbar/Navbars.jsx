import React, { useState } from 'react'
import './Navbar.css'
import { FaRegHeart, FaTruck } from 'react-icons/fa'
import logo from './logo.png'
import { IoBagCheckOutline } from 'react-icons/io5'
import { LuUserPlus } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useAuth0 } from "@auth0/auth0-react";
import { BiLogIn, BiLogOut } from 'react-icons/bi'


export default function Navbars({ searchbtn }) {
    const [search, setSearch] = useState();
    const { loginWithRedirect } = useAuth0();
    const { logout, user, isAuthenticated, } = useAuth0();
    return (
        <>
            <div className='free'>
                <div className='icon'>
                    <FaTruck />
                </div>
                <p><b>FREE Shipping</b> when Shoping up to ₹10000</p>
            </div>

            <div className='main-header'>
                <div className='container'>
                    <div>
                        <img src={logo} alt="customer logo" /><span>Custo.</span>
                    </div>

                    <div className='search_box'>
                        <input type="text" value={search} placeholder="Choose Your Product" autoComplete='off' onChange={(e) => setSearch(e.target.value)} />
                        <button onClick={() => searchbtn(search)}> search</button>
                    </div>

                    <div className='icon'>
                        {
                            isAuthenticated && (
                                <div className='account'>
                                    <div className='user_icon'>
                                        <LuUserPlus />
                                    </div>
                                    <p>Hello ,{user.name}</p>
                                </div>
                            )
                        }


                        <div className='second_icon'>
                            <Link to='./' className='link'><FaRegHeart />  </Link>
                            <Link to='./cart' className='link' ><IoBagCheckOutline /></Link>
                        </div>

                    </div>
                </div>
            </div>

            <div className='header'>
                <div className='container'>
                    <div className='nav'>
                        <ul>
                            <li>
                                <Link to='./' className='link'> Home</Link>
                            </li>
                            <li>
                                <Link to='./product' className='link'> Product</Link>
                            </li>
                            <li>
                                <Link to='./about' className='link'> About</Link>
                            </li>
                            <li>
                                <Link to='./contact' className='link'> Contact</Link>
                            </li>
                        </ul>
                    </div>
                    <div className='auth'>
                        {
                            isAuthenticated ? <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}> <BiLogOut /></button> : <button onClick={() => loginWithRedirect()}><BiLogIn /></button>
                        }

                    </div>
                </div>

            </div>
        </>
    )
}
