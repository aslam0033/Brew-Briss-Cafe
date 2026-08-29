import React from 'react'
import aboutus from '../assets/aboutus.png'
import chef from '../assets/chef.png'
import coffee from '../assets/coffee.png'
import exp1 from '../assets/exp1.png'
import exp2 from '../assets/exp2.png'
import exp3 from '../assets/exp3.png'
import exp4 from '../assets/exp4.png'
import { FaSeedling, FaHeart, FaUsers, FaCamera } from "react-icons/fa";
import { FaRegCheckCircle } from "react-icons/fa";
import { LuCoffee } from "react-icons/lu";
import { Link } from 'react-router';
import { PiCoffeeBeanFill } from "react-icons/pi";
import { FaAward } from "react-icons/fa";
import { PiArmchairFill } from "react-icons/pi";
import { FaRegSmile } from "react-icons/fa";
import { FiAward } from 'react-icons/fi';
import {  FaLeaf, FaHandsHelping } from "react-icons/fa";

function About() {
    return (
        <>
            <section className='w-full h-130' style={{ backgroundImage: `url(${aboutus})`, backgroundPosition: "center", backgroundSize: "cover" }}>
                <div className='w-full h-full bg-black/30'>
                    <div className='max-w-7xl mx-auto text-white py-50 flex flex-col gap-3'>
                        <h1 className='underline text-amber-400 text-2xl'>ABOUT US</h1>
                        <h1 className='text-6xl'>Our Story</h1>
                        <p className='text-xl'>where every cur has a story, and every visit feels like home</p>
                    </div>
                </div>
            </section>
            <section className='py-10 bg-orange-50'>
                <div className='max-w-7xl mx-auto flex gap-15'>
                    <div>
                        <img src={`${chef}`} className='object-center object-cover rounded-xl max-w-140' alt="" />
                    </div>
                    <div className=''>
                        <h1 className='text-amber-500 text-2xl'>WHO WE ARE _________</h1>
                        <h1 className='text-4xl py-3'>More Than Just Coffee</h1>
                        <p>Brew Briss Cafe was born out of a simple love for</p>
                        <p className='pb-2'>exceptoinal coffee and genuine conversaions.
                        </p>
                        <div className='max-w-100'>
                            <p>We're more than just a cage - we're a cozy neighborhood
                                spot where great food, rich aromas, and warm smiles  come
                                together to create memorable moments.
                            </p>
                        </div>
                        <h1 className='text-amber-600 text-2xl py-3'>ℬ𝓇ℯ𝓌ℯ𝒹 𝓌𝒾𝓉𝒽 𝓅𝒶𝓈𝓈𝒾ℴ𝓃,</h1>
                        <h2 className='px-3 text-xl'>Served with love.</h2>
                    </div>
                </div>
            </section>
            <section className='bg-white py-5'>
                <div className='max-w-7xl mx-auto flex flex-col gap-5 justify-center items-center'>
                    <h1 className='underline text-amber-700 text-2xl'>OUR MISSION</h1>
                    <div className='flex justify-around w-full'>
                        <div className='max-w-70 px-3 pb-2 shadow-md flex gap-1 flex-col items-center justify-center bg-orange-50 '>
                            <div className='p-3 rounded-full bg-amber-700 size-10'>
                                <FaSeedling className='text-orange-50' />
                            </div>
                            <h1>Quality First</h1>
                            <p className='text-center'>we source only the finest beans and fresh ingredients
                                to ensure every sip and bite is exraordinary
                            </p>
                        </div>
                        <div className='max-w-70 px-3 pb-2 shadow-md flex gap-1 flex-col items-center justify-center bg-orange-50 '>
                            <div className='p-3 rounded-full bg-amber-700 size-10'>
                                <FaHeart className='text-orange-50' />
                            </div>
                            <h1>Made With Passion</h1>
                            <p className='text-center'>Every cup, every plate and every details is
                                crafted with love and dedication
                            </p>
                        </div>
                        <div className='max-w-70 px-3 pb-2 shadow-md flex gap-1 flex-col items-center justify-cente bg-orange-50'>
                            <div className='p-3 rounded-full bg-amber-700 size-10'>
                                <FaUsers className='text-orange-50' />
                            </div>
                            <h1>Community</h1>
                            <p className='text-center'>We believe in bringing people
                                together and creating a space where everyone feels
                                welcome.
                            </p>
                        </div>

                    </div>
                </div>
            </section>
            <section style={{ backgroundImage: `url(${coffee})`}}className="bg-cover bg-center bg-no-repeat">
                <div className='bg-black/20'>
                <div className='max-w-7xl mx-auto py-5'>
                    <div className='max-w-100 text-white'>
                        <h1 className='text-amber-500'>OUR COFFEE_____</h1>
                        <h1 className='text-2xl py-3'>Crafted to Perfection</h1>
                        <p>From carefully selected beans to expert brewing techniques,
                            we ensure each cup delivers the perfect balance of flavor
                            and aroma.</p>
                            <div className='flex py-1 items-center gap-1'>
                                <FaRegCheckCircle />
                                <p> Premium quality coffee beans</p>
                            </div>
                            <div className='flex py-1 items-center gap-1'>
                                <FaRegCheckCircle />
                                <p> Freshly brewed to order</p>
                            </div>
                            <div className='flex py-1 items-center gap-1'>
                                <FaRegCheckCircle />
                                <p> Skilled baristas with passion</p>
                            </div>
                            <div className='flex py-1 items-center gap-1'>
                                <FaRegCheckCircle />
                                <p> A variety of brewing methods</p>
                            </div>
                            <Link to='/menu' className='flex items-center mt-3 gap-1 border-2 py-2 px-3 max-w-45 text-amber-500 border-white rounded-xl justify-center'>
                                Explore Menu
                                <LuCoffee />
                            </Link>
                        
                    </div>
                </div>
                </div>
            </section>
            <section>
                <div className='max-w-7xl mx-auto flex flex-col gap-5 py-5'>
                    <h1 className='text-center underline text-amber-800 text-2xl'>WHY CHOOSE BREW BLISS?</h1>
                    <div className='py-4 flex justify-between'>
                        <div className='flex flex-col items-center justify-center max-w-70 text-center bg-orange-50 px-3 py-3'>
                            <PiCoffeeBeanFill className='text-amber-800 text-2xl'/>
                            <h1 className='text-amber-700 text-2xl font-semibold py-2'>Fresh Ingredients</h1>
                            <p>We use only the freshest ingredients for the 
                                best taste and quality
                            </p>
                        </div>
                        <div className='flex flex-col items-center justify-center max-w-70 text-center bg-orange-50 px-3 py-3'>
                            <FaAward className='text-amber-800 text-2xl'/>
                            <h1 className='text-amber-700 text-2xl font-semibold py-2'>Expert Baristas</h1>
                            <p>Our skilled baristas craft every drink with precision and care
                            </p>
                        </div>
                        <div className='flex flex-col items-center justify-center max-w-70 text-center bg-orange-50 px-3 py-3'>
                            <PiArmchairFill className='text-amber-800 text-2xl'/>
                            <h1 className='text-amber-700 text-2xl font-semibold py-2'>Cozy Ambience</h1>
                            <p>A warm and inviting space perfect for relaxing, working, or 
                                catching up.
                            </p>
                        </div>
                        <div className='flex flex-col items-center justify-center max-w-70 text-center bg-orange-50 px-3 py-3'>
                            <FaRegSmile className='text-amber-800 text-2xl'/>
                            <h1 className='text-amber-700 text-2xl font-semibold py-2'>Friendly Service</h1>
                            <p>We treat every guest like family and make your
                                experience memorable
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <section className='bg-black/85'>
                <div className='max-w-7xl mx-auto flex gap-5 py-2'>
                    <div className='max-w-95 py-2'>
                        <h1 className='underline text-amber-700 text-2xl'>OUR VALUES</h1>
                        <h1 className='text-amber-700 text-4xl py-3'>"Good coffee brings people together."</h1>
                        <p className='text-white'>At Brew Bliss, we value quality, honestly, and sustainability.
                            We are committed to supporting local suppliers, reducing our imapct
                            on the environment, and creating a positive experience for every 
                            guest.
                        </p>
                    </div>
                    <div className='flex justify-between py-5 w-full'>
                        <div className='flex flex-col gap-4 max-w-40'>
                            <div className='size-16 border-2 border-orange-50 rounded-full p-3'>
                                <FiAward className='text-orange-50 text-4xl'/>
                            </div>
                            <h1 className='text-orange-50 text-xl'>Quality</h1>
                            <p className='text-orange-50'>We never compromise on the quality of our
                                coffee and food.
                            </p>
                        </div>
                        <div className='flex flex-col gap-4 max-w-40 '>
                            <div className='size-16 border-2 border-orange-50 rounded-full p-3'>
                                <FaLeaf className='text-orange-50 text-4xl'/>
                            </div>
                            <h1 className='text-orange-50 text-xl'>Sustainability</h1>
                            <p className='text-orange-50'>We care for the planet and strive
                                for sustainable practices.
                            </p>
                        </div>
                        <div className='flex flex-col gap-4 max-w-40 '>
                            <div className='size-16 border-2 border-orange-50 rounded-full p-3'>
                                <FaHandsHelping className='text-orange-50 text-4xl'/>
                            </div>
                            <h1 className='text-orange-50 text-xl'>Hospitality</h1>
                            <p className='text-orange-50'>We welcome everyone with warmth and 
                                genuine kindness
                            </p>
                        </div>
                        <div className='flex flex-col gap-4 max-w-40 '>
                            <div className='size-16 border-2 border-orange-50 rounded-full p-3'>
                                <FaCamera className='text-orange-50 text-4xl'/>
                            </div>
                            <h1 className='text-orange-50 text-xl'>Memorable Experience</h1>
                            <p className='text-orange-50'>We aim to create moments you'll want to 
                                come back for.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className='max-w-7xl mx-auto flex justify-center flex-col items-center gap-5 py-5'>
                    <h1 className='text-amber-800 underline text-2xl'>MEET OUR EXPERIENCE</h1>
                    <div className='flex justify-between w-full'>
                        <div className='max-w-75'>
                        <img src={exp1} className='object-center rounded-xl object-cover' alt="" />
                    </div>
                    <div className='max-w-75'>
                        <img src={exp2} className='object-center rounded-xl object-cover' alt="" />
                    </div>
                    <div className='max-w-75'>
                        <img src={exp3} className='object-center rounded-xl object-cover' alt="" />
                    </div>
                    <div className='max-w-75'>
                        <img src={exp4} className='object-center rounded-xl object-cover' alt="" />
                    </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default About
