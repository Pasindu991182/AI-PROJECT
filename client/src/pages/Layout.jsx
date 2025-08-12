import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { Menu, X, Bell, Search, ChevronDown } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import { SignIn, useUser, UserButton } from '@clerk/clerk-react'

const Layout = () => {
  const [sidebar, setSidebar] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const { user, isLoaded } = useUser()

  // Loading state
  if (!isLoaded) {
    return (
      <div className='flex items-center justify-center h-screen bg-gray-50'>
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600 font-medium">Loading your workspace...</p>
        </div>
      </div>
    )
  }

  return user ? (
    <div className='flex flex-col h-screen bg-gray-50'>
      {/* Top Navigation Bar */}
      <nav className='w-full bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40'>
        <div className='flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16'>
          
          {/* Left Section - Logo & Mobile Menu */}
          <div className='flex items-center space-x-4'>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebar(!sidebar)}
              className='sm:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200'
              aria-label={sidebar ? 'Close menu' : 'Open menu'}
            >
              {sidebar ? (
                <X className='w-5 h-5 text-gray-700' />
              ) : (
                <Menu className='w-5 h-5 text-gray-700' />
              )}
            </button>

            {/* Logo */}
            <div 
              onClick={() => navigate('/')} 
              className='cursor-pointer flex items-center space-x-2'
            >
              <img 
                className='w-32 sm:w-44 h-auto' 
                src={assets.logo} 
                alt="AI Platform Logo" 
              />
            </div>
          </div>

          {/* Center Section - Search Bar (Hidden on mobile) */}
          <div className='hidden md:flex flex-1 max-w-md mx-8'>
            <div className='relative w-full'>
              <div className='absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none'>
                <Search className='w-4 h-4 text-gray-400' />
              </div>
              <input
                type='text'
                placeholder='Search tools, templates, or help...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200'
              />
            </div>
          </div>

          {/* Right Section - User Actions */}
          <div className='flex items-center space-x-3'>
            
            {/* Notifications */}
            <button className='relative p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200'>
              <Bell className='w-5 h-5 text-gray-600' />
              <span className='absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center'>
                <span className='w-1.5 h-1.5 bg-white rounded-full'></span>
              </span>
            </button>

            {/* User Profile */}
            <div className='flex items-center space-x-3'>
              <div className='hidden sm:block text-right'>
                <p className='text-sm font-medium text-gray-900'>
                  {user?.fullName || user?.firstName || 'User'}
                </p>
                <p className='text-xs text-gray-500'>
                  {user?.primaryEmailAddress?.emailAddress}
                </p>
              </div>
              
              {/* Clerk UserButton with custom styling */}
              <div className='rounded-full ring-2 ring-gray-200 hover:ring-blue-500 transition-all duration-200'>
                <UserButton 
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      avatarBox: "w-10 h-10",
                      userButtonPopoverCard: "shadow-lg border border-gray-200",
                      userButtonPopoverActions: "space-y-1"
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className='md:hidden px-4 pb-3'>
          <div className='relative'>
            <div className='absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none'>
              <Search className='w-4 h-4 text-gray-400' />
            </div>
            <input
              type='text'
              placeholder='Search...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none'
            />
          </div>
        </div>
      </nav>
      
      {/* Main Content Area */}
      <div className='flex flex-1 overflow-hidden'>
        {/* Sidebar */}
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
        
        {/* Main Content */}
        <main className='flex-1 overflow-y-auto bg-gray-50'>
          <div className='min-h-full'>
            <Outlet />
          </div>
        </main>

        {/* Mobile Overlay */}
        {sidebar && (
          <div 
            className='sm:hidden fixed inset-0 bg-gray-900 bg-opacity-50 z-30'
            onClick={() => setSidebar(false)}
          />
        )}
      </div>
    </div>
  ) : (
    // Sign In Page
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50'>
      <div className='flex flex-col items-center justify-center min-h-screen px-4'>
        
        {/* Logo Section */}
        <div className='mb-8 text-center'>
          <img 
            className='w-48 mx-auto mb-6' 
            src={assets.logo} 
            alt="AI Platform Logo" 
          />
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>
            Welcome to AI Platform
          </h1>
          <p className='text-gray-600 max-w-md'>
            Sign in to access powerful AI tools for content creation, image generation, and more.
          </p>
        </div>

        {/* Sign In Component */}
        <div className='w-full max-w-md'>
          <div className='bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden'>
            <div className='px-8 py-6'>
              <SignIn 
                appearance={{
                  elements: {
                    formButtonPrimary: 
                      'bg-blue-600 hover:bg-blue-700 text-sm normal-case',
                    card: 'shadow-none',
                    headerTitle: 'hidden',
                    headerSubtitle: 'hidden',
                    socialButtonsIconButton: 
                      'border-gray-300 hover:bg-gray-50',
                    formFieldInput: 
                      'rounded-lg border-gray-300 focus:ring-blue-500',
                    footerActionLink: 'text-blue-600 hover:text-blue-700'
                  }
                }}
                routing="path"
                path="/sign-in"
                redirectUrl="/ai"
              />
            </div>
          </div>
        </div>

        {/* Features Preview */}
        <div className='mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto px-4'>
          <div className='text-center p-6 bg-white rounded-xl shadow-sm border border-gray-200'>
            <div className='w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4'>
              <Search className='w-6 h-6 text-blue-600' />
            </div>
            <h3 className='font-semibold text-gray-900 mb-2'>AI Content Creation</h3>
            <p className='text-sm text-gray-600'>Generate articles, blog posts, and creative content with advanced AI</p>
          </div>
          
          <div className='text-center p-6 bg-white rounded-xl shadow-sm border border-gray-200'>
            <div className='w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4'>
              <Bell className='w-6 h-6 text-purple-600' />
            </div>
            <h3 className='font-semibold text-gray-900 mb-2'>Image Generation</h3>
            <p className='text-sm text-gray-600'>Create stunning visuals and edit images with AI-powered tools</p>
          </div>
          
          <div className='text-center p-6 bg-white rounded-xl shadow-sm border border-gray-200'>
            <div className='w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4'>
              <Menu className='w-6 h-6 text-green-600' />
            </div>
            <h3 className='font-semibold text-gray-900 mb-2'>Smart Templates</h3>
            <p className='text-sm text-gray-600'>Access pre-built templates for faster content creation</p>
          </div>
        </div>

        {/* Footer */}
        <div className='mt-12 text-center text-sm text-gray-500'>
          <p>© 2025 AI Platform. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default Layout