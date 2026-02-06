import React from 'react';
import './ExecutionHistory.css';

export default function ExecutionHistory({ history }) {
  return (
    <div className="execution-history">
      <h3>Execution History</h3>
      <div className="history-list">
        {history.map((entry, index) => (
          <div key={index} className={`history-item ${entry.isError ? 'error' : 'success'}`}>
            <div className="history-header">
              <span className="timestamp">{entry.timestamp}</span>
              <span className="language">{entry.language} {entry.version}</span>
            </div>
            <div className="history-stats">
              <span>Time: {entry.executionTime}s</span>
              <span>Memory: {(entry.memory / 1024).toFixed(2)} MB</span>
            </div>
            <pre className="history-output">{entry.output}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}