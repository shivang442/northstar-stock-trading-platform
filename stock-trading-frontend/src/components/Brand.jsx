import { Activity } from 'lucide-react'
export default function Brand({ compact = false }) { return <div className="brand"><span className="brand-mark"><Activity size={19}/></span>{!compact && <span>NORTHSTAR<span className="brand-dot">.</span></span>}</div> }
