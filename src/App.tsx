import { About } from './components/About'
import { CaseStudy } from './components/CaseStudy'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Skills } from './components/Skills'
import { WebConcepts } from './components/WebConcepts'
import { WorkGallery } from './components/WorkGallery'

export default function App() {
  return (
    <div className="min-h-screen bg-canvas font-sans text-body">
      <Header />
      <main>
        <Hero />
        <WorkGallery />
        <CaseStudy />
        <WebConcepts />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
