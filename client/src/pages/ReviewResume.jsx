import React, { useState } from 'react'
import { FileText, Scissors, Sparkles } from 'lucide-react'
import Markdown from 'react-markdown'

const ReviewResume = () => {
  const [input, setInput] = useState(null)
  const [result, setResult] = useState(null)

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    // Simulate processing
    setResult(`### Resume Review\n\n✅ Uploaded: **${input?.name}**\n\n- Your resume has been successfully received.\n- We’ll analyze formatting, structure, and keyword usage shortly.`)
  }

  return (
    <div className='h-full overflow-y-auto p-6 flex flex-col md:flex-row gap-6 text-slate-700 bg-gray-50'>

      {/* Left Column: Upload Form */}
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-xl p-6 bg-white rounded-xl border border-gray-200 shadow-sm space-y-6'
      >
        <div className='flex items-center gap-2 text-[var(--color-primary)]'>
          <Sparkles className='w-5 h-5 text-[#8E37EB]' />
          <h1 className='text-lg font-semibold'>Resume Review</h1>
        </div>

        {/* File Input */}
        <div>
          <label className='block text-sm font-medium mb-1' htmlFor='resumeUpload'>
            Upload Resume
          </label>
          <input
            id='resumeUpload'
            type='file'
            accept='application/pdf'
            onChange={(e) => setInput(e.target.files[0])}
            className='w-full p-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]'
            required
          />
          <p className='text-xs text-slate-500 mt-1'>Supports PDF format only.</p>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type='submit'
            className='mt-2 inline-flex items-center gap-2 px-4 py-2 text-sm text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 rounded-md transition'
          >
            <FileText className='w-4 h-4' />
            Review Resume
          </button>
        </div>
      </form>

      {/* Right Column: Output Preview */}
      <div className='w-full md:flex-1 p-6 bg-white rounded-xl border border-gray-200 shadow-sm min-h-[300px]'>
        <div className='flex items-center gap-3 mb-6'>
          <Scissors className='text-[var(--color-primary)]' />
          <h1 className='text-xl font-semibold text-slate-800'>Review Result</h1>
        </div>

        <div className='max-h-48 overflow-y-auto text-sm text-slate-700 whitespace-pre-line mt-2'>
          {result ? (
            <Markdown className='prose max-w-none reset-tw'>{result}</Markdown>
          ) : (
            <div className='text-sm flex flex-col items-center gap-5 text-gray-400 text-center'>
              <FileText className='w-9 h-9' />
              <p>Upload your resume and click "Review Resume" to begin.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ReviewResume
