import React, { createContext, useContext, useState } from 'react';

const ModeContext = createContext();

export function useMode() {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
}

export function ModeProvider({ children }) {
  const [mode, setMode] = useState('college'); // default mode

  const toggleMode = (newMode) => {
    if (newMode) {
      setMode(newMode);
      return;
    }

    setMode((current) =>
      current === 'college'
        ? 'personal'
        : current === 'personal'
        ? 'public'
        : 'college'
    );
  };

  const value = {
    mode,
    toggleMode,
    isCollege: mode === 'college',
    isPersonal: mode === 'personal',
    isPublic: mode === 'public',
  };

  return (
    <ModeContext.Provider value={value}>
      {children}
    </ModeContext.Provider>
  );
}
