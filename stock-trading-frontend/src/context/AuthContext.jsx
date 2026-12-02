import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authApi } from '../services/api'
const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('northstar_user')) } catch { return null } })
  const [checking, setChecking] = useState(!!localStorage.getItem('northstar_access_token'))
  useEffect(() => {
    if (!localStorage.getItem('northstar_access_token')) { setChecking(false); return }
    authApi.me().then(profile => { setUser(profile); localStorage.setItem('northstar_user', JSON.stringify(profile)) }).catch(() => {}).finally(() => setChecking(false))
  }, [])
  const saveSession = data => {
    localStorage.setItem('northstar_access_token', data.accessToken)
    const next = { id: data.userId, userId: data.userId, email: data.email, firstName: data.firstName, lastName: data.lastName, walletBalance: data.walletBalance }
    localStorage.setItem('northstar_user', JSON.stringify(next)); setUser(next)
  }
  const logout = () => { localStorage.removeItem('northstar_access_token'); localStorage.removeItem('northstar_user'); setUser(null) }
  const value = useMemo(() => ({ user, setUser, checking, saveSession, logout }), [user, checking])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
