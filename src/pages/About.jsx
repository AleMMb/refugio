import { useEffect } from "react";
import "./About.css";

const About = () => {

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about">

      {/* HERO */}
      <div className="about-hero">
        <div className="about-hero-overlay">
          <h1>About Second Chance</h1>
          <p>Every Life Deserves a New Chapter</p>
        </div>
      </div>

      <div className="about-container">

        {/* INTRO */}
        <div className="about-intro reveal">
          <p>
            At <strong>Second Chance</strong>, we believe that a rescue animal’s
            past does not define their future. We serve as a bridge between
            a difficult yesterday and a joyful tomorrow.
          </p>
        </div>

        {/* METRICS */}
        <div className="metrics reveal">
          <div>
            <h2>250+</h2>
            <p>Animals Rescued</p>
          </div>
          <div>
            <h2>98%</h2>
            <p>Successful Adoptions</p>
          </div>
          <div>
            <h2>15</h2>
            <p>Veterinary Partners</p>
          </div>
        </div>

        {/* MISSION */}
        <div className="mission-grid reveal">
          <div>
            <h2>Our Mission</h2>
            <p>
              To rescue, rehabilitate, and rehome abandoned and senior animals,
              providing medical excellence and emotional restoration.
            </p>
          </div>

          <div className="mission-highlight">
            <h3>Rescue • Rehabilitate • Rehome</h3>
            <p>
              Every life is treated with dignity, science-backed care,
              and unconditional compassion.
            </p>
          </div>
        </div>

        {/* WHY */}
        <div className="why-section reveal">
          <h2>Why We Are Different</h2>

          <div className="why-grid">
            <div className="why-card">
              <h3>Holistic Care</h3>
              <p>Advanced veterinary supervision and specialized treatments.</p>
            </div>

            <div className="why-card">
              <h3>Behavioral Rehabilitation</h3>
              <p>One-on-one confidence rebuilding for traumatized pets.</p>
            </div>

            <div className="why-card">
              <h3>The Perfect Match</h3>
              <p>Data-driven yet heart-centered adoption matching.</p>
            </div>
          </div>
        </div>

        {/* STORY */}
        <div className="story-section reveal">
          <div className="story-image"></div>

          <div className="story-content">
            <h2>Our Story</h2>
            <h4>From a Single Rescue to a Shared Vision</h4>

            <p>
              What began with Barnaby, an elderly Golden Retriever labeled
              “unadoptable,” became a mission to transform overlooked lives.
            </p>

            <blockquote>
              “They didn’t need a miracle — they needed a second chance.”
              <span>— Sarah Miller</span>
            </blockquote>
          </div>
        </div>

        {/* CTA */}
        <div className="about-cta reveal">
          <h2>Be Part of the Story</h2>
          <p>
            Whether you adopt, volunteer, or donate —
            you help turn "lost and found" into "home at last."
          </p>
          <button>Join Our Mission</button>
        </div>

      </div>
    </section>
  );
};

export default About