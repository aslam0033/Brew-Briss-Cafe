import React from 'react'
import { Link } from 'react-router'
import logo from '../assets/logo.png'

function Navbar() {
  return (
    <main className='shadow-md  py-2 bg-amber-900'>
        <nav className='flex justify-between items-center max-w-7xl mx-auto'>
            <div>
                <img src={logo} className='w-20 h-15' alt="Logo" />
            </div>
            <ul className='flex gap-5 text-white'>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/about'>About us</Link></li>
                <li><Link to='/menu'>Menu</Link></li>
                <li><Link to='/gallery'>Gallery</Link></li>
                <li><Link to='/orders'>My orders</Link></li>
                <li><Link to='/reserve'>Reseve table</Link></li>
                <li><Link to='/contact'>Contact Us</Link></li>
            </ul>
        </nav>
    </main>
  )
}

export default Navbar
