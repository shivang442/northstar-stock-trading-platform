import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
export default function AppLayout(){return <div className="app-shell"><Sidebar/><div className="main-shell"><Outlet/></div></div>}
