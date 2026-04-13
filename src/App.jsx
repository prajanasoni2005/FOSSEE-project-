import { useMemo, useState } from 'react';
import {
  checklist,
  instructorQueue,
  stateCoverage,
  statCards,
  testimonials,
  typeSplit,
  upcomingWorkshops,
  workshopTypes,
} from './data';

const filters = ['All', 'Python', 'Simulation', 'Documentation', 'Numerical'];

function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeRole, setActiveRole] = useState('Coordinator');
  const [form, setForm] = useState({
    workshopType: workshopTypes[0].name,
    date: '2026-04-24',
    institute: 'IIT Bhilai',
    city: 'Bhilai',
    accepted: true,
  });

  const filteredWorkshops = useMemo(() => {
    if (activeFilter === 'All') return workshopTypes;
    return workshopTypes.filter((item) => item.tags.includes(activeFilter));
  }, [activeFilter]);

  const donutStyle = {
    background: 'conic-gradient(var(--accent) 0deg 151deg, var(--accent-2) 151deg 237deg, var(--accent-3) 237deg 305deg, var(--accent-4) 305deg 360deg)',
  };

  return (
    <div className="app-shell">
      <header className="hero-shell">
        <nav className="topbar" aria-label="Primary navigation">
          <div className="brand-block">
            <div className="brand-mark">WB</div>
            <div>
              <p className="eyebrow">FOSSEE workshop booking</p>
              <h1>Workshop Booking</h1>
            </div>
          </div>
          <div className="pill-group" role="tablist" aria-label="User role switcher">
            {['Coordinator', 'Instructor'].map((role) => (
              <button
                key={role}
                type="button"
                className={`pill ${activeRole === role ? 'pill-active' : ''}`}
                onClick={() => setActiveRole(role)}
                aria-pressed={activeRole === role}
              >
                {role}
              </button>
            ))}
          </div>
        </nav>

        <section className="hero-grid">
          <div className="hero-copy card card-hero">
            <span className="section-tag">Mobile-first booking flow</span>
            <h2>Book and manage workshops with a cleaner, simpler interface.</h2>
            <p>
              A simplified mobile-first redesign focused on readability, quick actions, and a smoother booking flow.
            </p>
            <div className="hero-actions">
              <a href="#booking" className="button-primary">Book a workshop</a>
              <a href="#catalog" className="button-secondary">Browse catalog</a>
            </div>
            <ul className="bullet-list" aria-label="Redesign benefits">
              <li>Cleaner spacing for faster scanning</li>
              <li>Clearer hierarchy across booking and review flows</li>
              <li>Mobile-friendly cards, forms, and status sections</li>
            </ul>
          </div>

          <div className="hero-panel card">
            <div className="hero-panel-head">
              <div>
                <p className="eyebrow">Live summary</p>
                <h3>Booking pulse</h3>
              </div>
              <span className="status-badge status-success">System healthy</span>
            </div>
            <div className="stats-grid">
              {statCards.map((card) => (
                <article className="stat-tile" key={card.label}>
                  <p>{card.label}</p>
                  <strong>{card.value}</strong>
                  <span>{card.helper}</span>
                </article>
              ))}
            </div>
          </div>
        </section>
      </header>

      <main className="content-stack">
        <section id="catalog" className="section-block">
          <div className="section-head">
            <div>
              <p className="eyebrow">Core structure retained</p>
              <h2>Workshop catalog</h2>
            </div>
            <div className="filter-row" role="toolbar" aria-label="Workshop filters">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`chip ${activeFilter === filter ? 'chip-active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="workshop-grid">
            {filteredWorkshops.map((workshop) => (
              <article className="card workshop-card" key={workshop.id}>
                <div className="workshop-topline">
                  <span className="small-tag">{workshop.duration}</span>
                  <span className="small-tag subtle">{workshop.level}</span>
                </div>
                <h3>{workshop.name}</h3>
                <p>{workshop.summary}</p>
                <div className="tag-row">
                  {workshop.tags.map((tag) => (
                    <span className="mini-tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="card-divider" />
                <div className="workshop-footer">
                  <span>{workshop.audience}</span>
                  <button type="button" className="link-button">View details</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="dashboard-grid">
          <section id="booking" className="card booking-card">
            <div className="section-head compact">
              <div>
                <p className="eyebrow">Coordinator workflow</p>
                <h2>Propose a workshop</h2>
              </div>
              <span className="status-badge">3-step flow</span>
            </div>

            <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
              <label>
                Workshop type
                <select
                  value={form.workshopType}
                  onChange={(e) => setForm((prev) => ({ ...prev, workshopType: e.target.value }))}
                >
                  {workshopTypes.map((item) => (
                    <option key={item.id} value={item.name}>{item.name}</option>
                  ))}
                </select>
              </label>

              <div className="field-grid">
                <label>
                  Preferred date
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                  />
                </label>
                <label>
                  City
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                  />
                </label>
              </div>

              <label>
                Institute / organization
                <input
                  type="text"
                  value={form.institute}
                  onChange={(e) => setForm((prev) => ({ ...prev, institute: e.target.value }))}
                />
              </label>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={form.accepted}
                  onChange={(e) => setForm((prev) => ({ ...prev, accepted: e.target.checked }))}
                />
                <span>I accept the workshop terms and conditions.</span>
              </label>

              <div className="hero-actions stretch">
                <button type="submit" className="button-primary">Submit proposal</button>
                <button type="button" className="button-secondary">Save draft</button>
              </div>
            </form>
          </section>

          <aside className="card preview-card">
            <div className="section-head compact">
              <div>
                <p className="eyebrow">Live preview</p>
                <h2>Request summary</h2>
              </div>
            </div>
            <div className="summary-panel">
              <div className="summary-row">
                <span>Workshop</span>
                <strong>{form.workshopType}</strong>
              </div>
              <div className="summary-row">
                <span>Preferred date</span>
                <strong>{new Date(form.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</strong>
              </div>
              <div className="summary-row">
                <span>Institute</span>
                <strong>{form.institute}</strong>
              </div>
              <div className="summary-row">
                <span>Location</span>
                <strong>{form.city}</strong>
              </div>
              <div className="summary-row">
                <span>TnC status</span>
                <strong>{form.accepted ? 'Accepted' : 'Pending'}</strong>
              </div>
            </div>

            <div className="timeline-box">
              <h3>What happens next</h3>
              <ol>
                <li>Coordinator submits workshop request.</li>
                <li>Instructor reviews and accepts or proposes a new date.</li>
                <li>Status page updates with confirmation and workshop details.</li>
              </ol>
            </div>
          </aside>
        </section>

        <section className="dashboard-grid secondary-grid">
          <section className="card status-card">
            <div className="section-head compact">
              <div>
                <p className="eyebrow">Coordinator status</p>
                <h2>Upcoming and requested workshops</h2>
              </div>
              <button type="button" className="link-button">View all</button>
            </div>
            <div className="list-stack">
              {upcomingWorkshops.map((item) => (
                <article className="list-card" key={item.id}>
                  <div>
                    <p className="list-id">{item.id}</p>
                    <h3>{item.title}</h3>
                    <p>{item.institute} · {item.city}</p>
                  </div>
                  <div className="list-meta">
                    <span>{item.date}</span>
                    <span className={`status-badge ${item.status === 'Accepted' ? 'status-success' : 'status-warn'}`}>
                      {item.status}
                    </span>
                    <small>{item.response}</small>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="card queue-card">
            <div className="section-head compact">
              <div>
                <p className="eyebrow">Instructor dashboard</p>
                <h2>Review queue</h2>
              </div>
              <span className="status-badge">{activeRole} mode</span>
            </div>
            <div className="list-stack">
              {instructorQueue.map((item) => (
                <article className="queue-item" key={item.id}>
                  <div className="queue-head">
                    <div>
                      <p className="list-id">{item.id}</p>
                      <h3>{item.title}</h3>
                    </div>
                    <span className="small-tag">{item.priority}</span>
                  </div>
                  <p>{item.coordinator} · {item.institute}</p>
                  <small>Preferred date: {item.preferredDate}</small>
                  <p className="queue-note">{item.notes}</p>
                  <div className="action-row">
                    <button type="button" className="button-primary tiny">Accept</button>
                    <button type="button" className="button-secondary tiny">Reschedule</button>
                    <button type="button" className="ghost-button tiny">Delete</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </section>

        <section className="section-block">
          <div className="section-head">
            <div>
              <p className="eyebrow">Public statistics</p>
              <h2>Readable at a glance</h2>
            </div>
            <span className="status-badge">CSS-only charts</span>
          </div>

          <div className="stats-showcase">
            <article className="card map-card">
              <h3>Workshop reach by state</h3>
              <div className="bar-stack">
                {stateCoverage.map((item) => (
                  <div key={item.state} className="bar-item">
                    <div className="bar-label-row">
                      <span>{item.state}</span>
                      <strong>{item.value}</strong>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="card donut-card">
              <h3>Workshop type split</h3>
              <div className="donut-wrap">
                <div className="donut" style={donutStyle} aria-hidden="true">
                  <div className="donut-hole">100%</div>
                </div>
                <div className="legend-stack">
                  {typeSplit.map((item, index) => (
                    <div className="legend-row" key={item.name}>
                      <span className={`legend-dot dot-${index + 1}`} />
                      <span>{item.name}</span>
                      <strong>{item.value}%</strong>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section-block">
          <div className="section-head">
            <div>
              <p className="eyebrow">Design choices</p>
              <h2>Why this works better</h2>
            </div>
          </div>
          <div className="checklist-grid">
            {checklist.map((item) => (
              <article className="card check-card" key={item}>
                <div className="check-mark">✓</div>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block testimonials-block">
          <div className="section-head">
            <div>
              <p className="eyebrow">User voice</p>
              <h2>Feedback snapshots</h2>
            </div>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article className="card testimonial-card" key={item.name}>
                <p className="quote-mark">“</p>
                <p>{item.text}</p>
                <div className="testimonial-foot">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
