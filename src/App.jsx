import { useRef } from 'react'
import { jobs } from './data/jobs.js'
import { useRoute } from './route.js'
import { Arrow, Bullet, Out } from './ui.jsx'
import Home from './pages/Home.jsx'
import Job from './pages/Job.jsx'
import Colleges from './pages/Colleges.jsx'
import Start from './pages/Start.jsx'

function Menu({ route }) {
  // <dialog> gives us Esc to close and keeps keyboard focus inside for free.
  const dialog = useRef(null)
  const close = () => dialog.current.close()
  const current = (page, id) => (route.page === page && route.id === id ? 'page' : undefined)

  return (
    <>
      <button className="burger" type="button" onClick={() => dialog.current.showModal()}>
        <span className="burger-label">Menu</span>
        <span className="burger-lines" aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        className="menu"
        aria-label="Menu"
        onClick={(e) => (e.target === e.currentTarget || e.target.closest('a')) && close()}
      >
        <nav>
          <button className="burger is-open" type="button" onClick={close}>
            <span className="burger-label">Close</span>
            <span className="burger-lines" aria-hidden="true" />
          </button>
          <a href="#/" aria-current={current('home')}>Home</a>
          <ul>
            {jobs.map((job) => (
              <li key={job.id}>
                <a href={`#/jobs/${job.id}`} aria-current={current('job', job.id)}>
                  <Bullet job={job} />
                  {job.title}
                </a>
              </li>
            ))}
          </ul>
          <a href="#/start" aria-current={current('start')}>Start now</a>
          <a href="#/colleges" aria-current={current('colleges')}>NYC colleges</a>
        </nav>
      </dialog>
    </>
  )
}

export default function App() {
  const route = useRoute()

  return (
    <>
      <header className="sign">
        <a className="wordmark" href="#/">
          Way In <Arrow />
        </a>
        <Menu route={route} />
      </header>

      <main>
        {route.page === 'home' && <Home />}
        {route.page === 'job' && <Job key={route.id} id={route.id} />}
        {route.page === 'colleges' && <Colleges />}
        {route.page === 'start' && <Start />}
      </main>

      <footer>
        <p>
          Facts checked December 2026. Pay, tuition and deadlines change, so open the source before you
          decide anything.
        </p>
        <p>
          Job market numbers:{' '}
          <Out href="https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm">
            US Bureau of Labor Statistics
          </Out>
          ,{' '}
          <Out href="https://www.infosecurity-magazine.com/news/cybersecurity-job-postings-fall/">
            Infosecurity Magazine on the CyberSN report
          </Out>
        </p>
      </footer>
    </>
  )
}
