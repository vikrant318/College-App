import React from 'react';
import './ExecutionOptions.css';

export default function ExecutionOptions({
  stdin,
  setStdin,
  compilerOptions,
  setCompilerOptions,
  timeLimit,
  setTimeLimit,
  memoryLimit,
  setMemoryLimit,
  showAdvancedOptions,
  setShowAdvancedOptions,
  language
}) {
  const showCompilerOptions = ['cpp', 'c', 'rust', 'java'].includes(language);

  return (
    <div className="execution-options">
      <div className="input-section">
        <label>
          Program Input:
          <textarea
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            placeholder="Enter input for your program..."
            rows={3}
          />
        </label>
      </div>

      <button 
        className="advanced-toggle"
        onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
      >
        {showAdvancedOptions ? 'Hide Advanced Options' : 'Show Advanced Options'}
      </button>

      {showAdvancedOptions && (
        <div className="advanced-options">
          {showCompilerOptions && (
            <div className="option-group">
              <label>
                Compiler Options:
                <input
                  type="text"
                  value={compilerOptions}
                  onChange={(e) => setCompilerOptions(e.target.value)}
                  placeholder="-O2 -Wall"
                />
              </label>
            </div>
          )}

          <div className="option-group">
            <label>
              Time Limit (seconds):
              <input
                type="number"
                min="1"
                max="15"
                value={timeLimit}
                onChange={(e) => setTimeLimit(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="option-group">
            <label>
              Memory Limit (MB):
              <input
                type="number"
                min="16"
                max="512"
                value={memoryLimit}
                onChange={(e) => setMemoryLimit(Number(e.target.value))}
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}