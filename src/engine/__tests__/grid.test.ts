import { describe, expect, it } from 'vitest'

import { neighboursOf } from '../grid'

const asKeys = (positions: { row: number; col: number }[]) =>
  positions.map((p) => `${p.row}:${p.col}`).sort()

describe('square grid', () => {
  it('gives 8 neighbours in the middle', () => {
    expect(neighboursOf('square', { row: 2, col: 2 }, 5, 5)).toHaveLength(8)
  })

  it('gives 3 neighbours in a corner', () => {
    expect(asKeys(neighboursOf('square', { row: 0, col: 0 }, 5, 5))).toEqual(['0:1', '1:0', '1:1'])
  })
})

describe('hex grid (offset rows)', () => {
  it('even rows neighbour the columns to the left above/below', () => {
    expect(asKeys(neighboursOf('hex', { row: 2, col: 2 }, 5, 5))).toEqual([
      '1:1',
      '1:2',
      '2:1',
      '2:3',
      '3:1',
      '3:2',
    ])
  })

  it('odd rows neighbour the columns to the right above/below', () => {
    expect(asKeys(neighboursOf('hex', { row: 1, col: 1 }, 5, 5))).toEqual([
      '0:1',
      '0:2',
      '1:0',
      '1:2',
      '2:1',
      '2:2',
    ])
  })

  it('clips at the edges', () => {
    expect(asKeys(neighboursOf('hex', { row: 0, col: 0 }, 5, 5))).toEqual(['0:1', '1:0'])
  })
})
