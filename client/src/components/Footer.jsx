import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className='bg-gradient-to-br from-blue-100 via-white to-pink-100 text-gray-800'>
      {/* Main Footer Content */}
      <div className='pt-16 pb-8 px-6 md:px-16 lg:px-24 xl:px-32'>
        <div className='flex flex-wrap justify-between gap-12 md:gap-8'>
          {/* Company Info */}
          <div className='max-w-96'>
            <img src={assets.logo} alt="logo" className='mb-6 h-10 md:h-12' />
            <p className='text-gray-600 text-base leading-relaxed mb-6'>
              Empower your creativity with our AI tools. From writing to design, we help you create magic in seconds.
            </p>
          </div>

          {/* AI Tools */}
          <div>
            <h3 className='text-lg font-semibold text-pink-600 mb-4'>AI TOOLS</h3>
            <ul className='flex flex-col gap-2 text-gray-700'>
              <li><a href="/ai/write-article" className='hover:text-blue-600 transition'>Article Writer</a></li>
              <li><a href="/ai/blog-titles" className='hover:text-blue-600 transition'>Blog Titles</a></li>
              <li><a href="/ai/generate-images" className='hover:text-blue-600 transition'>Image Generator</a></li>
              <li><a href="/ai/remove-background" className='hover:text-blue-600 transition'>Background Removal</a></li>
              <li><a href="/ai/remove-object" className='hover:text-blue-600 transition'>Object Removal</a></li>
              <li><a href="/ai/review-resume" className='hover:text-blue-600 transition'>Resume Review</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className='text-lg font-semibold text-pink-600 mb-4'>COMPANY</h3>
            <ul className='flex flex-col gap-2 text-gray-700'>
              <li><a href="#" className='hover:text-blue-600 transition'>About Us</a></li>
              <li><a href="#" className='hover:text-blue-600 transition'>Careers</a></li>
              <li><a href="#" className='hover:text-blue-600 transition'>Blog</a></li>
              <li><a href="#" className='hover:text-blue-600 transition'>Affiliates</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className='max-w-80'>
            <h3 className='text-lg font-semibold text-pink-600 mb-4'>STAY UPDATED</h3>
            <p className='text-gray-600 mb-4'>
              Subscribe for updates, offers, and AI tips.
            </p>
            <div className='flex items-center mb-2'>
              <input 
                type="email" 
                className='bg-white border border-pink-300 rounded-l-md h-10 px-4 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-pink-400 w-full' 
                placeholder='Enter your email' 
              />
              <button className='bg-pink-500 hover:bg-pink-600 text-white px-4 h-10 rounded-r-md transition-all'>
                Subscribe
              </button>
            </div>
            <p className='text-xs text-gray-500'>
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='border-t border-pink-200 mt-4'>
        <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-4'>
          <div className='flex flex-col md:flex-row gap-4 items-center justify-between'>
            <p className='text-sm text-gray-500'>
              © {new Date().getFullYear()} <span className='text-pink-500 font-semibold'>IROSHAN_IT</span>. All rights reserved.
            </p>
            <div className='flex gap-4 text-sm text-gray-500'>
              <a href="#" className='hover:text-pink-500'>Privacy Policy</a>
              <a href="#" className='hover:text-pink-500'>Terms</a>
              <a href="#" className='hover:text-pink-500'>Sitemap</a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className='fixed bottom-6 right-6 bg-pink-500 hover:bg-pink-600 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-all z-50'
        aria-label="Back to top"
      >
        ↑
      </button>
    </footer>
  )
}

export default Footer
