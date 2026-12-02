import { NavLink } from 'react-router-dom'
import { LayoutDashboard, CandlestickChart, BriefcaseBusiness, ClipboardList, UserRound, LogOut, PlusCircle } from 'lucide-react'
import Brand from './Brand'
import { useAuth } from '../context/AuthContext'
const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/markets', label: 'Markets', icon: CandlestickChart },
  { to: '/portfolio', label: 'Portfolio', icon: BriefcaseBusiness },
  { to: '/orders', label: 'Orders', icon: ClipboardList },
  { to: '/account', label: 'Account', icon: UserRound }
]
export default function Sidebar() {
  const { user, logout } = useAuth()
  return <aside className="sidebar"><Brand/><div className="side-label">WORKSPACE</div><nav className="side-nav">{links.map(({to,label,icon:Icon,end}) => <NavLink key={to} to={to} end={end} className={({isActive}) => `nav-link ${isActive?'active':''}`}><Icon size={18}/><span>{label}</span></NavLink>)}</nav><div className="sidebar-bottom"><div className="wallet-mini"><div className="wallet-top"><span>Available balance</span><span className="wallet-icon"><PlusCircle size={15}/></span></div><strong>₹{Number(user?.walletBalance || 0).toLocaleString('en-IN',{maximumFractionDigits:2})}</strong><small>Trading wallet</small></div><div className="profile-mini"><div className="avatar">{(user?.firstName?.[0] || 'T').toUpperCase()}</div><div className="profile-copy"><b>{user?.firstName || 'Trader'} {user?.lastName || ''}</b><small>{user?.email || 'Personal account'}</small></div><button className="icon-button logout-btn" title="Sign out" onClick={logout}><LogOut size={17}/></button></div></div></aside>
}
