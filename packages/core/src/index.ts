import { Schema } from 'prosemirror-model'
import { EditorState, Plugin } from 'prosemirror-state'
import { EditorView } from 'prosemirror-view'
import { schema as basicSchema } from 'prosemirror-schema-basic'
import { history } from 'prosemirror-history'
import { keymap } from 'prosemirror-keymap'
import { baseKeymap } from 'prosemirror-commands'

export interface EditorOptions {
  schema: Schema
  plugins?: Plugin[]
  content?: object
}

export class Editor {
  view: EditorView

  constructor(place: HTMLElement, options: EditorOptions) {
    const state = EditorState.create({
      schema: options.schema,
      plugins: [
        history(),
        keymap(baseKeymap),
        ...(options.plugins ?? []),
      ],
      doc: options.content
        ? options.schema.nodeFromJSON(options.content)
        : undefined,
    })

    this.view = new EditorView(place, { state })
  }

  destroy() {
    this.view.destroy()
  }

  getJSON() {
    return this.view.state.doc.toJSON()
  }
}

export { basicSchema, Schema, EditorState, EditorView, Plugin }
export type { Node } from 'prosemirror-model'
