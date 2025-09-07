import React from 'react'
import { deriveLifeDays } from '../lib/time'
import ProgressBarViz from '../viz/ProgressBarViz'
import CubeViz from '../viz/CubeViz'
import SpiralViz from '../viz/SpiralViz'
import WeekendsViz from '../viz/WeekendsViz'
import type { VizType, DisplayDensity } from '../lib/share'

export type VizContainerProps = {
  ageYears: number
  expectancyYears: number
  viz: VizType
  density?: DisplayDensity
}

export default function VizContainer({
  ageYears,
  expectancyYears,
  viz,
  density = 'auto',
}: VizContainerProps) {
  const derived = deriveLifeDays(ageYears, expectancyYears)

  if (viz === 'cube') {
    return <CubeViz {...derived} density={density} />
  }
  if (viz === 'spiral') {
    return <SpiralViz {...derived} />
  }
  if (viz === 'weekends') {
    return <WeekendsViz {...derived} />
  }

  return <ProgressBarViz {...derived} />
}
