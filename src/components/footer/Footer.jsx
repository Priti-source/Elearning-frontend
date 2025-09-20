import React from 'react'
import './footer.css';
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
const Footer = () => {
  return (
    <footer>
        <div className="footer-content">
            <p>
                &copy; 2025 Your E-Learning Plateform. All right reserved.<br></br>
                Made With <a href=''>Priti Rajbhar</a>
            </p>
            <div className='social-link'>
                <a href=''>
                    <FaFacebook/></a>
                <a href=''>
                    <FaTwitter /></a>
                <a href=''><FaInstagramSquare/></a>
                <a href=''></a>

            </div>
        </div>
    </footer>
  )
}

export default Footer
