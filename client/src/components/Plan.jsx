import React from 'react'
import { PricingTable } from '@clerk/clerk-react'

const Plan = () => {
  return (
    <section className='px-4 sm:px-20 xl:px-32 py-24 bg-gradient-to-b from-white to-gray-50'>
      <div className='max-w-6xl mx-auto'>
        {/* Header Section */}
        <div className='text-center mb-16'>
          <div className='inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6'>
            <span className='w-2 h-2 bg-primary rounded-full animate-pulse'></span>
            Choose Your Plan
          </div>
          
          <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight'>
            Simple <span className='text-primary'>Pricing</span>
          </h2>
          
          <p className='text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
            Start free and upgrade as you grow. Get access to powerful AI tools 
            with flexible pricing that scales with your needs.
          </p>
        </div>

        {/* Pricing Table Container */}
        <div className='bg-gradient-to-br from-white via-blue-50/30 to-purple-50/20 rounded-3xl shadow-2xl border border-gray-200 p-12 sm:p-16 hover:shadow-3xl transition-all duration-500 backdrop-blur-sm'>
          <div className='[&_.cl-pricingTable]:w-full [&_.cl-pricingTable]:max-w-none [&_.cl-pricingTable]:gap-8'>
            {/* Increased card sizes and spacing */}
            <div className='[&_.cl-pricingTable-card]:bg-gradient-to-br [&_.cl-pricingTable-card]:from-white [&_.cl-pricingTable-card]:via-gray-50/50 [&_.cl-pricingTable-card]:to-blue-50/30 [&_.cl-pricingTable-card]:border-2 [&_.cl-pricingTable-card]:border-gray-300/60 [&_.cl-pricingTable-card]:rounded-3xl [&_.cl-pricingTable-card]:shadow-xl [&_.cl-pricingTable-card]:hover:shadow-2xl [&_.cl-pricingTable-card]:hover:scale-110 [&_.cl-pricingTable-card]:transition-all [&_.cl-pricingTable-card]:duration-300 [&_.cl-pricingTable-card]:p-10 [&_.cl-pricingTable-card]:min-h-[500px] [&_.cl-pricingTable-card]:backdrop-blur-sm'>
              {/* Enhanced popular plan styling */}
              <div className='[&_.cl-pricingTable-popularPlan]:border-primary [&_.cl-pricingTable-popularPlan]:border-3 [&_.cl-pricingTable-popularPlan]:bg-gradient-to-br [&_.cl-pricingTable-popularPlan]:from-primary/10 [&_.cl-pricingTable-popularPlan]:via-blue-50 [&_.cl-pricingTable-popularPlan]:to-purple-50/40 [&_.cl-pricingTable-popularPlan]:shadow-2xl [&_.cl-pricingTable-popularPlan]:scale-110 [&_.cl-pricingTable-popularPlan]:relative [&_.cl-pricingTable-popularPlan]:ring-4 [&_.cl-pricingTable-popularPlan]:ring-primary/20'>
                {/* Enhanced button styling */}
                <div className='[&_.cl-pricingTable-button]:bg-gradient-to-r [&_.cl-pricingTable-button]:from-primary [&_.cl-pricingTable-button]:to-blue-600 [&_.cl-pricingTable-button]:hover:from-primary/90 [&_.cl-pricingTable-button]:hover:to-blue-700 [&_.cl-pricingTable-button]:text-white [&_.cl-pricingTable-button]:font-bold [&_.cl-pricingTable-button]:py-4 [&_.cl-pricingTable-button]:px-12 [&_.cl-pricingTable-button]:rounded-2xl [&_.cl-pricingTable-button]:transition-all [&_.cl-pricingTable-button]:duration-300 [&_.cl-pricingTable-button]:hover:shadow-xl [&_.cl-pricingTable-button]:hover:scale-105 [&_.cl-pricingTable-button]:text-lg'>
                  {/* Enhanced typography */}
                  <div className='[&_.cl-pricingTable-planName]:text-3xl [&_.cl-pricingTable-planName]:sm:text-4xl [&_.cl-pricingTable-planName]:font-bold [&_.cl-pricingTable-planName]:text-gray-900 [&_.cl-pricingTable-planName]:mb-6 [&_.cl-pricingTable-planName]:text-center'>
                    <div className='[&_.cl-pricingTable-price]:text-5xl [&_.cl-pricingTable-price]:sm:text-6xl [&_.cl-pricingTable-price]:font-bold [&_.cl-pricingTable-price]:text-gray-900 [&_.cl-pricingTable-price]:mb-4 [&_.cl-pricingTable-price]:text-center'>
                      {/* Enhanced features styling */}
                      <div className='[&_.cl-pricingTable-features]:space-y-4 [&_.cl-pricingTable-features]:mb-10 [&_.cl-pricingTable-features]:text-lg'>
                        <div className='[&_.cl-pricingTable-feature]:flex [&_.cl-pricingTable-feature]:items-center [&_.cl-pricingTable-feature]:gap-4 [&_.cl-pricingTable-feature]:text-gray-700 [&_.cl-pricingTable-feature]:font-medium [&_.cl-pricingTable-feature]:py-2'>
                          <PricingTable />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className='text-center mt-20'>
          <div className='bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-3xl p-12 border-2 border-gradient-to-r border-purple-200/50 shadow-xl backdrop-blur-sm'>
            <h3 className='text-3xl font-bold text-gray-900 mb-6'>
              Need a Custom Solution?
            </h3>
            <p className='text-lg text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed'>
              Contact our sales team for enterprise pricing, custom integrations, 
              and volume discounts tailored to your organization's specific requirements.
            </p>
            <div className='flex flex-col sm:flex-row gap-6 items-center justify-center'>
              <button className='bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 text-white px-12 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105'>
                Contact Sales Team
              </button>
              <button className='text-gray-600 hover:text-primary font-semibold text-lg transition-colors hover:underline'>
                Compare All Features →
              </button>
            </div>
          </div>

          {/* Enhanced Trust Indicators */}
          <div className='flex flex-wrap items-center justify-center gap-12 mt-16'>
            <div className='flex items-center gap-3 text-gray-600 hover:text-primary transition-colors group'>
              <div className='w-8 h-8 bg-gradient-to-r from-green-100 to-green-200 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform'>
                <span className='text-green-600 text-sm font-bold'>✓</span>
              </div>
              <span className='font-medium'>No Setup Fees</span>
            </div>
            <div className='flex items-center gap-3 text-gray-600 hover:text-primary transition-colors group'>
              <div className='w-8 h-8 bg-gradient-to-r from-blue-100 to-blue-200 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform'>
                <span className='text-blue-600 text-sm'>🔒</span>
              </div>
              <span className='font-medium'>Bank-Level Security</span>
            </div>
            <div className='flex items-center gap-3 text-gray-600 hover:text-primary transition-colors group'>
              <div className='w-8 h-8 bg-gradient-to-r from-purple-100 to-purple-200 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform'>
                <span className='text-purple-600 text-sm'>💳</span>
              </div>
              <span className='font-medium'>Cancel Anytime</span>
            </div>
            <div className='flex items-center gap-3 text-gray-600 hover:text-primary transition-colors group'>
              <div className='w-8 h-8 bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform'>
                <span className='text-yellow-600 text-sm'>⭐</span>
              </div>
              <span className='font-medium'>Premium Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Plan