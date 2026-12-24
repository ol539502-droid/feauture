// Small pieces shared by more than one page.

export function Bullet({ job, ...rest }) {
  return (
    <span className="bullet" style={{ '--line': job.color }} aria-hidden="true" {...rest}>
      {job.line}
    </span>
  )
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12h17M13 5l7 7-7 7" />
    </svg>
  )
}

export function Section({ title, children }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  )
}

export function Out({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export function Sources({ list }) {
  return (
    <p className="sources">
      Source:{' '}
      {list.map(([name, url], i) => (
        <span key={url}>
          {i > 0 && ', '}
          <Out href={url}>{name}</Out>
        </span>
      ))}
    </p>
  )
}
