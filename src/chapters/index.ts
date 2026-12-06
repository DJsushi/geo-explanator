import rotation from './rotation'
import shape from './shape'
import coriolis from './coriolis'
import orbit from './orbit'
import precession from './precession'
import tides from './tides'
import seismic from './seismic'
import type { ChapterDef } from './types'

export const chapters: ChapterDef[] = [rotation, shape, coriolis, orbit, precession, tides, seismic]
