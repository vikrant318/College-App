import React, { useEffect, useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { AuthProvider } from './firebase/AuthContext'
import { ModeProvider, useMode } from './context/ModeContext'

import ModeToggle from './components/ModeToggle'
import './styles/theme.css'

import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Notes from './pages/Notes'
import Chat from './pages/Chat'
import AttendanceResult from './pages/AttendanceResult'
import Lessons from './pages/Lessons'
import Results from './pages/Results/Attendance'
import CodingLab from './pages/CodingLab'
import GameDemo from './pages/GameDemo'
import VideoCall from './pages/VideoCall'
import FriendsList from './pages/FriendsList'
import Stories from './pages/Stories'
import FileSharing from './pages/FileSharing'
import PublicFeed from './pages/Public/PublicFeed'
import UploadPost from './pages/Public/UploadPost'
import Chemistry from './pages/subjects/Chemistry'
import C from './pages/subjects/C'
import Cpp from './pages/subjects/Cpp'
import Mathematics1 from './pages/subjects/Mathematics1'
import EnglishComm from './pages/subjects/EnglishComm'
import Aptitude from './pages/subjects/Aptitude'
import Bee from './pages/subjects/Bee'
import Reasoning from './pages/subjects/Reasoning'
import Channel from './pages/Public/Channel'
import Editor from './pages/Public/Editor'
import EnggGraphics from './pages/subjects/EnggGraphics'
import AboutCollege from './pages/AboutCollege'
// Location Debug
function LocationDebug() {
  const location = useLocation()
  console.log('Current route:', location.pathname)
  return null;
}

// Navigation Links
function NavigationLinks({ onClick }) {
  const { mode } = useMode()

  if (mode === 'college') {
    return (
      <>
        <Link to="/" className="nav-link slide-in" onClick={onClick}>Dashboard</Link>
        <Link to="/lessons" className="nav-link slide-in" onClick={onClick}>Lessons</Link>
        <Link to="/notes" className="nav-link slide-in" onClick={onClick}>Notes</Link>
        <Link to="/coding" className="nav-link slide-in" onClick={onClick}>Coding Lab</Link>
        <Link to="/game" className="nav-link slide-in" onClick={onClick}>Game</Link>
        <Link to="/attendance" className="nav-link slide-in" onClick={onClick}>Attendance</Link>
        <Link to="/results" className="nav-link slide-in" onClick={onClick}>Results</Link>
        <Link to="/profile" className="nav-link slide-in" onClick={onClick}>Profile</Link>
        <Link to="/aboutcollege" className="nav-link slide-in" onClick={onClick}>About</Link>
      </>
    )
  }

  if (mode === 'personal') {
    return (
      <>
        <Link to="/friends" className="nav-link slide-in" onClick={onClick}>Friends</Link>
        <Link to="/chat" className="nav-link slide-in" onClick={onClick}>Chat</Link>
        <Link to="/video" className="nav-link slide-in" onClick={onClick}>Video Call</Link>
        <Link to="/stories" className="nav-link slide-in" onClick={onClick}>Par</Link>
        <Link to="/files" className="nav-link slide-in" onClick={onClick}>Files</Link>
        <Link to="/profile" className="nav-link slide-in" onClick={onClick}>Profile</Link>
      </>
    )
  }

  // 🌍 Public Mode Navigation
  if (mode === 'public') {
    return (
      <>
        <Link to="/public" className="nav-link slide-in" onClick={onClick}>Public Feed</Link>
        <Link to="/upload" className="nav-link slide-in" onClick={onClick}>Upload Post</Link>
        <Link to="/channel" className="nav-link slide-in" onClick={onClick}>Chennel Page</Link>
        <Link to="/editor" className="nav-link slide-in" onClick={onClick}>Editor</Link>
        <Link to="/profile" className="nav-link slide-in" onClick={onClick}>Profile</Link>
      </>
    )
  }

  return null
}

// Main AppContent

// Hamburger Icon
function Hamburger({ open, onClick }) {
  return (
    <button className="hamburger" aria-label="Menu" onClick={onClick}>
      <span className={open ? "bar open" : "bar"}></span>
      <span className={open ? "bar open" : "bar"}></span>
      <span className={open ? "bar open" : "bar"}></span>
    </button>
  )
}

function AppContent() {
  const { mode } = useMode()
  const [navOpen, setNavOpen] = useState(false)

  // Mode label for heading
  const modeLabel = mode === 'college' ? 'College' : mode === 'personal' ? 'Personal' : 'Public';

  return (
    <div className="app-shell" style={{
      minHeight: '100vh',
      background: 'url(/college-bg.jpg) center/cover no-repeat fixed',
      backgroundColor: 'var(--theme-background)',
    }}>
      <nav className="top-nav">
        <div className="nav-left">
          <Hamburger open={navOpen} onClick={() => setNavOpen(v => !v)} />
          <span className="brand-title">{modeLabel} Mode</span>
        </div>
        <div className={navOpen ? "nav-links open" : "nav-links"}>
          <NavigationLinks onClick={() => setNavOpen(false)} />
          <ModeToggle />
          <Link to="/auth" className="auth-link slide-in" onClick={() => setNavOpen(false)}>Sign In</Link>
        </div>
      </nav>

      <main className="main-content fade-in">
        <h2 style={{textAlign:'center',margin:'0 0 18px 0',fontWeight:700,letterSpacing:'1px',color:'#2563eb'}}>{modeLabel} Mode</h2>
        <LocationDebug />
        <Routes>
          {/* College Mode */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/attendance" element={<AttendanceResult />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/results" element={<Results />} />
          <Route path="/coding" element={<CodingLab />} />
          <Route path="/game" element={<GameDemo />} />
          <Route path="/lessons/chemistry" element={<Chemistry/>}/>
          <Route path="/lessons/c" element={<C/>}/>
          <Route path="/lessons/cpp" element={<Cpp/>}/>
          <Route path="/lessons/aptitude" element={<Aptitude/>}/>
          <Route path="/aboutcollege" element={<AboutCollege />} />
          <Route path="/lessons/reasoning" element={<Reasoning/>}/>
          <Route path="/lessons/mathematics1" element={<Mathematics1/>}/>
          <Route path="/lessons/englishcomm" element={<EnglishComm/>}/>
          <Route path="/lessons/bee" element={<Bee/>}/>
          <Route path="/lessons/engggraphics" element={<EnggGraphics/>}/>


          {/* Personal Mode */}
          <Route path="/friends" element={<FriendsList />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/video" element={<VideoCall />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/files" element={<FileSharing />} />

          {/* Public Mode */}
          <Route path="/public" element={<PublicFeed />} />
          <Route path="/upload" element={<UploadPost />} />
          
          <Route path="/editor" element={<Editor />} />
          <Route path="/channel" element={<Channel />} />

        </Routes>
      </main>
    </div>
  )
}

        


// Main App
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ModeProvider>
          <AppContent />
        </ModeProvider>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
