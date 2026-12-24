import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { jobs } from './data/jobs.js'

// The page lives in the URL after the #, like #/jobs/appsec.
// It works on any free host without server setup.
export function parse(hash) {
  const [page, id] = hash.replace(/^#\/?/, '').split('/')
  if (page === 'jobs' && jobs.some((job) => job.id === id)) return { page: 'job', id }
  if (page === 'colleges' || page === 'start') return { page }
  return { page: 'home' }
}

export function useRoute() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onChange = () => {
      const update = () => {
        flushSync(() => setHash(window.location.hash))
        window.scrollTo(0, 0)
        document.querySelector('h1')?.focus({ preventScroll: true })
      }
      if (document.startViewTransition) document.startViewTransition(update)
      else update()
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return parse(hash)
}
