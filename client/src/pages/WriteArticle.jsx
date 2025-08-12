import { Edit, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

const WriteArticle = () => {
  const articleLength = [
    { length: 800, text: 'Short (500–800 words)' },
    { length: 1200, text: 'Medium (800–1200 words)' },
    { length: 1600, text: 'Long (1200+ words)' },
  ]

  const [selectedLength, setSelectedLength] = useState(articleLength[0])
  const [input, setInput] = useState('')

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    // future API or processing
  }

  return (
    <div className='h-full overflow-y-auto p-6 flex flex-col md:flex-row gap-6 text-slate-700 bg-gray-50'>

      {/* Left Column: Configuration Form */}
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-xl p-6 bg-white rounded-xl border border-gray-200 shadow-sm space-y-6'
      >
        <div className='flex items-center gap-2 text-[var(--color-primary)]'>
          <Sparkles className='w-5 h-5' />
          <h1 className='text-lg font-semibold'>Article Configuration</h1>
        </div>

        {/* Input Field */}
        <div>
          <label className='block text-sm font-medium mb-1' htmlFor='articleTopic'>
            Topic
          </label>
          <input
            id='articleTopic'
            type='text'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className='w-full p-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]'
            placeholder='The future of artificial intelligence is...'
            required
          />
        </div>

        {/* Article Length Options */}
        <div>
          <p className='text-sm font-medium mb-2'>Article Length</p>
          <div className='flex gap-3 flex-wrap'>
            {articleLength.map((item, index) => (
              <span
                key={index}
                className={`text-xs px-4 py-2 rounded-full border cursor-pointer transition-colors duration-200
                  ${selectedLength.text === item.text
                  ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-[var(--color-primary)]/50'
                  : 'text-gray-600 border-gray-300 hover:bg-gray-100'
                  }`}
                onClick={() => setSelectedLength(item)}
              >
                {item.text}
              </span>
            ))}
          </div>
          <br />
          <button
            type='submit'
            className='mt-2 inline-flex items-center gap-2 px-4 py-2 text-sm text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 rounded-md transition'
          >
            <Edit className='w-4 h-4' />
            Generate Article
          </button>
        </div>
      </form>

      {/* Right Column: Placeholder Preview */}
      <div className='w-full md:flex-1 p-6 bg-white rounded-xl border border-gray-200 shadow-sm min-h-[300px]'>
        <div className='flex items-center gap-3 mb-6'>
          <Edit className='text-[var(--color-primary)]' />
          <h1 className='text-xl font-semibold text-slate-800'>Generate Article</h1>
        </div>

        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400 text-center'>
            <Edit className='w-9 h-9' />
            <p>Enter a topic and click "Generate Article" to get started.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WriteArticle
