import React from 'react'
import reserve from '../assets/reserve.png'
import { FaLocationPin } from 'react-icons/fa6'
import { FaPhone, FaTimesCircle } from 'react-icons/fa'

function Reserve() {
  return (
    <div className='bg-orange-50'>
    <div className='max-w-7xl mx-auto flex justify-between py-3'>
        <div>
            <h1 className='text-amber-500 pb-2'>BOOK A TABLE</h1>
            <h1 className='text-2xl font-semibold'>We'll Save a Seat for You</h1>
            <form action="">
                <div className='flex justify-between'>
                    <div>
                    <div className='flex flex-col py-4'>
                        <label htmlFor="name" className='font-semibold'>Full Name</label>
                        <input className=' bg-white shadow-md rounded-md py-2 px-2 w-90 ' type="text" id='name'
                        placeholder='enter your name' />
                    </div>
                    <div className='flex flex-col py-4'>
                        <label htmlFor="number" className='font-semibold'>Phone Number</label>
                        <input className=' bg-white shadow-md rounded-md py-2 px-2 w-90' type="number" id='number' 
                        placeholder='enter phone number'/>
                    </div>
                    <div className='flex flex-col py-4'>
                        <label htmlFor="time" className='font-semibold'>Time</label>
                        <input className=' bg-white shadow-md rounded-md py-2 px-2 w-90' type="text" id='time' 
                        placeholder='select the time'/>
                    </div>
                </div>
                <div>
                    <div className='flex flex-col py-4'>
                        <label htmlFor="email" className='font-semibold'>Email Adress</label>
                        <input className=' bg-white shadow-md rounded-md py-2 px-2 w-90' type="text" id='email'
                        placeholder='enter your email' />
                    </div>
                    <div className='flex flex-col py-4'>
                        <label htmlFor="date" className='font-semibold'>Date</label>
                        <input className=' bg-white shadow-md rounded-md py-2 px-2 w-90' type="date" id='date' 
                        placeholder='select date'/>
                    </div>
                    <div className='flex flex-col py-4'>
                        <label htmlFor="people" className='font-semibold'>Number of People</label>
                        <input className=' bg-white shadow-md rounded-md py-2 px-2 w-90' type="text" id='people' 
                        placeholder='enter number of people'/>
                    </div>
                </div>
                </div>
                <div className='flex flex-col gap-3 py-3'>
                    <label htmlFor="request" className='font-semibold'>Special Request (Optional)</label>
                <textarea className=' bg-white shadow-md rounded-md py-1 px-2' id="request" cols='100' rows='7'/>
                </div>
                <button className='bg-amber-900 py-3 w-full text-white rounded-md'>Reserve Now </button>
            </form>
        </div>
        <div className='bg-white p-2 max-w-md shadow-md'>
            <div className='p-2'>
                <img src={reserve} className='object-center object-cover' alt="reservation image" />
            </div>
            <div className='p-3'>
                <h1 className='text-2xl underline pb-3'>Reservation Info</h1>
                <div className='flex flex-col gap-3'>
                    <div className='flex gap-4 items-center'>
                        <div className='size-10 p-1 bg-orange-50 text-amber-800 flex items-center justify-center'>
                            <FaLocationPin/>
                        </div>
                        <div>
                            <h1>Location</h1>
                            <p>SRA club Jamkahandi,587301</p>
                        </div>
                    </div>
                    <div className='flex gap-4 items-center'>
                        <div className='size-10 p-1 bg-orange-50 text-amber-800 flex items-center justify-center'>
                            <FaTimesCircle/>
                        </div>
                        <div>
                            <h1>Opening Hours</h1>
                            <p>Mon - Fri : 7.00AM - 9.00PM</p>
                            <p>Sat - Sun : 8.00AM - 10.00PM</p>
                        </div>
                    </div>
                    <div className='flex gap-4 items-center'>
                        <div className='size-10 p-1 bg-orange-50 text-amber-800 flex items-center justify-center'>
                            <FaPhone/>
                        </div>
                        <div>
                            <h1>Contact</h1>
                            <p>+91 9876543215</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Reserve
