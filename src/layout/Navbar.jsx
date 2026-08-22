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
                <li><Link>Home</Link></li>
                <li><Link>About us</Link></li>
                <li><Link>Menu</Link></li>
                <li><Link>Gallery</Link></li>
                <li><Link>My orders</Link></li>
                <li><Link>Reseve table</Link></li>
                <li><Link>Contact Us</Link></li>
            </ul>
        </nav>
    </main>
  )
}

export default Navbar
