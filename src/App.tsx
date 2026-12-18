import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About, Education, Experience, Projects, Services, Skills } from './components/Sections'
import { AgentSkills } from './components/AgentSkills'
import { Cv } from './components/Cv'
import { Contact, Footer } from './components/Contact'

const App = () => (
  <>
    <Header />
    <main id="main">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <AgentSkills />
      <Experience />
      <Education />
      <Cv />
      <Contact />
    </main>
    <Footer />
  </>
)

export default App
