import { Link, useParams, Navigate } from 'react-router-dom'
import { leads, leadTimelines, defaultTimeline } from '../data/mockData.js'

const STATUS_LABEL = {
  hot: 'Hot',
  warm: 'Warm',
  cold: 'Cold',
  queued: 'Queued',
}

export default function LeadDetail() {
  const { id } = useParams()
  const lead = leads.find((l) => l.id === id)
  if (!lead) return <Navigate to="/leads" replace />

  const timeline = leadTimelines[id] || defaultTimeline

  return (
    <>
      <div className="breadcrumb">
        <Link to="/leads">Leads</Link> / <span>{lead.company}</span>
      </div>

      <div className="detail-head">
        <div>
          <div className="sub" style={{ fontSize: 11, color: '#a8a39c', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
            {lead.industry} · {lead.size} employees · {lead.location}
          </div>
          <h1>{lead.company}</h1>
          <p className="desc">{lead.summary}</p>
          <div style={{ marginTop: 14 }}>
            <span className={'pill ' + lead.status} style={{ marginRight: 8 }}>
              {STATUS_LABEL[lead.status]}
            </span>
            <span className="pill">{lead.touches} touches</span>
          </div>
        </div>
        <div className="score">
          <div className="num">{lead.score}</div>
          <div className="lbl">Fit score</div>
        </div>
      </div>

      <div className="detail-grid">
        <div>
          <div className="section-title">Activity timeline</div>
          <div className="timeline">
            {timeline.map((t, i) => (
              <div className={'timeline-item ' + (t.variant || '')} key={i}>
                <div className="tl-head">
                  <span className="tl-type">{t.type}</span>
                  <span className="tl-time">{t.time}</span>
                </div>
                <div className="tl-title">{t.title}</div>
                <div className="tl-body">{t.body}</div>
                {t.email && (
                  <div className="email">
                    <span className="subject">件名: {t.email.subject}</span>
                    {t.email.body}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="section-title">Contact</div>
          <dl className="meta-list">
            <div>
              <dt>Name</dt>
              <dd>{lead.contact.name}</dd>
            </div>
            <div>
              <dt>Title</dt>
              <dd>{lead.contact.title}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{lead.contact.email}</dd>
            </div>
            <div>
              <dt>Website</dt>
              <dd>{lead.website}</dd>
            </div>
          </dl>

          <div className="section-title" style={{ marginTop: 32 }}>
            Engagement
          </div>
          <dl className="meta-list">
            <div>
              <dt>Touches</dt>
              <dd>{lead.touches}</dd>
            </div>
            <div>
              <dt>Open rate</dt>
              <dd>{lead.openRate}%</dd>
            </div>
            <div>
              <dt>Last action</dt>
              <dd>
                {lead.lastAction} <span style={{ color: '#a8a39c' }}>· {lead.lastActionAt}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  )
}
