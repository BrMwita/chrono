import React, { useState } from 'react'
import Plant3DViewer from './Plant3DViewer'
import PlantEvolution from './PlantEvolution'
import PlantCarePanel from './PlantCarePanel'
import usePlantGrowth from '../../hooks/usePlantGrowth'

function PetPlant() {
  const { plantState, waterPlant, feedPlant, mutatePlant } = usePlantGrowth()
  const [activeTab, setActiveTab] = useState('care')

  return (
    <div className="pet-plant">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3D Plant Viewer */}
        <div className="lg:col-span-2">
          <Plant3DViewer plantState={plantState} />
        </div>

        {/* Plant Care Panel */}
        <div>
          <PlantCarePanel 
            plantState={plantState}
            onWater={waterPlant}
            onFeed={feedPlant}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </div>

      {/* Plant Evolution Timeline */}
      <div className="mt-6">
        <PlantEvolution 
          plantState={plantState}
          onMutate={mutatePlant}
        />
      </div>
    </div>
  )
}

export default PetPlant
