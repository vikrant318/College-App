import React from 'react'
import './Stories.css'

export default function Stories() {
  // Placeholder data - would come from Firebase in production
  const stories = [
    { id: 1, author: 'Alex', type: 'image', preview: '🖼️', timestamp: '2h ago' },
    { id: 2, author: 'Sarah', type: 'video', preview: '🎥', timestamp: '4h ago' },
    { id: 3, author: 'Mike', type: 'image', preview: '🖼️', timestamp: '6h ago' }
  ]

  return (
    <div className="stories-page">
      <div className="page-marker">PAGE: Stories</div>
      <h2>Par</h2>
      
      <div className="stories-grid">
        <div className="story-card new-story">
          <span className="story-preview">➕</span>
          <span className="story-text">Add Your Best Pas</span>
        </div>

        {stories.map(story => (
          <div key={story.id} className="story-card">
            <div className="story-preview">{story.preview}</div>
            <div className="story-info">
              <span className="story-author">{story.author}</span>
              <span className="story-timestamp">{story.timestamp}</span>
            </div>
            <span className="story-type">{story.type === 'video' ? '🎥' : '🖼️'}</span>
          </div>
        ))}
      </div>
    </div>
  )
}