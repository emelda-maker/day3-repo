import React from 'react'
import { FaLinkedin, FaTiktok, FaWhatsapp } from 'react-icons/fa'

function Header() {
  return (
    <header className='h-12 bg-amber-100/30 flex justify-between items-center text-black p-5 fixed top-0 left-0 right-0 '>
      <div>logo</div>
      <div>
        <ul>
          <li className='flex gap-5 font-bold '>
             <a href="/">home</a>
          <a href="/services">services</a>
          <a href="/About">about</a>
         
          </li>
        </ul>
      </div>
      <div className='flex gap-6'>
        <FaLinkedin />
        <FaWhatsapp />
      <FaTiktok />

      </div>
    </header>
  )
}

export default Header