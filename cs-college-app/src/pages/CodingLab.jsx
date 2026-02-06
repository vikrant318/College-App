import React, { useEffect, useRef, useState } from 'react'
import { useAuth } from '../firebase/AuthContext'
import { saveCodeSnapshot } from '../firebase/firestoreHelper'

// NOTE: This component expects `monaco-react` and `skulpt` to be installed/available.
// Install with: npm install @monaco-editor/react
// Skulpt can be loaded via CDN in index.html or dynamically.

import Editor from '@monaco-editor/react'

export default function CodingLab() {
  const { user } = useAuth()
  const editorRef = useRef(null)
  const [code, setCode] = useState('# Type your Python code here')
  const [keystrokes, setKeystrokes] = useState(0)
  const [lastKeyTime, setLastKeyTime] = useState(null)
  const [blockedPaste, setBlockedPaste] = useState(false)
  const [message, setMessage] = useState('')
  const problemId = 'demo-problem-1'
  const systemVars = ['n'] // example

  useEffect(() => {
    // Reset block message when code changes normally
    if (message) setTimeout(() => setMessage(''), 3000)
  }, [code])

  function handleEditorDidMount(editor, monaco) {
    editorRef.current = editor

    // Disable context menu
    editor.onContextMenu((e) => {
      e.event.preventDefault()
      e.event.stopPropagation()
    })

    // Prevent paste at the DOM level
    const domNode = editor.getDomNode()
    if (domNode) {
      domNode.addEventListener('paste', (e) => {
        e.preventDefault()
        setBlockedPaste(true)
        setMessage('Pasting is disabled in the Coding Lab')
      })
    }

    // Key listener for typing detection
    editor.onKeyDown((e) => {
      setKeystrokes((k) => k + 1)
      const now = Date.now()
      setLastKeyTime(now)
    })
  }

  function onChange(value) {
    setCode(value)
  }

  function detectLargePasteBehavior(currentKeystrokes, timeWindowMs = 1000) {
    // If many characters changed without corresponding keystrokes in short time,
    // consider it a paste. This is a heuristic.
    // For simplicity, block run if blockedPaste flag is set.
    return blockedPaste
  }

  async function runCode() {
    if (detectLargePasteBehavior(keystrokes)) {
      setMessage('Run blocked: large paste detected. Please type the solution.')
      return
    }

    // Check for system variable initialization
    const missing = systemVars.filter((v) => !new RegExp(`\b${v}\b`).test(code))
    if (missing.length > 0) {
      setMessage(`Please define system variable(s): ${missing.join(', ')}`)
      return
    }

    setMessage('Running...')

    // Run Python via Skulpt if available
    if (window.Sk) {
      try {
        const output = []
        window.Sk.configure({
          output: (text) => output.push(text),
          read: window.Sk.builtinFiles.read
        })
        await window.Sk.misceval.asyncToPromise(() => window.Sk.importMainWithBody('<stdin>', false, code, true))
        setMessage('Output:\n' + output.join(''))
      } catch (err) {
        setMessage('Error: ' + String(err))
      }
    } else {
      setMessage('Skulpt not loaded. Load Skulpt in index.html or use Pyodide integration.')
    }

    // Save snapshot to Firestore
    if (user && user.uid) {
      try {
        await saveCodeSnapshot(user.uid, problemId, code, 'python')
      } catch (err) {
        console.error('Failed to save code snapshot', err)
      }
    }
  }

  return (
    <div>
      <h2>Coding Lab</h2>
      <div>
        <strong>System Required Variable(s):</strong>
        <div style={{ border: '1px solid #ddd', padding: 8, display: 'inline-block', marginLeft: 8 }}>
          {systemVars.join(', ')}
        </div>
      </div>

      <div style={{ height: 400, marginTop: 12 }}>
        <Editor
          height="100%"
          defaultLanguage="python"
          defaultValue={code}
          onMount={handleEditorDidMount}
          onChange={onChange}
          options={{
            contextmenu: false,
            minimap: { enabled: false },
          }}
        />
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={runCode}>Run</button>
        <button
          onClick={() => {
            setCode('# start typing...')
            setKeystrokes(0)
            setBlockedPaste(false)
          }}
        >
          Reset
        </button>
      </div>

      <div style={{ marginTop: 12 }}>
        <pre>{message}</pre>
      </div>
    </div>
  )
}
