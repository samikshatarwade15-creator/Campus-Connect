import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowRight, CalendarDays, Check, ChevronLeft, Clock3, Compass, MapPin, Search, Users, X } from 'lucide-react'
import { getEvent, getEvents, getRegistrations, registerForEvent } from './api.js'

const categories = ['All', 'AI', 'Robotics', 'Open Source']
const art = [
  { icon: '✳', label: 'IDEAS INTO REALITY', color: 'lavender' },
  { icon: '◉', label: 'BUILD SOMETHING NEW', color: 'peach' },
  { icon: '⌘', label: 'CODE WITH THE COMMUNITY', color: 'mint' },
  { icon: '✺', label: 'MEET YOUR PEOPLE', color: 'blue' },
]
const titleCategory = (title = '') => /robot|rover|drone/i.test(title) ? 'Robotics' : /open source|sprint/i.test(title) ? 'Open Source' : /ai|machine|build/i.test(title) ? 'AI' : 'Campus'
const formatDate = (value) => {
  if (!value) return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

function App() {
  const [page, setPage] = useState('explore')
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [registeredIds, setRegisteredIds] = useState(new Set())

  const loadEvents = useCallback(async (search = '') => {
    setLoading(true)
    try {
      const result = await getEvents(search)
      setEvents(Array.isArray(result) ? result : [])
      setError('')
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }, [])

  const loadRegistrations = useCallback(async () => {
    try {
      const result = await getRegistrations()
      const list = Array.isArray(result) ? result : []
      setRegistrations(list)
      setRegisteredIds(new Set(list.map((item) => item.events?.id).filter(Boolean)))
    } catch (e) { setError(e.message) }
  }, [])

  useEffect(() => { loadEvents(); loadRegistrations() }, [loadEvents, loadRegistrations])
  useEffect(() => {
    const timer = setTimeout(() => loadEvents(query), 280)
    return () => clearTimeout(timer)
  }, [query, loadEvents])

  const visibleEvents = useMemo(() => events.filter((event) => category === 'All' || titleCategory(event.title) === category), [events, category])

  async function showDetails(event) {
    setSelected({ ...event, loadingDetails: true })
    try { setSelected(await getEvent(event.id)) }
    catch (e) { setError(e.message); setSelected(null) }
  }

  async function joinEvent(eventId) {
    setBusy(true); setNotice('')
    try {
      await registerForEvent(eventId)
      setRegisteredIds((ids) => new Set([...ids, eventId]))
      setNotice('You’re registered! See you there.')
      await loadRegistrations()
      const details = await getEvent(eventId)
      setSelected(details)
      await loadEvents(query)
    } catch (e) { setNotice(e.message) }
    finally { setBusy(false) }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#explore" onClick={(e) => { e.preventDefault(); setPage('explore'); setSelected(null) }}>
          <span className="brand-mark"><Compass size={19} strokeWidth={2.3} /></span>
          <span>Campus<span className="brand-light">Connect</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <button className={`nav-link ${page === 'explore' && !selected ? 'active' : ''}`} onClick={() => { setPage('explore'); setSelected(null) }}>Explore Events</button>
          <button className={`nav-link ${page === 'registrations' ? 'active' : ''}`} onClick={() => { setPage('registrations'); setSelected(null); loadRegistrations() }}>My Registrations</button>
        </nav>
        <div className="user-pill"><span className="avatar">S</span><span className="user-email">student1@campus.edu</span></div>
      </header>

      <main className="main-content">
        {selected ? <>
          <button className="back-link" onClick={() => { setSelected(null); setNotice('') }}><ChevronLeft size={17} /> Back to events</button>
          {notice && <div className={notice.includes('registered') ? 'notice success' : 'notice'} role="status">{notice}</div>}
          <section className="detail-layout">
            <div className={`detail-art art-${art[events.findIndex((e) => e.id === selected.id) % art.length]?.color || 'lavender'}`}><span className="art-orbit orbit-one"/><span className="art-orbit orbit-two"/><span className="detail-symbol">{art[events.findIndex((e) => e.id === selected.id) % art.length]?.icon || '✳'}</span><span className="art-caption">{art[events.findIndex((e) => e.id === selected.id) % art.length]?.label || 'CAMPUS EXPERIENCE'}</span></div>
            <div className="detail-copy">
              <span className="eyebrow">{titleCategory(selected.title)} · CAMPUS EVENT</span>
              <h1>{selected.title}</h1>
              <p className="detail-intro">Make time for something new. Meet curious people, share ideas, and build skills together at this campus event.</p>
              <div className="detail-facts">
                <div className="fact"><CalendarDays /><span><b>Date</b><small>{formatDate(selected.date || selected.event_date) || 'Date announced soon'}</small></span></div>
                <div className="fact"><Clock3 /><span><b>Time</b><small>{selected.time || 'Time announced soon'}</small></span></div>
                <div className="fact"><MapPin /><span><b>Location</b><small>{selected.location || selected.venue || 'On campus'}</small></span></div>
                <div className="fact"><Users /><span><b>Availability</b><small>{selected.seats_left ?? selected.capacity ?? '—'} seats left</small></span></div>
              </div>
              <div className="detail-action">
                <button className="button primary" disabled={busy || selected.loadingDetails || registeredIds.has(selected.id) || selected.seats_left === 0} onClick={() => joinEvent(selected.id)}>
                  {busy ? 'Registering…' : registeredIds.has(selected.id) ? <><Check size={17} /> You’re registered</> : selected.seats_left === 0 ? 'Event full' : <>Register for event <ArrowRight size={17} /></>}
                </button>
                <p>Free to join · Open to all students</p>
              </div>
            </div>
          </section>
        </> : page === 'registrations' ? <>
          <section className="page-heading compact-heading"><span className="eyebrow">YOUR CAMPUS PLANS</span><h1>My Registrations</h1><p>All the events you’re looking forward to, in one place.</p></section>
          {error && <ErrorBox message={error} onRetry={loadRegistrations} />}
          <section className="event-grid">
            {registrations.map((item, index) => item.events && <EventCard key={item.id} event={item.events} index={index} isRegistered onDetails={showDetails} />)}
          </section>
          {!error && registrations.length === 0 && <EmptyState title="Your calendar has room to grow" text="Explore events and register for something that sparks your interest." onClick={() => { setPage('explore'); loadEvents() }} />}
        </> : <>
          <section className="hero">
            <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot" /> YOUR CAMPUS, YOUR COMMUNITY</span><h1>Find your next<br /><span>campus experience.</span></h1><p>Good ideas start when people get together. Find your people, learn something new, and make this semester count.</p></div>
            <div className="hero-visual" aria-hidden="true"><div className="hero-circle circle-back"/><div className="hero-circle circle-front"><span>✳</span></div><span className="floating-tag tag-one">meet & make <span>✦</span></span><span className="floating-tag tag-two">your next idea starts here</span><span className="hero-spark spark-one">✳</span><span className="hero-spark spark-two">✦</span></div>
            <div className="hero-foot"><span>01 <i/> DISCOVER SOMETHING NEW</span><span className="hero-foot-right">MADE FOR CAMPUS LIFE <span>↗</span></span></div>
          </section>
          {error && <ErrorBox message={error} onRetry={() => loadEvents(query)} />}
          <section className="discovery">
            <div className="section-title"><div><span className="eyebrow">A GOOD PLACE TO START</span><h2>What’s happening</h2></div><span className="event-count">{loading ? 'Loading events…' : `${visibleEvents.length} ${visibleEvents.length === 1 ? 'event' : 'events'}`}</span></div>
            <div className="discovery-controls">
              <label className="search-box"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search events..." aria-label="Search events" />{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={16} /></button>}</label>
              <div className="filters" role="group" aria-label="Filter by category">{categories.map((item) => <button key={item} aria-pressed={category === item} className={`filter-chip ${category === item ? 'selected' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
            </div>
            {loading ? <div className="event-grid">{[0,1,2].map((n) => <div className="skeleton-card" key={n}><div/><span/><span/></div>)}</div> : visibleEvents.length ? <div className="event-grid">{visibleEvents.map((event, index) => <EventCard key={event.id} event={event} index={index} isRegistered={registeredIds.has(event.id)} onDetails={showDetails} />)}</div> : <EmptyState title="No events found just yet" text={query || category !== 'All' ? 'Try another search or category to find your next campus experience.' : 'Check back soon for new campus events.'} onClick={() => { setQuery(''); setCategory('All') }} action="Clear filters" />}
          </section>
        </>}
      </main>
      <footer className="site-footer"><a className="brand footer-brand" href="#explore" onClick={(e) => { e.preventDefault(); setPage('explore'); setSelected(null) }}><span className="brand-mark"><Compass size={17} /></span><span>Campus<span className="brand-light">Connect</span></span></a><span>Find your people. Make something happen.</span><span>BUILT FOR CAMPUS LIFE <b>✳</b></span></footer>
    </div>
  )
}

function EventCard({ event, index, isRegistered, onDetails }) {
  const theme = art[((index % art.length) + art.length) % art.length]
  const remaining = event.seats_left ?? event.capacity
  return <article className="event-card">
    <button className={`card-art art-${theme.color}`} onClick={() => onDetails(event)} aria-label={`View ${event.title}`}><span className="card-art-index">CAMPUSCONNECT / EVENT 0{index + 1}</span><span className="card-art-symbol">{theme.icon}</span><span className="card-art-label">{theme.label}</span><span className="card-art-arrow"><ArrowRight size={17} /></span></button>
    <div className="card-content"><div className="card-meta"><span className="category-tag">{titleCategory(event.title)}</span><span className={`seat-badge ${remaining === 0 ? 'full' : ''}`}>{isRegistered ? 'Registered' : remaining === 0 ? 'Fully booked' : `${remaining ?? '—'} seats left`}</span></div><h3>{event.title}</h3><div className="card-info"><span><CalendarDays size={15} />{formatDate(event.date || event.event_date) || 'Date announced soon'}</span><span><MapPin size={15} />{event.location || event.venue || 'On campus'}</span></div><button className="card-link" onClick={() => onDetails(event)}>View details <ArrowRight size={16} /></button></div>
  </article>
}

function ErrorBox({ message, onRetry }) { return <div className="error-box" role="alert"><span><b>We couldn’t load the latest updates.</b><small>{message}</small></span><button onClick={onRetry}>Try again</button></div> }
function EmptyState({ title, text, onClick, action = 'Explore events' }) { return <div className="empty-state"><span className="empty-icon"><Compass size={23} /></span><h3>{title}</h3><p>{text}</p><button className="button secondary" onClick={onClick}>{action} <ArrowRight size={16} /></button></div> }

export default App
