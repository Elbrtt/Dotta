import { Link, NavLink } from 'react-router'
import { useApi } from '../useApi'
import type { Stats } from '../models'
import { isSensorRunning } from '../utils'

export default function Topbar() {

  const statsData = useApi<Stats>('/api/stats/latest');
  const isRunning = isSensorRunning(statsData);
  return (
    <header className="topbar">
      <div className="container">
        <Link className="brand" to="/"> Dotta <span>/ console</span></Link>
        <nav aria-label="Primary">
          <ul className="nav">
            <li><NavLink to="/" end>Overview</NavLink></li>
            <li><NavLink to="/monitor">Monitor</NavLink></li>
          </ul>
        </nav>
        <input className="search" type="search" placeholder="Search ip, sid, signature" aria-label="Search events" />
        <span className="live"><span className="dot" aria-hidden="true" style={{ background: isRunning ? 'var(--ok)' : 'var(--sev1)'}}>
        </span>sensor {isRunning ? 'online' : 'offline'}</span>
      </div>
    </header>
  )
}
