import React from 'react'
import { X } from 'lucide-react'

export function Modal ({ isOpen, onClose, title, content }) {
  if (!isOpen) {
    return null
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose()
    }
  }

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50'
      onClick={onClose}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
      role='dialog'
      aria-modal='true'
    >
      <div
  className='relative w-full max-w-lg p-8 bg-card text-card-foreground rounded-lg shadow-lg'
  onClick={(e) => e.stopPropagation()}
>
  <div className='flex items-start justify-between'>
    <h2 className='text-xl font-semibold'>{title}</h2>
    <button
      onClick={onClose}
      className='p-1 rounded-full hover:bg-accent'
      aria-label='Close modal'
    >
      <X size={24} />
    </button>
  </div>
  <div className='mt-4'>{content}</div>
</div>
    </div>
  )
}

