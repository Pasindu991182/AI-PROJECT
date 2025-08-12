import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'

const Navbar = () => {
  const navigate = useNavigate()
  const { user } = useUser()
  const { openSignIn } = useClerk()
  
  return (
    <nav className='fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-md bg-white/95 border-b border-gray-100 shadow-sm'>
      <div className='flex justify-between items-center py-4 px-4 sm:px-20 xl:px-32'>
        <img 
          src={assets.logo} 
          alt="logo" 
          className='w-32 sm:w-44 cursor-pointer hover:opacity-80 transition-opacity' 
          onClick={() => navigate('/')} 
        />
        
        {user ? (
          <div className='flex items-center gap-4'>
            <span className='text-sm text-gray-600 hidden sm:block'>
              Welcome back, {user.firstName || 'User'}
            </span>
            <UserButton 
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10"
                }
              }}
            />
          </div>
        ) : (
          <button
            onClick={() => openSignIn()}
            className='group flex items-center gap-2 rounded-full text-sm font-medium bg-primary text-white px-6 py-2.5 hover:bg-primary/90 hover:shadow-lg transform hover:scale-105 transition-all duration-200'
          >
            Get Started 
            <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
          </button>
        )}
      </div>
    </nav>
  )
}

export default Navbar