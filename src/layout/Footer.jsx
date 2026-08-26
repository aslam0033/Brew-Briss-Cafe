import { Link } from 'react-router'
import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'

function Footer() {
  return (
    <footer className='bg-amber-900 text-white w-full py-3'>
      <section className='max-w-7xl mx-auto flex gap-50 px-5'>
        <div className='flex flex-col'>
          <h1 className='text-2xl'>Quick Links</h1>
          <Link>Home</Link>
          <Link>About Us</Link>
          <Link>Menu</Link>
          <Link>Gallery</Link>
          <Link>My orders</Link>
          <Link>Reservation</Link>
          <Link>Contact Us</Link>
        </div>
        <div>
          <h1 className='text-2xl'>Opening Hours</h1>
          <h1>Monday-Friday</h1>
          <h1>7am-9pm</h1>
          <h1>Saturday-Sunday</h1>
          <h1>8am-10pm</h1>
        </div>
        <div>
          <h1 className='text-2xl'>Find Us</h1>
          <p>SRA club</p>
           <p> Athani Road,</p>
            <p>Jamkhandi</p>
        </div>
        <div>
          <h1 className='text-2xl'>Follow Us</h1>
          <div className='flex gap-3 '>
            <FaInstagram className='text-2xl'/>
          <FaFacebook className='text-2xl'/>
          <FaTwitter className='text-2xl'/>
          </div>
        </div>
      </section>
      <section>
        <h1 className='text-center'>© 2026 Brew Bris Cafe`. All rights reseved</h1>
      </section>
    </footer>
  )
}

export default Footer
