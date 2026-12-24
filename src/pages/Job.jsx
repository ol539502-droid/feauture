import { jobs } from '../data/jobs.js'
import { Arrow, Bullet, Section, Sources } from '../ui.jsx'

export default function Job({ id }) {
  const index = jobs.findIndex((job) => job.id === id)
  const job = jobs[index]
  const next = jobs[(index + 1) % jobs.length]

  return (
    <article style={{ '--line': job.color }}>
      <title>{`${job.title} | Way In`}</title>

      <div className="hero job-hero">
        <div className="job-line">
          <Bullet job={job} style={{ '--line': job.color, viewTransitionName: `bullet-${job.id}` }} />
        </div>
        <h1 tabIndex={-1}>{job.title}</h1>
        <p className="lead">{job.short}</p>
        <dl className="facts">
          <div><dt>Pay</dt><dd>{job.pay}</dd></div>
          <div><dt>Coding</dt><dd>{job.coding}</dd></div>
          <div><dt>Algorithms</dt><dd>{job.algorithms}</dd></div>
          <div><dt>Getting the first job</dt><dd>{job.firstJob}</dd></div>
        </dl>
      </div>

      <Section title="What they do">
        {job.what.map((text) => <p key={text}>{text}</p>)}
      </Section>

      <Section title="How they do it">
        <ol className="steps">
          {job.how.map(([name, text]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="tools"><strong>Tools:</strong> {job.tools.join(', ')}</p>
      </Section>

      <Section title="What they prevent">
        <ul className="attacks">
          {job.prevents.map(([name, attack, defense]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p><strong>The attack</strong>{attack}</p>
              <p><strong>How they stop it</strong>{defense}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="panel">
        <h2>Why it matters: <br />{job.story.title}</h2>
        <div>
          <p>{job.story.text}</p>
          <Sources list={job.story.sources} />
        </div>
      </section>

      <Section title="How to get in">
        <ol className="route">
          {job.route.map(([stop, todos]) => (
            <li key={stop}>
              <h3>{stop}</h3>
              <ul>{todos.map((todo) => <li key={todo}>{todo}</li>)}</ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Is it for you?">
        <h3>What you already have</h3>
        <p>{job.have}</p>
        <h3>What to learn next</h3>
        <p>{job.need}</p>
        <h3>The hard part</h3>
        <p>{job.hard}</p>
      </Section>

      <Section title="Try it this weekend">
        <p className="big">{job.weekend}</p>
      </Section>

      <Section title="Pay">
        <dl className="pay">
          {job.payDetail.rows.map(([label, amount]) => (
            <div key={label}><dt>{label}</dt><dd>{amount}</dd></div>
          ))}
        </dl>
        <p>{job.payDetail.note}</p>
        <Sources list={job.payDetail.sources} />
      </Section>

      <Section title="Certificates">
        <p>{job.certs}</p>
      </Section>

      <nav className="next" aria-label="Next job">
        <a href={`#/jobs/${next.id}`}>
          <strong><Bullet job={next} /> {next.title}</strong>
          <span>Next line: {next.short}</span>
          <Arrow />
        </a>
      </nav>
    </article>
  )
}
