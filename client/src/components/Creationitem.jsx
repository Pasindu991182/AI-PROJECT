import React, { useState } from 'react'
import Markdown from 'react-markdown'

const Creationitem = ({ item }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className='p-4 max-w-5xl text-sm bg-white border border-gray-200 rounded-lg cursor-pointer transition-shadow hover:shadow'
    >
      <div className='flex justify-between items-center gap-4'>
        <div>
          <h2 className='font-semibold text-gray-800'>{item.prompt}</h2>
          <p className='text-gray-500'>
            {item.type} - {new Date(item.created_at).toLocaleTimeString()}
          </p>
        </div>
        <button className='px-4 py-1 text-xs bg-gray-100 rounded-full'>
          {item.type}
        </button>
      </div>

      {expanded && (
        <div className='mt-3'>
          {item.type === 'image' ? (
            <img
              src={item.content}
              alt='creation'
              className='w-full max-w-md rounded'
            />
          ) : (
            <div className='max-h-48 overflow-y-auto text-sm text-slate-700 whitespace-pre-line mt-2'>
                <div className='reset-tw'>
                <Markdown>
                    {item.content}
                </Markdown>
                </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Creationitem
