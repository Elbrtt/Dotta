import { Link, NavLink } from 'react-router'

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="container">
        <Link className="brand" to="/">nids-basic <span>/ console</span></Link>
        <nav aria-label="Primary">
          <ul className="nav">
            <li><NavLink to="/" end>Overview</NavLink></li>
            <li><NavLink to="/monitor">Monitor</NavLink></li>
          </ul>
        </nav>
        <input className="search" type="search" placeholder="Search ip, sid, signature" aria-label="Search events" />
        <span className="live"><span className="dot" aria-hidden="true"></span>sensor online</span>
      </div>
    </header>
  )
}
