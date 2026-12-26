import { useEffect, useState } from 'react'
import { Github, Linkedin, Mail, Download, MapPin, Menu, X, GraduationCap, Award, ExternalLink, Send, User } from 'lucide-react'
import contact from './data/contact'
import { projects, filters } from './data/projects'
import experience from './data/experience'
import edu from './data/education'
import certs from './data/certifications'
import skills from './data/skills'
import { CertViewer, certUrl, getCertParam } from './CertViewer'

const NAV = ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'contact']

function Btn({ children, className = '', ...p }) {
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.25}px)` }
  return <a className={'btn ' + className} onMouseMove={move} onMouseLeave={(e) => (e.currentTarget.style.transform = '')} {...p}>{children}</a>
}
const BASE = import.meta.env.BASE_URL

const Resume = ({ className }) => <Btn className={'grad ' + className} href={`${BASE}${contact.resume.replace(/^\//, '')}`} download={contact.resumeName}><Download size={16} />Download Resume</Btn>

function Tilt({ children, className = '' }) {
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    e.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg) translateY(-4px)` }
  return <div className={'glass tilt ' + className} onMouseMove={move} onMouseLeave={(e) => (e.currentTarget.style.transform = '')}>{children}</div>
}
const Chips = ({ items }) => <div className="chips">{items.map((t) => <span key={t}>{t}</span>)}</div>
const Sec = ({ id, title, sub, children }) => <section id={id} className="sec"><h2 className="rv">{title}</h2>{sub && <p className="sub rv">{sub}</p>}{children}</section>

function useTyping(words) {
  const [t, setT] = useState(''), [i, setI] = useState(0), [d, setD] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    const id = setTimeout(() => {
      if (!d) { setT(w.slice(0, t.length + 1)); if (t.length + 1 === w.length) setD(true) }
      else { setT(w.slice(0, t.length - 1)); if (t.length - 1 === 0) { setD(false); setI(i + 1) } }
    }, d ? (t.length === w.length ? 1300 : 35) : 70)
    return () => clearTimeout(id)
  }, [t, d, i])
  return t
}

function Count({ to, dec = 0 }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    let raf, started = false
    const el = document.getElementById('stats')
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return
      started = true; const t0 = performance.now()
      const tick = (n) => { const p = Math.min((n - t0) / 1400, 1); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(tick) }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <>{v.toFixed(dec)}</>
}

const T = ({ x, y, s = 8, c = '#c9cdea', w = 500, m, o = 1, an = 'start', children }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} opacity={o} textAnchor={an} fontFamily={m ? 'ui-monospace,Menlo,monospace' : 'Inter,sans-serif'}>{children}</text>)

function Mock({ art }) {
  const id = 'g' + art, f = { fill: 'rgba(255,255,255,.07)' }, a = { fill: `url(#${id})` }, cy = '#22d3ee', vi = '#8b5cf6'
  const Av = ({ x, y }) => <circle cx={x} cy={y} r="4.5" {...a} />
  const Bar = ({ x, y, w, o = 0.3 }) => <rect x={x} y={y} width={w} height="4" rx="2" fill="#fff" opacity={o} />
  const Chip = ({ x, y, w, label, c = cy }) => <g><rect x={x} y={y} width={w} height="10" rx="5" fill={c} fillOpacity=".18" stroke={c} strokeWidth=".6" /><T x={x + w / 2} y={y + 7.2} s="6" c={c} an="middle">{label}</T></g>
  const N = [0, 1, 2, 3, 4, 5]
  return (
    <svg viewBox="0 0 320 160" className="mock" role="img" aria-label={art + ' preview illustration'}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={vi} /><stop offset="1" stopColor={cy} /></linearGradient></defs>
      <rect width="320" height="160" fill="#0d0f2b" /><rect width="320" height="18" {...f} />
      <circle cx="10" cy="9" r="3" {...a} /><circle cx="20" cy="9" r="3" fill="#fff" opacity=".2" /><circle cx="30" cy="9" r="3" fill="#fff" opacity=".2" />
      <T x="316" y="156" s="6.5" o=".45" an="end">Illustrative preview</T>

      {art === 'dashboard' && <>
        <T x="44" y="12.5" s="7" c="#fff" w="600">Hostel Management</T>
        <rect y="18" width="62" height="142" fill="rgba(255,255,255,.04)" /><rect x="6" y="26" width="50" height="13" rx="4" {...a} opacity=".85" />
        <T x="12" y="35" s="7.5" c="#fff" w="600">Dashboard</T>{['Students', 'Rooms', 'Fees'].map((l, i) => <T key={l} x="12" y={54 + i * 16} s="7.5">{l}</T>)}
        <T x="72" y="31" s="9" c="#fff" w="600">Room availability</T>
        <circle cx="150" cy="28.5" r="3" fill={cy} /><T x="156" y="31" s="6.5">Available</T><circle cx="192" cy="28.5" r="3" fill={vi} /><T x="198" y="31" s="6.5">Occupied</T>
        {[['Boys block', 46, 52, 70], ['Girls block', 98, 104, 122]].map(([lb, ly, r1, r2], b) => <g key={lb}><T x="72" y={ly} s="7" c="#98a0c6">{lb}</T>
          {[r1, r2].map((y, ri) => N.map((i) => (i + ri * 2 + b) % 3 === 0
            ? <rect key={y + '-' + i} x={72 + i * 30} y={y} width="24" height="14" rx="3" fill={vi} opacity=".75" />
            : <rect key={y + '-' + i} x={72 + i * 30} y={y} width="24" height="14" rx="3" fill="rgba(34,211,238,.16)" stroke={cy} strokeWidth=".6" />))}</g>)}
        <rect x="256" y="40" width="58" height="110" rx="8" {...f} /><T x="262" y="53" s="7" c="#fff" w="600">Students</T>
        {[['Paid', cy], ['Pending', vi], ['Paid', cy]].map(([l, c], i) => <g key={i}><Av x={267} y={68 + i * 27} /><Bar x={276} y={65 + i * 27} w={30} /><Chip x={262} y={76 + i * 27} w={l === 'Paid' ? 26 : 34} label={l} c={c} /></g>)}</>}

      {art === 'events' && <>
        <T x="44" y="12.5" s="7" c="#fff" w="600">Event Management</T>
        <rect x="12" y="26" width="142" height="124" rx="8" {...f} /><T x="22" y="41" s="8.5" c="#fff" w="600">Create event</T>
        {['Event title', 'Date', 'Registration limit'].map((l, i) => <g key={l}><rect x="22" y={49 + i * 21} width="122" height="14" rx="4" fill="rgba(255,255,255,.08)" /><T x="28" y={58.5 + i * 21} s="6.8" c="#98a0c6">{l}</T></g>)}
        <rect x="22" y="118" width="122" height="20" rx="10" {...a} /><T x="83" y="131" s="7.5" c="#fff" w="600" an="middle">Create event</T>
        <rect x="162" y="26" width="146" height="124" rx="8" {...f} /><T x="172" y="41" s="8.5" c="#fff" w="600">Registrations</T>
        <rect x="172" y="49" width="126" height="6" rx="3" fill="#fff" opacity=".12" /><rect x="172" y="49" width="84" height="6" rx="3" {...a} /><T x="172" y="68" s="6.5" c="#98a0c6">Seats filled</T>
        {[['Registered', cy], ['Registered', cy], ['Cancelled', vi]].map(([l, c], i) => <g key={i}><Av x={181} y={86 + i * 21} /><Bar x={192} y={84 + i * 21} w={46} /><Chip x={250} y={81 + i * 21} w={48} label={l} c={c} /></g>)}</>}

      {art === 'auth' && <>
        <T x="44" y="12.5" s="7.5" c="#fff" w="700">CyberCues</T>
        <g opacity=".55"><T x="14" y="36" s="9" c="#fff" w="600">Learning</T><Bar x="14" y="42" w="110" />
          {[14, 92].map((x) => <g key={x}><rect x={x} y="54" width="70" height="52" rx="6" {...f} /><rect x={x + 6} y="60" width="58" height="24" rx="4" {...a} opacity=".6" /><polygon points={`${x + 31},66 ${x + 31},78 ${x + 41},72`} fill="#fff" /><Bar x={x + 6} y="92" w="40" /><Bar x={x + 6} y="99" w="26" o=".2" /></g>)}
          <rect x="14" y="116" width="148" height="5" rx="2.5" fill="#fff" opacity=".12" /><rect x="14" y="116" width="70" height="5" rx="2.5" {...a} /></g>
        <T x="14" y="146" s="6.5" c={cy}>Sign in / Sign up screens: my contribution</T>
        <rect x="182" y="26" width="128" height="122" rx="10" fill="#12143a" stroke={cy} strokeOpacity=".6" />
        <T x="194" y="44" s="9" c="#fff" w="700">Sign in</T>
        {['Email', 'Password'].map((l, i) => <g key={l}><rect x="194" y={52 + i * 20} width="104" height="14" rx="4" fill="rgba(255,255,255,.08)" /><T x="200" y={61.5 + i * 20} s="6.8" c="#98a0c6">{l}</T></g>)}
        <rect x="194" y="93" width="104" height="15" rx="7.5" {...a} /><T x="246" y="103" s="7.5" c="#fff" w="600" an="middle">Sign in</T>
        <T x="246" y="118" s="6.5" c="#98a0c6" an="middle">or</T>
        <rect x="194" y="123" width="104" height="16" rx="8" fill="rgba(255,255,255,.06)" stroke="#fff" strokeOpacity=".25" strokeWidth=".6" /><circle cx="206" cy="131" r="4.2" fill="#fff" /><T x="206" y="133.2" s="6" c="#0d0f2b" w="700" an="middle">G</T><T x="214" y="133.2" s="6.5" c="#fff">Continue with Google</T></>}

      {art === 'api' && <>
        <T x="44" y="12.5" s="7" c="#fff" w="600">Book API</T>
        <rect y="18" width="118" height="142" fill="rgba(255,255,255,.04)" /><rect x="4" y="26" width="110" height="16" rx="4" {...a} opacity=".25" />
        {[['GET', '/books', cy], ['GET', '/books/{id}', cy], ['POST', '/books', vi], ['PUT', '/books/{id}', vi], ['DELETE', '/books/{id}', vi]].map(([mth, p, c], i) => <g key={i}><Chip x={8} y={29 + i * 22} w={mth.length > 3 ? 32 : 26} label={mth} c={c} /><T x={mth.length > 3 ? 46 : 40} y={37 + i * 22} s="6.8" m c="#c9cdea">{p}</T></g>)}
        <T x="128" y="32" s="8.5" c="#fff" w="600" m>GET /books</T>
        <rect x="126" y="40" width="188" height="108" rx="6" fill="#0a0c24" stroke="#fff" strokeOpacity=".1" /><T x="134" y="53" s="6.5" c="#98a0c6">Response</T><Chip x="272" y="45" w="36" label="200 OK" />
        <T x="136" y="72" s="8" m c="#98a0c6">[</T><T x="144" y="84" s="8" m c="#98a0c6">{'{'}</T>
        <T x="152" y="96" s="7.5" m c={cy}>"title":</T><T x="190" y="96" s="7.5" m c="#c4b5fd">"Book title",</T>
        <T x="152" y="108" s="7.5" m c={cy}>"author":</T><T x="196" y="108" s="7.5" m c="#c4b5fd">"Author name"</T>
        <T x="144" y="120" s="8" m c="#98a0c6">{'}'}</T><T x="136" y="132" s="8" m c="#98a0c6">]</T></>}
    </svg>
  )
}

function ContactForm() {
  const [v, setV] = useState({ name: '', email: '', subject: '', message: '', hp: '' })
  const [err, setErr] = useState({}), [st, setSt] = useState(null)
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    const x = {}
    if (v.name.trim().length < 2) x.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = 'Enter a valid email address.'
    if (v.subject.trim().length < 3) x.subject = 'Add a short subject.'
    if (v.message.trim().length < 10) x.message = 'Write at least 10 characters.'
    setErr(x); if (Object.keys(x).length) return
    const key = import.meta.env.VITE_WEB3FORMS_KEY
    if (!key) return setSt({ ok: false, m: 'Form not configured yet. Add VITE_WEB3FORMS_KEY to your .env file.' })
    setSt({ m: 'Sending…' })
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, name: v.name, email: v.email, subject: v.subject, message: v.message, botcheck: v.hp }) })
      const d = await r.json()
      if (d.success) { setSt({ ok: true, m: 'Message sent. I will reply soon.' }); setV({ name: '', email: '', subject: '', message: '', hp: '' }) }
      else setSt({ ok: false, m: d.message || 'Could not send. Please try again.' })
    } catch { setSt({ ok: false, m: 'Network error. Check your connection and try again.' }) }
  }
  const F = ({ k, label, area }) => (
    <label className="fld">{label}{area ? <textarea rows="5" value={v[k]} onChange={set(k)} /> : <input type={k === 'email' ? 'email' : 'text'} value={v[k]} onChange={set(k)} />}{err[k] && <em>{err[k]}</em>}</label>)
  return (
    <form className="glass form" onSubmit={submit} noValidate>
      <input className="hp" tabIndex="-1" autoComplete="off" value={v.hp} onChange={set('hp')} aria-hidden="true" />
      <div className="two"><F k="name" label="Name" /><F k="email" label="Email" /></div>
      <F k="subject" label="Subject" /><F k="message" label="Message" area />
      <button className="btn grad" type="submit" disabled={st && st.ok === undefined}><Send size={16} />Send Message</button>
      {st && <p className={'msg ' + (st.ok ? 'ok' : st.ok === false ? 'bad' : '')} role="status">{st.m}</p>}
    </form>)
}

function Portfolio() {
  const [open, setOpen] = useState(false), [prog, setProg] = useState(0), [act, setAct] = useState(''), [flt, setFlt] = useState('All'), [noPhoto, setNoPhoto] = useState(false)
  const role = useTyping(['Aspiring Software Engineer', 'Full Stack Developer', 'Java Developer'])
  useEffect(() => {
    const sc = () => { const h = document.documentElement; setProg((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100)
      let a = ''; NAV.forEach((id) => { const el = document.getElementById(id); if (el && el.offsetTop <= h.scrollTop + 140) a = id }); setAct(a) }
    const mm = (e) => { document.documentElement.style.setProperty('--mx', e.clientX + 'px'); document.documentElement.style.setProperty('--my', e.clientY + 'px') }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 })
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    addEventListener('scroll', sc, { passive: true }); addEventListener('mousemove', mm); sc()
    return () => { removeEventListener('scroll', sc); removeEventListener('mousemove', mm); io.disconnect() }
  }, [flt])
  const shown = projects.filter((p) => flt === 'All' || p.category === flt)
  const social = [[contact.github, Github, 'GitHub'], [contact.linkedin, Linkedin, 'LinkedIn'], [contact.email && 'mailto:' + contact.email, Mail, 'Email']].filter((s) => s[0])

  return (<>
    <div className="bgfx" aria-hidden="true"><i className="orb o1" /><i className="orb o2" /><i className="cg" /></div>
    <div className="prog" style={{ width: prog + '%' }} />
    <header className="nav glass"><a href="#top" className="logo">Preethi V</a>
      <nav className={open ? 'links open' : 'links'}>{NAV.map((n) => <a key={n} href={'#' + n} className={act === n ? 'on' : ''} onClick={() => setOpen(false)}>{n[0].toUpperCase() + n.slice(1)}</a>)}<Resume className="sm" /></nav>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button></header>

    <main id="top">
      <section className="hero">
  <div className="rv">
    <p className="hi">Hi, I'm</p>
    <h1>Preethi V</h1>

    <p className="role">
      {role}
      <b className="caret" />
    </p>

    <p className="lead">
      B.Tech Information Technology student building full stack apps with Java, SQL, React and Node.js.
    </p>

    <div className="cta">
      <Btn className="ghost" href="#projects">View Projects</Btn>
      <Resume />

      {social.slice(0, 2).map(([h, I, l]) => (
        <a
          key={l}
          className="ico"
          href={h}
          target="_blank"
          rel="noreferrer"
          aria-label={l}
        >
          <I size={20} />
        </a>
      ))}
    </div>
  </div>

  <div className="ph rv">
    <div>
      {noPhoto ? (
        <div className="phf">
          <User size={72} />
          <span>Add src: public/profile.jpg</span>
        </div>
      ) : (
        <img
          src={`${BASE}profile.jpg`}
          alt="Portrait of Preethi V"
          onError={() => setNoPhoto(true)}
        />
      )}
    </div>
  </div>
</section>

      <Sec id="about" title="About me">
        <div className="two about"><p className="rv big">I'm Preethi, a B.Tech Information Technology student at Jeppiaar Institute of Technology (2023–2027). I build full stack applications with Java, SQL, React and Node.js, and I enjoy turning practical problems into clean, working software. After a Java Developer internship at Codtech IT Solutions, I completed an AI Developer internship at Zophrix, where I worked on React interfaces, authentication flows and REST API integrations. I'm looking for a Software Engineer or Full Stack Developer role where I can keep learning and ship real features.</p>
          <div id="stats" className="stats rv">{[[experience.length, 'Internships'], [projects.length, 'Projects'], [certs.length, 'Certifications'], [edu.cgpa, 'CGPA', 2]].map(([n, l, d]) => <div className="glass" key={l}><strong><Count to={n} dec={d || 0} /></strong><span>{l}</span></div>)}</div></div>
      </Sec>

      <Sec id="skills" title="Technical skills"><div className="grid3">{Object.entries(skills).map(([k, list]) => <Tilt key={k} className="rv sk"><h3>{k}</h3><Chips items={list} /></Tilt>)}</div></Sec>

      <Sec id="experience" title="Internship experience"><div className="tl">{experience.map((e) => (
        <article key={e.company} className={'rv item' + (e.current ? ' cur' : '')}><i className="nd" /><div className="glass card">
          <div className="top"><div><h3>{e.role}</h3><p className="co">{e.company}</p></div><div className="meta"><span className={'badge ' + (e.current ? 'live' : '')}>{e.current ? 'CURRENTLY WORKING' : e.status}</span><span className="per">{e.period}</span></div></div>
          <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul><Chips items={e.tech} />{e.certificate && <a className="btn ghost sm" style={{ marginTop: 16 }}href={certUrl(e.certificate)} target="_blank" rel="noreferrer" aria-label={`View certificate: ${e.role}, ${e.company} (opens in new tab)`}><ExternalLink size={15} />View Certificate</a>}</div></article>))}</div></Sec>

      <Sec id="projects" title="Featured projects">
        <div className="tabs rv" role="tablist">{filters.map((f) => <button key={f} role="tab" aria-selected={flt === f} className={flt === f ? 'on' : ''} onClick={() => setFlt(f)}>{f}</button>)}</div>
        <div className="grid2">{shown.map((p) => <Tilt key={p.title} className={'proj rv' + (p.featured ? ' feat' : '')}>
          {p.badge && <span className="ribbon">{p.badge}</span>}
          {p.image ? <img className="mock" src={p.image} alt={p.title + ' screenshot'} /> : <Mock art={p.art} />}
          <div className="pb"><h3>{p.title}</h3><p>{p.description}</p><Chips items={p.tech} />
            <div className="pl">{p.github && <a className="btn ghost sm" href={p.github} target="_blank" rel="noreferrer"><Github size={15} />GitHub</a>}{p.live && <a className="btn grad sm" href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={15} />Live Demo</a>}</div></div></Tilt>)}</div>
      </Sec>

      <Sec id="education" title="Education"><div className="tl"><article className="rv item cur"><i className="nd" /><div className="glass card">
        <div className="top"><div><h3><GraduationCap size={20} /> {edu.degree}</h3><p className="co">{edu.school}</p></div><div className="meta"><span className="badge live">{edu.status}</span><span className="per">{edu.period}</span></div></div>
        <div className="cg-badge"><strong>{edu.cgpa.toFixed(2)}</strong><span>/ 10 CGPA<br /><small>{edu.cgpaNote}</small></span></div><Chips items={edu.courses} /></div></article></div></Sec>

     <Sec id="certifications" title="Certifications">
  <div className="grid3">
    {certs.map((c) => (
      <Tilt key={c.name} className="rv cert">
        <Award size={30} className="ci" />
        <h3>{c.name}</h3>
        <p>{c.issuer}</p>
        <small>{c.date}</small>

        {c.link && (
          <a
            className="btn ghost sm"
           href={certUrl(c.link)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`View certificate: ${c.name}`}
          >
            <ExternalLink size={15} />
            View Certificate
          </a>
        )}
      </Tilt>
    ))}
  </div>
</Sec>

      <Sec id="contact" title="Let's connect"><div className="two cont">
        <div className="rv"><p className="big">Have an opportunity or a project in mind? Send a message and I will get back to you.</p>
          {contact.location && <p className="loc"><MapPin size={16} />{contact.location}</p>}
          {contact.email && <p className="loc"><Mail size={16} /><a href={'mailto:' + contact.email}>{contact.email}</a></p>}
          <div className="cta">{social.map(([h, I, l]) => <a key={l} className="ico" href={h} target="_blank" rel="noreferrer" aria-label={l}><I size={20} /></a>)}</div></div>
        <div className="rv"><ContactForm /></div></div></Sec>
    </main>
    <footer>© {new Date().getFullYear()} Preethi V · Built with React and Vite</footer>
  </>)
}
export default function App() {
  const file = getCertParam()
  return file ? <CertViewer file={file} /> : <Portfolio />
}