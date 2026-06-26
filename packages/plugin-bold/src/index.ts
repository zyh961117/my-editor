import { toggleMark } from 'prosemirror-commands'
import { keymap } from 'prosemirror-keymap'
import type { Plugin, Schema } from '@my-editor/core'

export function boldPlugin(schema: Schema): Plugin {
  if (!schema.marks.strong) {
    throw new Error('boldPlugin requires a schema with a "strong" mark')
  }
  return keymap({
    'Mod-b': toggleMark(schema.marks.strong),
    'Mod-B': toggleMark(schema.marks.strong),
  })
}
