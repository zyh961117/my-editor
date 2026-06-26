import { basicSchema } from '@my-editor/core'
import { EditorComponent } from '@my-editor/react'
import { boldPlugin } from '@my-editor/plugin-bold'

const plugins = [boldPlugin(basicSchema)]

export default function App() {
  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: '0 20px' }}>
      <h1>my-editor playground</h1>
      <p style={{ color: '#666', fontSize: 14 }}>Cmd/Ctrl+B to toggle bold</p>
      <EditorComponent
        schema={basicSchema}
        plugins={plugins}
        className="editor"
      />
    </div>
  )
}
