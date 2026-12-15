
import Editor from '@monaco-editor/react'
import { ArrowLeftRight } from 'lucide-react'

type SASCodeEditorProps = {
  code: string
  setCode: (value: string) => void
}

export default function SASCodeEditor({
  code,
  setCode,
}: SASCodeEditorProps) {
  return (
    <div className="sas-editor-container">
        <div className="flex items-center justify-center gap-2
            border-b border-white/10 bg-[#252526] px-3 py-2
            text-[10px] text-slate-400 md:hidden">

            <ArrowLeftRight size={13} />

            <span>Geser ke kiri atau kanan untuk melihat kode</span>
        </div>
      <Editor
        width="100%"
        height="420px"
        language="plaintext"
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value ?? '')}
        options={{
          // Responsive layout
          automaticLayout: true,

          // Horizontal scrolling
          wordWrap: 'off',
          scrollBeyondLastColumn: 3,
          scrollBeyondLastLine: false,

          scrollbar: {
            horizontal: 'visible',
            vertical: 'auto',
            horizontalScrollbarSize: 10,
            verticalScrollbarSize: 8,
            alwaysConsumeMouseWheel: false,
          },

          // Editor appearance
          fontSize: 13,
          lineHeight: 22,
          fontFamily: 'JetBrains Mono, Consolas, monospace',
          fontLigatures: true,

          minimap: {
            enabled: false,
          },

          lineNumbers: 'on',
          lineNumbersMinChars: 3,
          glyphMargin: false,
          folding: false,

          padding: {
            top: 14,
            bottom: 14,
          },

          // Editing experience
          tabSize: 2,
          renderLineHighlight: 'line',
          renderWhitespace: 'none',
          smoothScrolling: true,
          cursorSmoothCaretAnimation: 'on',
          mouseWheelZoom: false,
          overviewRulerLanes: 0,
        }}
      />
    </div>
  )
}
