import React from 'react'
import { FaEnvelope } from "react-icons/fa6";
import { IoMdPhonePortrait } from "react-icons/io";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
const Footer = () => {
  return (
    <div className='bg text-center p-5'>
      <h3 className='mb-3'>Contact Us</h3>
      <span className='mt-4'><FaEnvelope className='fs-4'/> rbuilder12@gmail.com</span><br/>
      <span><IoMdPhonePortrait className='FS-4'/>+91 9435677772</span>
      <h5 className='mt-3'>Contact With Us</h5>
      <div className='d-flex justify-content-center align-items-center'>
        <FaInstagram className='fs-4 me-3'/>
        <FaWhatsapp className='fs-4 me-3'/>
        <FaLinkedin className='fs-4 me-3'/>
      </div>
      <p className='mt-3'>Designed & built with ❤️ using React</p>
      <div>

      </div>
    </div>
    
  )
}

export default Footer