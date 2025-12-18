import React from 'react'
import SoundParticle from './SoundParticle'
import GlobalSoundscape from './GlobalSoundscape'
import AudioVisualizer from './AudioVisualizer'

function SoundCanvas() {
  return (
    <div className="sound-canvas">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <GlobalSoundscape />
        </div>
        <div>
          <SoundParticle />
        </div>
      </div>
      
      <div className="mt-6">
        <AudioVisualizer />
      </div>
    </div>
  )
}

export default SoundCanvas
