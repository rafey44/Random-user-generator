import Navbar from './components/Navbar'
import Hero from './components/Hero'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="about" className="section"><h2>About</h2><p>[Placeholder: coming soon]</p></section>
        <section id="skills" className="section"><h2>Skills</h2><p>[Placeholder: coming soon]</p></section>
        <section id="projects" className="section"><h2>Projects</h2><p>[Placeholder: coming soon]</p></section>
        <section id="contact" className="section"><h2>Contact</h2><p>[Placeholder: coming soon]</p></section>
      </main>
    </>
  )
}