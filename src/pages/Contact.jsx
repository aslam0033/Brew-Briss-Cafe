import React from 'react'
import contact from '../assets/contact.png'
import { FaLocationDot } from 'react-icons/fa6'
import { FaMailBulk, FaPhone } from 'react-icons/fa'
import { LuTimer } from 'react-icons/lu'

function Contact() {
  return (
    <div>
      <div style={{backgroundImage:`url(${contact})`,backgroundSize:"cover", backgroundPosition:"center"}}>
        <div className='flex flex-col bg-black/40 py-30 text-white gap-7 items-center justify-center'>
          <h1 className='text-5xl font-semibold'>Contact Us</h1>
          <div className='flex flex-col gap-3 justify-center items-center'>
            <p>We'd love to hear from you.</p>
          <p>Reach out for reservations, feedback or any inquiries.</p>
          </div>
        </div>
      </div>
      <section className='bg-orange-50'>
        <div className='max-w-7xl flex mx-auto py-2 gap-10'>
          <div className='max-w-70'>
            <h1 className='text-amber-500'>GET IN TOUCH</h1>
            <h1 className='text-4xl underline pb-3'>Let's Connect</h1>
            <p>Have a question or need assistance?
              We're here to help!
            </p>
            <div className='flex flex-col gap-4'>
              <div className='flex items-center gap-4'>
                <div className='bg-orange-100 size-12 flex justify-center items-center'>
                  <FaLocationDot className='text-amber-900 text-2xl'/>
                </div>
                <div>
                  <h1>Location</h1>
                  <p>Near SRA Club</p>
                  <p>Jamkhandi, 587301</p>
                </div>
              </div>
              <div className='flex items-center gap-4'>
                <div className='bg-orange-100 size-12 flex justify-center items-center'>
                  <FaPhone className='text-amber-900 text-2xl'/>
                </div>
                <div>
                  <h1>Phone</h1>
                  <p>+91 9876543221</p>
                </div>
              </div>
              <div className='flex items-center gap-4'>
                <div className='bg-orange-100 size-12 flex justify-center items-center'>
                  <FaMailBulk className='text-amber-900 text-2xl'/>
                </div>
                <div>
                  <h1>Email</h1>
                  <p>help@brewblisscafe.com</p>
                </div>
              </div>
              <div className='flex items-center gap-4'>
                <div className='bg-orange-100 size-12 flex justify-center items-center'>
                  <LuTimer className='text-amber-900 text-2xl'/>
                </div>
                <div>
                  <h1>Opening Hours</h1>
                  <p>Mon-Fri : 7.00AM - 9.00PM</p>
                  <p>Sat-Sun : 8.00AM - 10.00PM</p>
                </div>
              </div>
            </div>
          </div>
          <div className='bg-white w-full px-5'>
            <form action="">
              <h1 className='text-3xl py-3'>Send Us a Message</h1>
              <div className='flex justify-between py-5'>
                <div className='flex flex-col gap-5'>
                <div className='flex flex-col'>
                  <label htmlFor="name">Full Name</label>
                <input type="text" id='name' className='border p-2 w-100 rounded-sm shadow-md' placeholder='Enter your full name' />
                </div>
                <div className='flex flex-col'>
                  <label htmlFor="phone">Phone Number</label>
                <input type="number" id='phone' className='border p-2 w-100 rounded-sm shadow-md' placeholder='Enter your phone number' />
                </div>
              </div>
              <div className='flex flex-col gap-5'>
                <div className='flex flex-col'>
                  <label htmlFor="email">Email</label>
                <input type="email" id='email' className='border p-2 w-100 rounded-sm shadow-md' placeholder='Enter your email' />
                </div>
                <div className='flex flex-col'>
                  <label htmlFor="city">City</label>
                <input type="text" id='city' className='border p-2 w-100 rounded-sm shadow-md' placeholder='Enter your phone city' />
                </div>
              </div>
              </div>
              <div className='flex flex-col gap-3 py-3'>
                <label htmlFor="message">Message</label>
                <textarea className='border'  id="message" cols="100" rows="7"></textarea>
              </div>
                <button className='bg-amber-900 py-3 w-full text-white rounded-md'>Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
