import { useCallback, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Contact from './components/Contact'
import ProjectModal from './components/ProjectModal'

export default function App() {
  const [active, setActive] = useState(null)
  const close = useCallback(() => setActive(null), [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work onOpen={setActive} />
        <About />
        <Contact />
      </main>
      <ProjectModal project={active} onClose={close} />
    </>
  )
}
