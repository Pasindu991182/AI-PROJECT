import React from 'react'
import { AiToolsData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import { ArrowRight, Lock } from 'lucide-react'

const AiTools = () => {
  const navigate = useNavigate()
  const { user } = useUser()

  return (
    <section className='px-4 sm:px-20 xl:px-32 py-24 bg-gradient-to-b from-white to-gray-50'>
      <div className='max-w-6xl mx-auto'>
        {/* Header Section */}
        <div className='text-center mb-16'>
          <div className='inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6'>
            <span className='w-2 h-2 bg-primary rounded-full animate-pulse'></span>
            AI-Powered Solutions
          </div>
          
          <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight'>
            Powerful <span className='text-primary'>AI Tools</span>
          </h2>
          
          <p className='text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
            Unleash your creativity with our comprehensive suite of AI tools designed 
            to streamline your workflow and enhance productivity.
          </p>
        </div>

        {/* Tools Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
          {AiToolsData.map((tool, index) => (
            <div 
              key={index} 
              onClick={() => {
                console.log('Clicking tool:', tool.title, 'Path:', tool.path, 'User:', !!user)
                if (user) {
                  navigate(tool.path)
                } else {
                  alert('Please login to access this tool')
                }
              }}
              className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-primary/20 ${
                user ? 'hover:scale-105' : 'opacity-75'
              }`}
            >
              {/* Tool Icon */}
              <div className='mb-6'>
                <div 
                  className='w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300'
                  style={{
                    background: `linear-gradient(135deg, ${tool.bg.from}, ${tool.bg.to})`
                  }}
                >
                  <tool.Icon className='w-8 h-8 text-white' />
                </div>
              </div>

              {/* Content */}
              <div className='mb-6'>
                <h3 className='text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors'>
                  {tool.title}
                </h3>
                <p className='text-gray-600 leading-relaxed'>
                  {tool.description}
                </p>
              </div>

              {/* Action Area */}
              <div className='flex items-center justify-between'>
                {user ? (
                  <div className='flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all'>
                    <span>Try Now</span>
                    <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
                  </div>
                ) : (
                  <div className='flex items-center gap-2 text-gray-400'>
                    <Lock className='w-4 h-4' />
                    <span className='text-sm'>Login Required</span>
                  </div>
                )}
              </div>

              {/* Hover Effect */}
              <div className='absolute inset-0 bg-gradient-to-r from-primary/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none'></div>
              
              {/* Popular Badge for first item */}
              {index === 0 && (
                <div className='absolute -top-3 -right-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full'>
                  Popular
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        {!user && (
          <div className='text-center mt-16'>
            <div className='bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-2xl p-8 border border-primary/20'>
              <h3 className='text-2xl font-bold text-gray-900 mb-4'>
                Ready to Get Started?
              </h3>
              <p className='text-gray-600 mb-6'>
                Join thousands of creators using our AI tools to boost their productivity.
              </p>
              <button className='bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary/90 hover:shadow-xl transition-all duration-300'>
                Sign Up Free
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default AiTools