import React from 'react'
import './Footer.css'
import logo from './logo.png'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

export default function Footer() {
  return (
    <div div className='footer'>

      <footer className="footer-container">
        <div className="footer-content">
          <div className="footer-column">
            <img src={logo} alt="" /><span>Custo.</span>
            <p> When the team of besigner and that create high quality WordPress</p>
            <i><a href=""><FaTwitter /></a></i>
            <i><a href="https://www.instagram.com/accounts/login/?hl=en"><FaInstagram /></a></i>
            <i><a href="https://www.facebook.com/"><FaFacebook /></a> </i>
            <i><a href="https://www.youtube.com/"> <FaYoutube /></a> </i>
          </div>

          <div className="footer-column">
            <h2>My Account</h2>
            <ul>
              <li><a href="#">Accout</a></li>
              <li><a href="#">Order</a></li>
              <li><a href="#">Cart</a></li>
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Return</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h2>Pages</h2>
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Terms & Condition</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </footer>

    </div>

  )
}
