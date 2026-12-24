import { useState } from 'react'
import { colleges, money } from '../data/colleges.js'
import { Out, Section } from '../ui.jsx'

const filters = [
  ['all', 'All'],
  ['cuny4', 'CUNY, four years'],
  ['cuny2', 'CUNY, two years'],
  ['private', 'Private'],
]

export default function Colleges() {
  const [type, setType] = useState('all')
  const shown = colleges.filter((college) => type === 'all' || college.type === type)

  return (
    <>
      <title>NYC colleges for cybersecurity | Way In</title>

      <div className="hero">
        <h1 tabIndex={-1}>NYC colleges for cybersecurity</h1>
        <p className="lead">
          Twelve programs in Brooklyn, Queens, Manhattan and the Bronx. Prices are full-time tuition
          before financial aid, so what you pay can be much lower.
        </p>
      </div>

      <div className="filters" role="group" aria-label="Filter colleges">
        {filters.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={type === value} onClick={() => setType(value)}>
            {label}
          </button>
        ))}
        <span role="status">{shown.length} programs</span>
      </div>

      <ul className="colleges">
        {shown.map((college) => (
          <li key={college.name}>
            <div>
              <h2>{college.name}</h2>
              <p>{college.place}</p>
              <p className="tuition">{college.tuition}</p>
            </div>
            <div>
              <h3>{college.degree}</h3>
              <p>{college.why}</p>
              <p><strong>Know first:</strong> {college.know}</p>
              <p><Out href={college.url}>Program page</Out></p>
            </div>
          </li>
        ))}
      </ul>

      <section className="panel">
        <h2>Three to look at first</h2>
        <p>
          City Tech for a real cybersecurity degree at the lowest four-year price. John Jay if you want
          more computer science and forensics. Pace if you would take a government job in return for full
          tuition. Visit all three before you decide.
        </p>
      </section>

      <Section title="Paying for it">
        {money.map(([name, text, url]) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{text} <Out href={url}>Details</Out></p>
          </div>
        ))}
      </Section>

      <Section title="Do you need a degree?">
        <p>
          Not always, but it helps a lot. The government lists a bachelor’s as the usual requirement for
          security analysts. It also says some people get in with a high school diploma plus training and
          certificates. College gives you internships, and those get you the first job.
        </p>
      </Section>
    </>
  )
}
