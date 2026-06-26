import { useEffect, useRef } from 'react'
import { Editor, type EditorOptions } from '@my-editor/core'
import type { Transaction } from 'prosemirror-state'

interface EditorProps extends EditorOptions {
  className?: string
  onChange?: (json: object) => void
}

export function EditorComponent({ className, onChange, ...options }: EditorProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const editorRef = useRef<Editor | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const editor = new Editor(containerRef.current, options)
    editorRef.current = editor

    if (onChange) {
      editor.view.setProps({
        dispatchTransaction(tr: Transaction) {
          const newState = editor.view.state.apply(tr)
          editor.view.updateState(newState)
          if (tr.docChanged) onChange(editor.getJSON())
        },
      })
    }

    return () => editor.destroy()
  }, [])

  return <div ref={containerRef} className={className} />
}

export { Editor } from '@my-editor/core'
