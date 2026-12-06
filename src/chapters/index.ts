import rotation from './rotation'
import coriolis from './coriolis'
import orbit from './orbit'
import precession from './precession'
import tides from './tides'
import seismic from './seismic'
import type { ChapterDef } from './types'

export const chapters: ChapterDef[] = [rotation, coriolis, orbit, precession, tides, seismic]
