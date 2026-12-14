import Card from '../Card.jsx'
import Blurb from '../components/Blurb.jsx'

function Home() {
  return (
    <main className="portfolio">
      <h1>My Portfolio</h1>
      <Blurb />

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
          link="https://github.com/Chrisc6000/my-portfolio"
          linkText="View Project"
        />
      </section>
    </main>
  )
}

export default Home
