import "./Hero.css"

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>
          Give Them a <span>Second Chance</span>
        </h1>

        <p>
          Every animal deserves love, safety, and a place to call home.
          Adopt today and change a life forever.
        </p>

        <div className="hero-buttons">
          <a href="/dogs" className="btn-primary">
            Adopt Now
          </a>

          <a href="/donations" className="btn-secondary">
            Donate
          </a>
        </div>

        {/* STATS */}
        <div className="hero-stats">
          <div>
            <h3>320+</h3>
            <p>Rescued</p>
          </div>
          <div>
            <h3>250+</h3>
            <p>Adopted</p>
          </div>
          <div>
            <h3>40</h3>
            <p>Waiting</p>
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="scroll-indicator">
        <span></span>
      </div>

    </section>
  )
}

export default Hero
