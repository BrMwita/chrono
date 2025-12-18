import React from 'react'

function LoadingSpinner({ size = 'medium', text = 'Loading...' }) {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  }

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`${sizeClasses[size]} border-4 border-bg-light border-t-primary rounded-full animate-spin`}></div>
      {text && <p className="mt-4 text-text-muted">{text}</p>}
    </div>
  )
}

export default LoadingSpinner
