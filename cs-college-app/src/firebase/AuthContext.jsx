import React, { createContext, useContext, useEffect, useState } from 'react'
import firebaseConfig from './firebaseConfig'
import { initializeApp } from 'firebase/app'
import {
  getAuth,
  onAuthStateChanged,
  signOut as fbSignOut,
} from 'firebase/auth'

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

const AuthContext = createContext({ user: null })

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return () => unsub()
  }, [])

  const signOut = () => fbSignOut(auth)

  return (
    <AuthContext.Provider value={{ user, loading, auth, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
