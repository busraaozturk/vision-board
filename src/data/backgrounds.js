// @ts-check
import { TEXTURES } from '../engine/textures.js'

/**
 * Pano zemin seçenekleri, gruplu. `value`: 'paper', '#rrggbb' ya da 'tex:<kimlik>'.
 * Görünen adlar strings.js → boardBar.backgroundNames (kimliğe göre).
 * @type {{ group: 'colors' | 'textures', options: { id: string, value: string }[] }[]}
 */
export const BACKGROUND_GROUPS = [
  {
    group: 'colors',
    options: [
      { id: 'white', value: '#ffffff' },
      { id: 'cream', value: '#f3ead8' },
      { id: 'sand', value: '#e8dcc8' },
      { id: 'blush', value: '#f6c9c0' },
      { id: 'peach', value: '#f8d5c0' },
      { id: 'mustard', value: '#e3b65b' },
      { id: 'coral', value: '#ff5a36' },
      { id: 'terracotta', value: '#c9715a' },
      { id: 'rose', value: '#d9a5a8' },
      { id: 'lilac', value: '#e6e0ff' },
      { id: 'lavender', value: '#cdbfe3' },
      { id: 'mint', value: '#cfe8dc' },
      { id: 'sage', value: '#c9d6c3' },
      { id: 'olive', value: '#8a9a6b' },
      { id: 'sky', value: '#cfe0ef' },
      { id: 'denim', value: '#5b7aa3' },
      { id: 'navy', value: '#1e2a4a' },
      { id: 'pine', value: '#2f4a3d' },
      { id: 'wine', value: '#6b2237' },
      { id: 'plum', value: '#4b2e4f' },
      { id: 'charcoal', value: '#262626' },
    ],
  },
  {
    group: 'textures',
    options: [
      { id: 'paper', value: 'paper' },
      ...TEXTURES.map(({ id }) => ({ id, value: `tex:${id}` })),
    ],
  },
]
