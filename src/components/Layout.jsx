import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark" />
          <span>PIPELINE/1</span>
        </div>

        <nav className="nav">
          <div className="nav-label">Workspace</div>
          <NavLink to="/" end className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/leads" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
            <span>Leads</span>
            <span className="count">1,248</span>
          </NavLink>
          <a className="nav-item" href="#" onClick={(e) => e.preventDefault()}>
            <span>Sequences</span>
            <span className="count">12</span>
          </a>
          <a className="nav-item" href="#" onClick={(e) => e.preventDefault()}>
            <span>Inbox</span>
            <span className="count">47</span>
          </a>
          <a className="nav-item" href="#" onClick={(e) => e.preventDefault()}>
            <span>Settings</span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <div className="status">
            <span className="status-dot" />
            <span>Agent: running</span>
          </div>
          <div style={{ marginTop: 6 }}>v0.1.0 / demo</div>
        </div>
      </aside>

      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
