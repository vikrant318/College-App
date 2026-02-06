import React from 'react'
import './FileSharing.css'

export default function FileSharing() {
  // Placeholder data - would come from Firebase Storage in production
  const files = [
    { id: 1, name: 'Project Report.pdf', type: 'pdf', size: '2.4 MB', shared: 'Yesterday' },
    { id: 2, name: 'Presentation.pptx', type: 'pptx', size: '5.1 MB', shared: '2 days ago' },
    { id: 3, name: 'Data Analysis.xlsx', type: 'xlsx', size: '1.8 MB', shared: '1 week ago' }
  ]

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf': return '📄'
      case 'pptx': return '📊'
      case 'xlsx': return '📑'
      default: return '📁'
    }
  }

  return (
    <div className="files-page">
      <div className="page-marker">PAGE: FileSharing</div>
      <h2>Shared Files</h2>

      <div className="upload-zone">
        <span className="upload-icon">📤</span>
        <p>Drag files here or click to upload</p>
        <button className="upload-btn">Choose Files</button>
      </div>
      
      <div className="files-list">
        {files.map(file => (
          <div key={file.id} className="file-card">
            <span className="file-icon">{getFileIcon(file.type)}</span>
            <div className="file-info">
              <span className="file-name">{file.name}</span>
              <span className="file-meta">{file.size} • Shared {file.shared}</span>
            </div>
            <div className="file-actions">
              <button className="action-btn">Download</button>
              <button className="action-btn secondary">Share</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}