import React from 'react'
import SpotifyHome from '../assets/home.svg'
import SpotifyLogo from '../assets/spotify.svg'
import SpotifySearch from '../assets/search.svg'
import SpotifyCart from '../assets/cart.svg'
import SpotifyDownArrow from '../assets/Down.svg'

const Navbar = () => {
  return (
    <div className=''>
        <div className='flex justify-between items-center bg-black h-16'>
            <div className='flex justify-center items-center gap-5 ml-8'>
                <img className='invert w-8 h-8' src={SpotifyLogo} alt="" />
                
                <div className='bg-[#282828] hover:bg-[#3e3d3d] rounded-full p-2 ml-3 duration-200 cursor-pointer'>
                    <img className='invert w-8 h-8 p-1' src={SpotifyHome} alt="" />
                </div>
                
                <div className='flex justify-between items-center bg-[#1F1F1F] rounded-full w-110 hover:bg-[#2A2A2A] transition ease-in-out duration-400 h-12 hover:border hover:border-white/10'>
                    <img className='invert w-6 h-7 ml-3 opacity-50 hover:opacity-100 cursor-pointer duration-200' src={SpotifySearch} alt="" />
                    <input className='text-white p-2 m-2 w-100 font-semibold font-sans' type="text" name="searchbar" id="searchbar" placeholder='What do you want to play?' />
                    <div className='w-0.5 h-7 bg-[#7C7C7C]'></div>
                    <img className='invert w-6 h-6 ml-3 opacity-50 hover:opacity-100 cursor-pointer duration-200 mr-3' src={SpotifyCart} alt="" />
                </div>
            </div>

            <div className='flex justify-center items-center font-bold'>
                <div className='space-x-2 text-[#747474] mr-2'>
                    <button className='hover:text-white  cursor-pointer'>Premium</button>
                    <button className='hover:text-white  cursor-pointer'>Support</button>
                    <button className='hover:text-white  cursor-pointer'>Download</button>
                </div>

                <div className='w-0.5 h-7 bg-[#ffffffa4] m-8'></div>

                <div className='flex justify-center items-center space-x-10 text-sm text-[#747474]'>
                    <div className='flex justify-center items-center space-x-2 mr-2'>
                        <img className='w-4 h-4 invert opacity-50 hover:opacity-100  cursor-pointer' src={SpotifyDownArrow} alt="" />
                        <button className='hover:text-white  cursor-pointer'>Install App</button>
                    </div>

                    <button  className='hover:text-white m-3 cursor-pointer'>Sign up</button>
                </div>

                <button className='bg-white text-black p-4 m-1 w-28 py-3 rounded-4xl font-bold'>Log in</button>
            </div>
        </div>
    </div>
  )
}

export default Navbar
