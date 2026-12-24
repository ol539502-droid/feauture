import { algorithms, calendar, practice } from '../data/start.js'
import { Out, Section } from '../ui.jsx'

const code = `from collections import Counter

log = [
    ("10.0.0.5", "fail"), ("10.0.0.9", "ok"),
    ("10.0.0.5", "fail"), ("10.0.0.5", "fail"),
]

fails = Counter(ip for ip, result in log if result == "fail")

for ip, count in fails.items():
    if count >= 3:
        print(f"Check {ip}: {count} failed logins")`

export default function Start() {
  return (
    <>
      <title>Start now | Way In</title>

      <div className="hero">
        <h1 tabIndex={-1}>What to do in junior year</h1>
        <p className="lead">
          You do not have to pick a job yet. These steps help with all five, and almost everything here
          is free.
        </p>
      </div>

      <Section title="Dates to know">
        <ol className="route route-ink">
          {calendar.map(([when, what, why, url]) => (
            <li key={what}>
              <p className="when">{when}</p>
              <h3><Out href={url}>{what}</Out></h3>
              <p>{why}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Finish algorithms">
        <p>
          It is the hardest part of Python for almost everyone. Security uses a small set of them again
          and again, so learn these five first, in this order.
        </p>
        <ol className="algorithms">
          {algorithms.map(([name, what, use]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{what}</p>
              <p><strong>In security:</strong> {use}</p>
            </li>
          ))}
        </ol>
        <p>Here is the first one doing a real security job. It finds someone guessing passwords.</p>
        <pre tabIndex={0}><code>{code}</code></pre>
      </Section>

      <Section title="Practice for free">
        {practice.map(([name, text, url]) => (
          <div key={name}>
            <h3><Out href={url}>{name}</Out></h3>
            <p>{text}</p>
          </div>
        ))}
      </Section>

      <section className="panel">
        <h2>The one rule</h2>
        <p>
          Only attack things you own, or things that clearly invite you to, like the sites above. Trying
          it on your school, a friend’s account or a random website is a crime, even if you break nothing
          and even if you meant to help.
        </p>
      </section>
    </>
  )
}
