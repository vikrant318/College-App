import React, { useState, useMemo, useEffect, useRef } from 'react'
import Editor from '@monaco-editor/react'
import { executeCode } from '../services/codeExecutionService'
import LivePreview from '../components/LivePreview'
import ExecutionOptions from '../components/ExecutionOptions'
import ExecutionHistory from '../components/ExecutionHistory'
import './CodeLab.css'

const LANGUAGES = [
  { 
    id: 'python',
    name: 'Python',
    icon: '',
    templates: {
      'Hello World': 'print("Hello World!")',
      'Calculator': 'def calculator(a, b, op):\n    if op == "+":\n        return a + b\n    elif op == "-":\n        return a - b\n    elif op == "*":\n        return a * b\n    elif op == "/":\n        return a / b if b != 0 else "Error: Division by zero"\n\n# Test the calculator\nprint(calculator(10, 5, "+"))  # 15\nprint(calculator(10, 5, "-"))  # 5\nprint(calculator(10, 5, "*"))  # 50\nprint(calculator(10, 5, "/"))  # 2.0',
      'List Operations': 'numbers = [1, 2, 3, 4, 5]\n\n# List comprehension\nsquares = [n**2 for n in numbers]\nprint("Squares:", squares)\n\n# Filter even numbers\nevens = list(filter(lambda x: x % 2 == 0, numbers))\nprint("Even numbers:", evens)\n\n# Map: multiply by 2\ndoubled = list(map(lambda x: x * 2, numbers))\nprint("Doubled:", doubled)'
    }
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: '',
    templates: {
      'Hello World': 'console.log("Hello World!");',
      'Async/Await': 'async function fetchData() {\n  try {\n    const response = await fetch("https://api.example.com/data");\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.error("Error:", error);\n  }\n}\n\nfetchData();',
      'DOM Manipulation': 'document.addEventListener("DOMContentLoaded", () => {\n  const app = document.getElementById("app");\n  \n  const button = document.createElement("button");\n  button.textContent = "Click me";\n  \n  button.addEventListener("click", () => {\n    const message = document.createElement("p");\n    message.textContent = "Button clicked!";\n    app.appendChild(message);\n  });\n  \n  app.appendChild(button);\n});'
    }
  },
  {
    id: 'cpp',
    name: 'C++',
    icon: '',
    templates: {
      'Hello World': '#include <iostream>\n\nint main() {\n    std::cout << "Hello World!" << std::endl;\n    return 0;\n}',
      'Classes': '#include <iostream>\n#include <string>\n\nclass Student {\nprivate:\n    std::string name;\n    int age;\n\npublic:\n    Student(std::string n, int a) : name(n), age(a) {}\n\n    void display() {\n        std::cout << "Name: " << name << ", Age: " << age << std::endl;\n    }\n};\n\nint main() {\n    Student student("John Doe", 20);\n    student.display();\n    return 0;\n}',
      'Vectors': '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> numbers = {5, 2, 8, 1, 9};\n\n    // Sort vector\n    std::sort(numbers.begin(), numbers.end());\n\n    // Print sorted numbers\n    for(int num : numbers) {\n        std::cout << num << " ";\n    }\n    return 0;\n}'
    }
  },
  {
    id: 'java',
    name: 'Java',
    icon: '',
    templates: {
      'Hello World': 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello World!");\n    }\n}',
      'Collections': 'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // ArrayList\n        List<String> list = new ArrayList<>();\n        list.add("Java");\n        list.add("Python");\n        list.add("JavaScript");\n\n        // HashMap\n        Map<String, Integer> map = new HashMap<>();\n        map.put("One", 1);\n        map.put("Two", 2);\n\n        System.out.println("List: " + list);\n        System.out.println("Map: " + map);\n    }\n}',
      'Threads': 'public class Main {\n    public static void main(String[] args) {\n        Thread thread = new Thread(() -> {\n            for(int i = 0; i < 5; i++) {\n                System.out.println("Thread: " + i);\n                try {\n                    Thread.sleep(1000);\n                } catch(InterruptedException e) {\n                    e.printStackTrace();\n                }\n            }\n        });\n        thread.start();\n    }\n}'
    }
  },
  {
    id: 'html',
    name: 'HTML',
    icon: '',
    templates: {
      'Basic Page': '<!DOCTYPE html>\n<html>\n<head>\n    <title>My Page</title>\n</head>\n<body>\n    <h1>Hello World!</h1>\n</body>\n</html>',
      'Form': '<!DOCTYPE html>\n<html>\n<head>\n    <title>Contact Form</title>\n</head>\n<body>\n    <form>\n        <div>\n            <label for="name">Name:</label>\n            <input type="text" id="name" required>\n        </div>\n        <div>\n            <label for="email">Email:</label>\n            <input type="email" id="email" required>\n        </div>\n        <div>\n            <label for="message">Message:</label>\n            <textarea id="message"></textarea>\n        </div>\n        <button type="submit">Send</button>\n    </form>\n</body>\n</html>',
      'Responsive Layout': '<!DOCTYPE html>\n<html>\n<head>\n    <title>Responsive Layout</title>\n    <style>\n        .container {\n            display: grid;\n            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n            gap: 20px;\n            padding: 20px;\n        }\n        .card {\n            background: #f0f0f0;\n            padding: 20px;\n            border-radius: 8px;\n        }\n    </style>\n</head>\n<body>\n    <div class="container">\n        <div class="card">Card 1</div>\n        <div class="card">Card 2</div>\n        <div class="card">Card 3</div>\n    </div>\n</body>\n</html>'
    }
  },
  {
    id: 'css',
    name: 'CSS',
    icon: '',
    templates: {
      'Basic Styles': 'body {\n    background: #f0f0f0;\n    color: #333;\n    font-family: Arial, sans-serif;\n}',
      'Flexbox Layout': '.container {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 20px;\n    gap: 20px;\n}\n\n.item {\n    flex: 1;\n    padding: 20px;\n    background: white;\n    border-radius: 8px;\n    box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n}',
      'Animations': '@keyframes slide-in {\n    from {\n        transform: translateX(-100%);\n        opacity: 0;\n    }\n    to {\n        transform: translateX(0);\n        opacity: 1;\n    }\n}\n\n.animated {\n    animation: slide-in 0.5s ease-out;\n}'
    }
  },
  {
    id: 'csharp',
    name: 'C#',
    icon: '',
    templates: {
      'Hello World': 'using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello World!");\n    }\n}',
      'LINQ': 'using System;\nusing System.Linq;\nusing System.Collections.Generic;\n\nclass Program {\n    static void Main() {\n        var numbers = new List<int> { 1, 2, 3, 4, 5 };\n\n        var evenNumbers = numbers.Where(n => n % 2 == 0);\n        var doubled = numbers.Select(n => n * 2);\n        var sum = numbers.Sum();\n\n        Console.WriteLine($"Even numbers: {string.Join(", ", evenNumbers)}");\n        Console.WriteLine($"Doubled: {string.Join(", ", doubled)}");\n        Console.WriteLine($"Sum: {sum}");\n    }\n}',
      'Async/Await': 'using System;\nusing System.Threading.Tasks;\n\nclass Program {\n    static async Task Main() {\n        Console.WriteLine("Starting...");\n        await Task.Delay(1000);\n        Console.WriteLine("After 1 second");\n        await Task.Delay(1000);\n        Console.WriteLine("After 2 seconds");\n    }\n}'
    }
  }
]

const THEMES = [
  { id: 'vs-dark', name: 'Dark' },
  { id: 'light', name: 'Light' },
  { id: 'hc-black', name: 'High Contrast' }
]

export default function CodeLab() {
  const [selectedLangId, setSelectedLangId] = useState(LANGUAGES[0].id)
  const templatesForSelected = useMemo(() => {
    const lang = LANGUAGES.find(l => l.id === selectedLangId)
    return lang ? lang.templates : {}
  }, [selectedLangId])

  const [selectedTemplate, setSelectedTemplate] = useState(() => Object.keys(templatesForSelected)[0] || 'Hello World')
  const [code, setCode] = useState(() => templatesForSelected[selectedTemplate] || '')
  const [theme, setTheme] = useState(THEMES[0].id)
  const [fontSize, setFontSize] = useState(14)
  const [wordWrap, setWordWrap] = useState(true)
  const [output, setOutput] = useState({ 
    text: '', 
    isError: false,
    executionTime: null,
    memory: null,
    language: null,
    version: null
  })
  const [isRunning, setIsRunning] = useState(false)
  const [splitView, setSplitView] = useState(true)
  const [autoSave, setAutoSave] = useState(true)
  const [saveStatus, setSaveStatus] = useState('saved')
  const [htmlCode, setHtmlCode] = useState('')
  const [cssCode, setCssCode] = useState('')
  const [stdin, setStdin] = useState('')
  const [compilerOptions, setCompilerOptions] = useState('')
  const [timeLimit, setTimeLimit] = useState(2)
  const [memoryLimit, setMemoryLimit] = useState(128)
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false)
  const [executionHistory, setExecutionHistory] = useState([])
  const autoSaveTimerRef = useRef(null)

  // Auto-save functionality
  useEffect(() => {
    if (autoSave) {
      setSaveStatus('saving')
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current)
      }
      autoSaveTimerRef.current = setTimeout(() => {
        // Save to localStorage for now, can be replaced with backend call
        localStorage.setItem('savedCode_' + selectedLangId, code)
        setSaveStatus('saved')
      }, 1000)
    }
    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current)
      }
    }
  }, [code, selectedLangId, autoSave])

  // Load saved code on language change
  useEffect(() => {
    const savedCode = localStorage.getItem('savedCode_' + selectedLangId)
    if (savedCode) {
      setCode(savedCode)
    }
  }, [selectedLangId])

  // Keep code in sync when language or template changes
  useEffect(() => {
    const templates = templatesForSelected
    const tName = Object.keys(templates)[0] || selectedTemplate
    setSelectedTemplate(tName)
    setCode(templates[tName] || '')
    setOutput('')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLangId])

  useEffect(() => {
    setCode(templatesForSelected[selectedTemplate] || '')
    setOutput('')
  }, [selectedTemplate, templatesForSelected])

  const handleLanguageChange = (langId) => {
    setSelectedLangId(langId)
  }

  const handleTemplateChange = (templateName) => {
    setSelectedTemplate(templateName)
  }

  const handleRun = async () => {
    setIsRunning(true)
    setOutput({ 
      text: 'Running...\n', 
      isError: false,
      executionTime: null,
      memory: null,
      language: selectedLangId,
      version: null
    })

    try {
      const options = {
        timeLimit,
        memoryLimit,
        compilerOptions: compilerOptions || undefined,
      }

      const result = await executeCode(code, selectedLangId, stdin, options)
      
      const outputData = {
        text: result.output || '',
        isError: !result.success,
        executionTime: result.executionTime,
        memory: result.memory,
        language: result.language,
        version: result.version
      }

      if (result.success) {
        if (result.isPreview) {
          if (result.language === 'html') {
            setHtmlCode(result.output)
          } else if (result.language === 'css') {
            setCssCode(result.output)
          }
          outputData.text = 'Preview updated successfully!'
        }
      } else {
        outputData.text = result.error || 'An error occurred while executing the code.'
      }

      setOutput(outputData)

      // Add to execution history
      setExecutionHistory(prev => [{
        ...outputData,
        timestamp: new Date().toLocaleTimeString(),
        code
      }, ...prev].slice(0, 10)) // Keep last 10 executions
    } catch (error) {
      const errorOutput = {
        text: error.message || 'An unexpected error occurred.',
        isError: true,
        executionTime: null,
        memory: null,
        language: selectedLangId,
        version: null
      }
      setOutput(errorOutput)
      setExecutionHistory(prev => [{
        ...errorOutput,
        timestamp: new Date().toLocaleTimeString(),
        code
      }, ...prev].slice(0, 10))
    } finally {
      setIsRunning(false)
    }
  }

  // Reset preview when changing languages
  useEffect(() => {
    if (selectedLangId !== 'html' && selectedLangId !== 'css') {
      setHtmlCode('')
      setCssCode('')
    }
  }, [selectedLangId])

  const handleShare = () => {
    // Placeholder - integrate with Firebase or backend later
    alert('Code sharing will be implemented with Firebase!')
  }

  const handleSave = () => {
    const extMap = { python: 'py', javascript: 'js', cpp: 'cpp', java: 'java', html: 'html', css: 'css', csharp: 'cs' }
    const ext = extMap[selectedLangId] || 'txt'
    const filename = `code.${ext}`
    const blob = new Blob([code], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const currentLang = LANGUAGES.find(l => l.id === selectedLangId)

  return (
    <div className="coding-lab">
      <div className="page-marker">PAGE: CodeLab</div>

      <header className="lab-header">
        <h2>Coding Lab {currentLang?.icon}</h2>

        <div className="lab-controls">
          <div className="select-group">
            <label>Language:</label>
            <select value={selectedLangId} onChange={(e) => handleLanguageChange(e.target.value)} className="lang-select">
              {LANGUAGES.map(lang => (
                <option key={lang.id} value={lang.id}>{lang.icon} {lang.name}</option>
              ))}
            </select>
          </div>

          <div className="select-group">
            <label>Template:</label>
            <select value={selectedTemplate} onChange={(e) => handleTemplateChange(e.target.value)} className="template-select">
              {Object.keys(templatesForSelected).map(tName => (
                <option key={tName} value={tName}>{tName}</option>
              ))}
            </select>
          </div>

          <div className="select-group">
            <label>Theme:</label>
            <select value={theme} onChange={(e) => setTheme(e.target.value)} className="theme-select">
              {THEMES.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          <div className="editor-options">
            <label>
              Font Size:
              <input type="number" min="8" max="32" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} />
            </label>
            <label style={{ marginLeft: 12 }}>
              <input type="checkbox" checked={wordWrap} onChange={(e) => setWordWrap(e.target.checked)} /> Word Wrap
            </label>
          </div>
        </div>
      </header>

      <div className={`main-content ${splitView ? 'split-view' : ''}`}>
        <div className="editor-container">
          <Editor
            height="100%"
            language={selectedLangId}
            theme={theme}
            value={code}
            onChange={(val) => setCode(val || '')}
            options={{
              minimap: { enabled: true },
              fontSize: fontSize,
              lineNumbers: 'on',
              rulers: [80],
              wordWrap: wordWrap ? 'on' : 'off',
              automaticLayout: true,
              formatOnPaste: true,
              formatOnType: true,
            }}
          />
        </div>

        {(selectedLangId === 'html' || selectedLangId === 'css') ? (
          <LivePreview html={htmlCode} css={cssCode} />
        ) : (
          <div className="output-panel">
            <div className="output-header">
              <span>Output</span>
              <button onClick={() => setSplitView(!splitView)}>
                {splitView ? 'Hide Output' : 'Show Output'}
              </button>
            </div>
            <div className={`output-content ${output.isError ? 'error' : ''}`}>
              {output.text || 'Click Run to execute code'}
            </div>
          </div>
        )}
      </div>

      <div className="action-bar">
        <button onClick={handleRun} disabled={isRunning} className="run-btn">
          {isRunning ? 'Running...' : 'Run'}
        </button>
        <button onClick={handleShare} className="share-btn">Share</button>
        <button onClick={handleSave} className="download-btn">Download</button>
        <label style={{ marginLeft: 'auto' }}>
          <input
            type="checkbox"
            checked={autoSave}
            onChange={(e) => setAutoSave(e.target.checked)}
          /> Auto-save
        </label>
      </div>

      <div className="status-bar">
        <div className={`auto-save-status ${saveStatus}`}>
          {saveStatus === 'saving' ? 'Saving...' : 'All changes saved'}
        </div>
        <div>Language: {currentLang?.name}</div>
      </div>

      {!['html', 'css'].includes(selectedLangId) && (
        <>
          <ExecutionOptions
            stdin={stdin}
            setStdin={setStdin}
            compilerOptions={compilerOptions}
            setCompilerOptions={setCompilerOptions}
            timeLimit={timeLimit}
            setTimeLimit={setTimeLimit}
            memoryLimit={memoryLimit}
            setMemoryLimit={setMemoryLimit}
            showAdvancedOptions={showAdvancedOptions}
            setShowAdvancedOptions={setShowAdvancedOptions}
            language={selectedLangId}
          />

          <ExecutionHistory history={executionHistory} />
        </>
      )}
    </div>
  )
}
