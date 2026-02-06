import React, { useState, useEffect } from 'react';
import { useAuth } from '../firebase/AuthContext';
import './Notes.css';

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { currentUser } = useAuth();

  useEffect(() => {
    // Simulated data - replace with actual Firebase fetch
    const fetchNotes = async () => {
      try {
        // Here you would fetch notes from Firebase
        const demoNotes = [
          {
            id: 1,
            title: 'Data Structures Notes',
            content: 'Chapter 1: Introduction to Data Structures',
            type: 'pdf',
            date: '2025-10-20',
            fileUrl: '#'
          },
          {
            id: 2,
            title: 'Algorithm Analysis',
            content: 'Big O Notation and Time Complexity',
            type: 'docx',
            date: '2025-10-22',
            fileUrl: '#'
          },
          // Add more demo notes as needed
        ];
        setNotes(demoNotes);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching notes:', error);
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  const handleFileUpload = (event) => {
    // Implement file upload logic here
    console.log('File upload triggered');
  };

  const filteredNotes = notes.filter(note => {
    if (searchQuery) {
      return note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
             note.content.toLowerCase().includes(searchQuery.toLowerCase());
    }
    if (filter === 'all') return true;
    return note.type === filter;
  });

  return (
    <div className="notes-container">
      <div className="notes-header">
        <h2>My Notes</h2>
      </div>

      <div className="upload-section">
        <h3>Upload New Notes</h3>
        <div 
          className="upload-dropzone"
          onClick={() => document.getElementById('file-upload').click()}
        >
          <p>Drag and drop files here or click to browse</p>
          <p>Supports PDF, DOCX, PPT, and more</p>
          <input
            type="file"
            id="file-upload"
            style={{ display: 'none' }}
            onChange={handleFileUpload}
            multiple
            accept=".pdf,.doc,.docx,.ppt,.pptx"
          />
        </div>
      </div>

      <div className="notes-filters">
        <input
          type="text"
          className="search-bar"
          placeholder="Search notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button 
          className={`filter-button ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={`filter-button ${filter === 'pdf' ? 'active' : ''}`}
          onClick={() => setFilter('pdf')}
        >
          PDF
        </button>
        <button 
          className={`filter-button ${filter === 'docx' ? 'active' : ''}`}
          onClick={() => setFilter('docx')}
        >
          DOCX
        </button>
      </div>

      {loading ? (
        <div className="loading-spinner">Loading...</div>
      ) : filteredNotes.length > 0 ? (
        <div className="notes-grid">
          {filteredNotes.map(note => (
            <div key={note.id} className="note-card">
              <h3>{note.title}</h3>
              <div className="note-card-content">
                {note.content}
              </div>
              <div className="note-card-footer">
                <span>{note.date}</span>
                <div className="note-actions">
                  <button className="action-button" onClick={() => window.open(note.fileUrl)}>
                    View
                  </button>
                  <button className="action-button">
                    Download
                  </button>
                  <button className="action-button">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No notes found</h3>
          <p>Upload your first note to get started!</p>
        </div>
      )}
    </div>
  )
}
