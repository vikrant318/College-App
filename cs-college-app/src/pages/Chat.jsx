import React, { useState } from 'react'
import CodeLab from './CodeLab'
import './Chat.css'

export default function Chat() {
  const [view, setView] = useState('chat') // 'chat' or 'code'

  return (
    <div className="chat-container">
      <div className="page-marker">PAGE: Chat</div>
      
      <div className="view-toggle">
        <button 
          className={view === 'chat' ? 'active' : ''}
          onClick={() => setView('chat')}
        >
          💬 Chat
        </button>
        <button 
          className={view === 'code' ? 'active' : ''}
          onClick={() => setView('code')}
        >
          💻 Code Lab
        </button>
      </div>

      {view === 'chat' ? (
        <div className="chat-view">
          <h2>Chat</h2>
          <p>1:1 and group chat using Firestore / Realtime DB (placeholder).</p>
          <div className="chat-ui">
            <div className="messages">
              <div className="message">
                <span className="sender">System</span>
                <p>Welcome to the chat! You can switch to Code Lab to write and share code.</p>
              </div>
            </div>
            <div className="input-area">
              <input type="text" placeholder="Type a message..." />
              <button>Send</button>
            </div>
          </div>
        </div>
      ) : (
        <CodeLab />
      )}
    </div>
  )
}
