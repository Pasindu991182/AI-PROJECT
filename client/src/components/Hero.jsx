import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { Play, Sparkles } from 'lucide-react'

const Hero = () => {
  const navigate = useNavigate()
  
  return (
    <div className='relative px-4 sm:px-20 xl:px-32 flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 bg-[url(/gradientBackground.png)] bg-cover bg-no-repeat min-h-screen pt-24 pb-12'>
      {/* Floating elements for visual interest */}
      <div className='absolute top-20 left-10 w-20 h-20 bg-blue-200/30 rounded-full blur-xl animate-pulse'></div>
      <div className='absolute bottom-20 right-10 w-32 h-32 bg-purple-200/30 rounded-full blur-xl animate-pulse delay-1000'></div>
      
      <div className='text-center mb-12 max-w-5xl relative z-10'>
        <div className='inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-600 mb-6 border border-gray-200'>
          <Sparkles className='w-4 h-4 text-primary' />
          <span>Powered by Advanced AI Technology</span>
        </div>
        
        <h1 className='text-4xl sm:text-6xl md:text-7xl 2xl:text-8xl font-bold mx-auto leading-[1.1] mb-8 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent'>
          Create Amazing Content <br />
          with <span className='bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent'>AI TOOLS</span>
        </h1>
        
        <p className='text-lg sm:text-xl max-w-2xl mx-auto text-gray-600 leading-relaxed mb-12'>
          Transform your ideas into stunning content with our powerful AI-driven tools. 
          Generate articles, images, and more in seconds with professional quality results.
        </p>
      </div>
      
      <div className='flex flex-col sm:flex-row gap-6 items-center justify-center mb-16 relative z-10'>
        <button 
          onClick={() => navigate('/ai')}
          className='group bg-primary text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3'
        >
          Start Creating Now
          <div className='w-2 h-2 bg-white rounded-full group-hover:w-6 group-hover:h-6 group-hover:bg-white/20 transition-all duration-300'></div>
        </button>
        
        <button 
          onClick={() => navigate('/')}
          className='group flex items-center gap-3 border-2 border-gray-300 text-gray-700 px-10 py-4 rounded-full font-semibold text-lg hover:bg-white hover:shadow-xl hover:border-primary/30 transition-all duration-300'
        >
          <Play className='w-5 h-5 group-hover:text-primary transition-colors' />
          Watch Demo
        </button>
      </div>
      
      <div className='flex items-center gap-6 text-gray-600 relative z-10'>
        <div className='flex items-center gap-3'>
          <img src={assets.user_group} alt="Users" className='h-10 opacity-80' />
          <div>
            <p className='font-semibold text-gray-800'>10,000+ Users</p>
            <p className='text-sm'>Trusted worldwide</p>
          </div>
        </div>
        
        <div className='hidden sm:flex items-center gap-8 ml-8'>
          <div className='text-center'>
            <div className='text-2xl font-bold text-primary'>99%</div>
            <div className='text-xs text-gray-500'>Satisfaction</div>
          </div>
          <div className='text-center'>
            <div className='text-2xl font-bold text-primary'>24/7</div>
            <div className='text-xs text-gray-500'>Support</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero