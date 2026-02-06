import React, { useState } from 'react'
import { useAuth } from '../firebase/AuthContext'

export default function AttendanceResult() {
  const { user } = useAuth()
  const [view, setView] = useState('calendar') // or 'list'

  return (
    <div className="attendance-page">
      <div className="page-marker">PAGE: AttendanceResult</div>
      <h2>Attendance Dashboard</h2>
      
      <div className="view-toggle">
        <button 
          className={view === 'calendar' ? 'active' : ''} 
          onClick={() => setView('calendar')}
        >
          Calendar View
        </button>
        <button 
          className={view === 'list' ? 'active' : ''} 
          onClick={() => setView('list')}
        >
          List View
        </button>
      </div>

      <div className="attendance-stats">
        <div className="stat-card">
          <h3>This Month</h3>
          <div className="stat-value">95%</div>
          <div className="stat-label">Present</div>
        </div>
        <div className="stat-card">
          <h3>Overall</h3>
          <div className="stat-value">92%</div>
          <div className="stat-label">Present</div>
        </div>
      </div>

      {view === 'calendar' ? (
        <div className="calendar-view">
          <h3>October 2025</h3>
          <div className="calendar-grid">
            {/* Calendar grid would be populated here */}
            <div className="calendar-day present">1</div>
            <div className="calendar-day present">2</div>
            <div className="calendar-day absent">3</div>
            {/* ... more days */}
          </div>
        </div>
      ) : (
        <div className="list-view">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Status</th>
                <th>Subject</th>
                <th>Professor</th>
              </tr>
            </thead>
            <tbody>
              <tr className="present">
                <td>Oct 24, 2025</td>
                <td>Present</td>
                <td>Computer Science</td>
                <td>Dr. Smith</td>
              </tr>
              <tr className="absent">
                <td>Oct 23, 2025</td>
                <td>Absent</td>
                <td>Mathematics</td>
                <td>Dr. Johnson</td>
              </tr>
              {/* More rows */}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
