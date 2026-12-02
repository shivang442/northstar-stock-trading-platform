import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import AppLayout from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'
import Markets from './pages/Markets'
import Portfolio from './pages/Portfolio'
import Orders from './pages/Orders'
import Account from './pages/Account'
import Auth from './pages/Auth'
function Protected(){const {user,checking}=useAuth();if(checking)return <div className="app-loading"><div className="loading-mark"/>Loading your workspace…</div>;return user?<AppLayout/>:<Navigate to="/login" replace/>}
export default function App(){return <Routes><Route path="/login" element={<Auth/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route element={<Protected/>}><Route index element={<Dashboard/>}/><Route path="/markets" element={<Markets/>}/><Route path="/portfolio" element={<Portfolio/>}/><Route path="/orders" element={<Orders/>}/><Route path="/account" element={<Account/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes>}
