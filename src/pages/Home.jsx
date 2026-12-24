import { jobs } from '../data/jobs.js'
import { Arrow, Bullet } from '../ui.jsx'

// The map: five lines leave one station and each turns off at its own row.
// Row height is shared with the CSS so the lines always meet the job names.
const TOP = 104
const ROW = 128
const GAP = 11
const CURVE = 22

function linePath(i) {
  const x = 6 + (jobs.length - 1 - i) * GAP
  const y = TOP + ROW * i + ROW / 2
  // Runs far to the right on purpose. The SVG clips it at any screen width.
  return `M${x} 20 V${y - CURVE} Q${x} ${y} ${x + CURVE} ${y} H1200`
}

function Map() {
  return (
    <div className="map" style={{ '--top': `${TOP}px`, '--row': `${ROW}px` }}>
      <svg height={TOP + ROW * jobs.length} aria-hidden="true">
        {jobs.map((job, i) => (
          <path key={job.id} d={linePath(i)} stroke={job.color} pathLength="1" style={{ '--i': i }} />
        ))}
        <rect x="1" y="9" width={GAP * 4 + 10} height="22" rx="11" />
      </svg>

      <p className="map-start">
        <strong>You are here</strong>
        Junior year. React, JavaScript and most of Python.
      </p>

      <ol>
        {jobs.map((job) => (
          <li key={job.id}>
            <a href={`#/jobs/${job.id}`}>
              <Bullet job={job} style={{ '--line': job.color, viewTransitionName: `bullet-${job.id}` }} />
              <span className="map-text">
                <strong>{job.title}</strong>
                <span>{job.short}</span>
              </span>
              <span className="map-pay">{job.pay}</span>
              <Arrow />
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <title>Way In: five cybersecurity jobs and how to get them</title>

      <div className="hero">
        <h1 tabIndex={-1}>Five ways into cybersecurity</h1>
        <p className="lead">
          A job manual for a New York high school junior who already writes code. Pick a line to see what
          the job does, what it stops, and every stop on the way there.
        </p>
      </div>

      <Map />

      <section className="section">
        <h2>Compare the five</h2>
        <div>
          <p>
            These are five of the best-known jobs in the field, in order of how well they fit what you
            already know. Line 1 is the closest match, because web code is what it protects.
          </p>
          <table className="compare">
            <thead>
              <tr>
                <th scope="col">Job</th>
                <th scope="col">Coding</th>
                <th scope="col">Algorithms</th>
                <th scope="col">Getting the first job</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id}>
                  <th scope="row">
                    <span><Bullet job={job} /> {job.title}</span>
                  </th>
                  <td data-label="Coding">{job.coding}</td>
                  <td data-label="Algorithms">{job.algorithms}</td>
                  <td data-label="First job">{job.firstJob}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Is it a good time?</h2>
        <div className="two">
          <div>
            <h3>Long term, yes</h3>
            <p>
              The US government expects security analyst jobs to grow 21% from 2025 to 2035. All jobs
              together grow 3%. The middle salary is $129,180.
            </p>
          </div>
          <div>
            <h3>Right now, it is slow</h3>
            <p>
              US security job posts fell 26% in 2026. First jobs are hard to get. You will not be
              applying for years, so use the time to build things other beginners do not have.
            </p>
          </div>
        </div>
      </section>

      <nav className="next" aria-label="Keep going">
        <a href="#/start">
          <strong>Start now</strong>
          <span>What to do this year, with real deadlines</span>
          <Arrow />
        </a>
        <a href="#/colleges">
          <strong>NYC colleges</strong>
          <span>Twelve programs, from $4,800 a year</span>
          <Arrow />
        </a>
      </nav>
    </>
  )
}
