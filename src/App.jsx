import './App.css'
import Card from './Card.jsx'
import Blurb from './components/Blurb.jsx'
import Header from './components/Header'
import Home from './pages/Home'

function App() {
  return (
    <div>
      <Header />
      <Home />
      <main className="portfolio">
        <h1>My Portfolio</h1>
        <Blurb text="LeBron." />

        <section className="card-grid" aria-label="Featured cards">
          <Card
            eyebrow="About Me"
            title="Christian Castillo"
            description="I am a student learning React and web development."
          >
            <p>Fun fact: I enjoy watching and playing sports.</p>
          </Card>

          <Card
            eyebrow="Project"
            title="My React Project"
            description="This is a simple project I built while learning React."
            link="https://github.com/"
            linkText="View Project"
          />
        </section>
      </main>
    </div>
  )
}

export default App;
