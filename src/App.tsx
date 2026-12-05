import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About, AiSkills, Education, Experience, Projects, Skills } from './components/Sections'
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
      <AiSkills />
      <Experience />
      <Education />
      <Cv />
      <Contact />
    </main>
    <Footer />
  </>
)

export default App
