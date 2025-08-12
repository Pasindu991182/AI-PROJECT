import React, { useState } from 'react'
import { Sparkles, Image } from 'lucide-react'

const Generateimage = () => {
  const imageStyle = [
    'Realistic',
    'Ghibli style',
    'Anime style',
    'Cartoon style',
    'Fantasy style',
    'Realistic style',
    '3D style',
    'Portrait style'
  ]

  const [selectedStyle, setSelectedStyle] = useState('Realistic')
  const [input, setInput] = useState('')
  const [publish, setPublish] = useState(false)

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    console.log('Submitted:', input, selectedStyle)
    // API logic or image generation goes here
  }

  return (
    <div className='h-full overflow-y-auto p-6 flex flex-col md:flex-row gap-6 text-slate-700 bg-gray-50'>
      {/* Left: Form */}
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-xl p-6 bg-white rounded-xl border border-gray-200 shadow-sm space-y-6'
      >
        <div className='flex items-center gap-2 text-[var(--color-primary)]'>
          <Sparkles className='w-5 h-5 text-[#8E37EB]' />
          <h1 className='text-lg font-semibold'>AI Image Generator</h1>
        </div>

        {/* Input */}
        <div>
          <label className='block text-sm font-medium mb-1' htmlFor='imagePrompt'>
            Describe your Image
          </label>
          <textarea
            id='imagePrompt'
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className='w-full p-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]'
            placeholder='e.g., A futuristic city at sunset with flying cars'
            required
          />
        </div>

        {/* Styles */}
        <div>
          <p className='text-sm font-medium mb-2'>Choose Style</p>
          <div className='flex gap-3 flex-wrap'>
            {imageStyle.map((style, index) => (
              <span
                key={index}
                className={`text-xs px-4 py-2 rounded-full border cursor-pointer transition-colors duration-200
                  ${selectedStyle === style
                    ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-[var(--color-primary)]/50'
                    : 'text-gray-600 border-gray-300 hover:bg-gray-100'
                  }`}
                onClick={() => setSelectedStyle(style)}
              >
                {style}
              </span>
            ))}
          </div>

          <div className='my-6 flex items-center gap-2'>
            <label className='relative cursor-pointer'>
              <input type="checkbox" onChange={(e)=>setPublish(e.target.checked)}
              checked ={publish} className='sr-only peer'/>
              <div className='w-9 h-5 bg-slate-300 rounded-full peerchecked:bg-green-500 transition'></div>
              <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-4'></span>
            </label>
          </div>
          <button
            type='submit'
            className='mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 rounded-md transition'
          >
            <Image className='w-4 h-4' />
            Generate Image
          </button>
        </div>
      </form>

      {/* Right: Output Preview */}
      <div className='w-full md:flex-1 p-6 bg-white rounded-xl border border-gray-200 shadow-sm min-h-[300px]'>
        <div className='flex items-center gap-3 mb-6'>
          <Image className='text-[var(--color-primary)]' />
          <h1 className='text-xl font-semibold text-slate-800'>Image Preview</h1>
        </div>

        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400 text-center'>
            <Image className='w-9 h-9' />
            <p>Describe your image and click "Generate Image" to preview it here.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Generateimage
