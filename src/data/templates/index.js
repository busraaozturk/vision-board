// @ts-check
import boards from './boards.js'
import collections from './collections.js'

export const TEMPLATES = { ...boards, ...collections }
export const TEMPLATE_KEYS = ['word', 'six', 'lock', 'travel', 'mood', 'months']
