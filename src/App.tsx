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
import { asset } from './lib'

export default function App() {
  return (
    <div className="relative isolate min-h-screen font-sans text-body">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#ECEEF3]"
      >
        <img
          src={asset('images/pearl-platinum-bg.jpg')}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/15 to-[#ECEEF3]/30" />
      </div>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <CaseStudy />
        <WebConcepts />
        <Skills />
        <WorkGallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
