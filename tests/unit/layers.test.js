import { describe, expect, it } from 'vitest'
import { moveLayer } from '../../src/engine/layers.js'

const make = () => [
  { id: 'a', z: 1 },
  { id: 'b', z: 2 },
  { id: 'c', z: 3 },
]
const order = (items) => [...items].sort((x, y) => x.z - y.z).map((item) => item.id)

describe('moveLayer', () => {
  it.each([
    ['a', 'top', ['b', 'c', 'a']],
    ['c', 'bottom', ['c', 'a', 'b']],
    ['a', 'up', ['b', 'a', 'c']],
    ['c', 'down', ['a', 'c', 'b']],
  ])('%s %s', (id, op, expected) => {
    const items = make()
    moveLayer(items, id, op)
    expect(order(items)).toEqual(expected)
  })
})
