import React from 'react'
import './FriendsList.css'

export default function FriendsList() {
  // Placeholder data - would come from Firebase in production
  const friends = [
    { id: 1, name: 'Alex', status: 'online', avatar: '👤' },
    { id: 2, name: 'Sarah', status: 'away', avatar: '👤' },
    { id: 3, name: 'Mike', status: 'offline', avatar: '👤' }
  ]

  return (
    <div className="friends-list">
      <div className="page-marker">PAGE: FriendsList</div>
      <h2>Friends & Family</h2>
      
      <div className="friends-grid">
        {friends.map(friend => (
          <div key={friend.id} className={`friend-card ${friend.status}`}>
            <span className="friend-avatar">{friend.avatar}</span>
            <span className="friend-name">{friend.name}</span>
            <span className="friend-status">{friend.status}</span>
            <div className="friend-actions">
              <button className="action-btn">Chat</button>
              <button className="action-btn">Call</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}