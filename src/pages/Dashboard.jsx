import { Link } from 'react-router-dom'
import LineChart from '../components/LineChart.jsx'
import { stats, series, funnel, recentActivity } from '../data/mockData.js'

function Stat({ label, value, unit, delta, dir }) {
  return (
    <div className="stat">
      <div className="stat-label">{label}</div>
      <div className="stat-value">
        {typeof value === 'number' ? value.toLocaleString() : value}
        {unit && <span className="stat-unit">{unit}</span>}
      </div>
      <div className={'stat-delta ' + (dir || '')}>
        {dir === 'up' ? '↑ ' : dir === 'down' ? '↓ ' : ''}
        {delta} vs last week
      </div>
    </div>
  )
}

export default function Dashboard() {
  return (
    <>
      <div className="page-head">
        <div>
          <div className="sub">Overview</div>
          <h1>Dashboard</h1>
        </div>
        <div className="meta">
          <div>
            <strong>2026-04-13</strong> · Mon 09:50 JST
          </div>
          <div>Last synced 2 min ago</div>
        </div>
      </div>

      <div className="stat-grid">
        <Stat label="Leads generated" {...stats.leadsGenerated} />
        <Stat label="Emails sent" {...stats.emailsSent} />
        <Stat label="Open rate" {...stats.openRate} />
        <Stat label="Reply rate" {...stats.replyRate} />
      </div>

      <div className="section">
        <div className="section-title">
          <span>Last 14 days</span>
          <span>sent & replied</span>
        </div>
        <div className="chart-wrap">
          <div>
            <LineChart data={series} />
            <div className="chart-legend">
              <span className="legend-item">
                <span className="legend-dot" style={{ background: '#d06a57' }} /> Sent
              </span>
              <span className="legend-item">
                <span
                  className="legend-dot"
                  style={{
                    background:
                      'repeating-linear-gradient(90deg,#333 0 3px,transparent 3px 6px)',
                  }}
                />{' '}
                Replied
              </span>
            </div>
          </div>

          <div>
            <div className="section-title" style={{ marginBottom: 14 }}>
              Funnel
            </div>
            <div className="funnel">
              {funnel.map((f) => (
                <div className="funnel-row" key={f.label}>
                  <div className="label">{f.label}</div>
                  <div className="funnel-bar">
                    <span style={{ width: f.pct + '%' }} />
                  </div>
                  <div className="value">{f.value.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">
          <span>Agent activity</span>
          <Link to="/leads" className="link">
            view leads →
          </Link>
        </div>
        <div className="activity">
          {recentActivity.map((a, i) => (
            <div className="activity-row" key={i}>
              <div className="time">{a.time}</div>
              <div className={'dot ' + a.type} />
              <div>{a.text}</div>
              <div className="tag">{a.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
