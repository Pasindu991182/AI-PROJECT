import React, { useEffect, useState } from 'react'
import { dummyCreationData } from '../assets/assets'
import { Gem, Sparkles } from 'lucide-react'
import { Protect } from '@clerk/clerk-react'
import Creationitem from '../components/Creationitem'

const Dashboard = () => {
  const [creations, setCreations] = useState([])

  const getDashboardData = async () => {
    setCreations(dummyCreationData)
  }

  useEffect(() => {
    getDashboardData()
  }, [])

  return (
    <div className='h-full overflow-y-scroll p-6 bg-gray-50'>
      <div className='flex justify-start gap-4 flex-wrap'>

        {/* Total Creation Card */}
        <div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300'>
          <div>
            <p className='text-sm font-medium text-gray-600 mb-1'>Total Creation</p>
            <h2 className='text-2xl font-bold text-gray-900'>{creations.length}</h2>
          </div>
          <div className='p-3 bg-blue-100 rounded-xl'>
            <Sparkles className='w-5 h-5 text-blue-600' />
          </div>
        </div>

        {/* Active Plan Card */}
        <div className='flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300'>
          <div>
            <p className='text-sm font-medium text-gray-600 mb-1'>Active Plan</p>
            <h2 className='text-2xl font-bold text-gray-900 capitalize'>
              <Protect plan='premium' fallback="Free">Premium</Protect>
            </h2>
          </div>
          <div className='p-3 bg-yellow-100 rounded-xl'>
            <Gem className='w-5 h-5 text-yellow-600' />
          </div>
        </div>
      </div>

      {/* Recent Creations */}
      <div className='space-y-3'>
        <p className='mt-6 mb-4 font-semibold text-gray-700'>Recent Creations</p>
        {
          creations.map((item) => (
            <Creationitem key={item.id} item={item} />
          ))
        }
      </div>
    </div>
  )
}

export default Dashboard
