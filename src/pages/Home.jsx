import React from 'react'
import hero from '../assets/hero.png'
import about from '../assets/about.png'
import { Coffee, Leaf, Heart } from "lucide-react";
import { Link } from 'react-router'

function Home() {
  return (
    <div>
      <section style={{ backgroundImage: `url(${hero})`, backgroundSize: "cover", backgroundPosition: "center" }} className='w-full h-163 '>
        <div className='bg-black/30 h-full'>
        <div className='text-white mx-auto max-w-7xl px-2 '>
          <div className='max-w-xl py-50 flex flex-col'>
            <span className='text-2xl text-amber-800'>𝒢𝑜𝑜𝒹 𝒸𝑜𝒻𝒻𝑒𝑒, 𝑔𝓇𝑒𝒶𝓉 𝓂𝑜𝓂𝑒𝓃𝓉𝓈.</span>
            <big className='text-5xl font-bold'>Where Every Sip</big>
            <big className='text-5xl font-bold pb-4'>Feels Like Home</big>
            <p>Step into Brew Bliss Cafe` and experience the perfect blend of
              aroma,taste and comfort. Whether you're here to relax,
              work or catch up with friends - we've got the perfect brew
              waiting for you.
            </p>
            <div className='py-10'>
              <Link className='py-3 px-4 bg-amber-500 rounded-xl border-2' to='/menu'>Explore Menu</Link>
              <Link className='py-3 px-4 bg-black text-white border-2 rounded-xl mx-2' to='/reserve'>Book Table</Link>
            </div>
          </div>
        </div>
        </div>
      </section>
      <section className='bg-white py-30'>
        <div className='max-w-7xl mx-auto flex gap-5 '>
          <div>
            <img src={`${about}`} className='rounded-xl object-cover w-100 object-center' alt="Cafe image" />
          </div>
          <div>
            <span className='text-2xl text-amber-800'> 𝒜𝒷ℴ𝓊𝓉 𝒰𝓈</span>
            <h1 className='text-3xl '>More than just a cafe`</h1>
            <div className='max-w-2xl py-2'>
              <p>At Brew Bliss Cafe`, we believe coffee brings people together. Our
              journey began with a simple idea - to create a cozy space where
              quality coffee, delicious food, and good vibes come together.
            </p>
            </div>
            <div className='flex py-3'>
              <div className='flex gap-3 max-w-70'>
                <div className=' h-10 w-16 flex justify-center items-center rounded-full border-amber-600 border-2'>
                  <Coffee className='text-amber-600 ' />
                </div>
                
                <div>
                  <h3 className=' font-semibold'>Quality Coffee</h3>
                  <p>We source the finest
                    beans from the richest
                    flavour.
                  </p>
                </div>
              </div>
              <div className='flex gap-3 max-w-70'>
                <div className=' h-10 w-16 flex justify-center items-center rounded-full border-amber-600 border-2'>
                  <Leaf className='text-amber-600 ' />
                </div>
                
                <div>
                  <h3 className=' font-semibold'>Cozy Ambience</h3>
                  <p>A warm and inviting
                    space to relax and 
                    unwind.
                  </p>
                </div>
              </div>
              <div className='flex gap-3 max-w-70'>
                <div className=' h-10 w-16 flex justify-center items-center rounded-full border-amber-600 border-2'>
                  <Heart className='text-amber-600 ' />
                </div>
                
                <div>
                  <h3 className=' font-semibold'>Made with Love</h3>
                  <p>Every dish and drink is
                    crafted with fashion 
                    and care
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  )
}

export default Home
