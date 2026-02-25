import { useEffect } from "react";
import "./About.css";

const About = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.2 },
    );

    elements.forEach((el) => observer.observe(el));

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
            past does not define their future. We serve as a bridge between a
            difficult yesterday and a joyful tomorrow.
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
              Every life is treated with dignity, science-backed care, and
              unconditional compassion.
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
          <div className="story-header">
            <span className="story-label">Our Journey</span>
            <h2 className="story-title reveal-title">
              From One Forgotten Soul to a Movement
            </h2>
          </div>

          <div className="story-layout">
            <div className="story-image"></div>

            <div className="story-content">
              <h4>The Moment That Changed Everything</h4>
              <p>
                It didn’t begin with a grand vision. It began on a cold autumn
                morning, behind a veterinary clinic, where a trembling senior
                Golden Retriever waited quietly in a cage marked “unadoptable.”
              </p>
              <p>
                His name was <strong>Barnaby</strong>. Thirteen years old.
                Arthritic. Nearly blind in one eye. He had been surrendered
                because he was “too old” and “too expensive.” But when we knelt
                beside him, he gently rested his head on our hands — and in that
                silent moment, something changed forever.
              </p>

              <div className="story-highlight">
                <span className="story-year">2018</span>
                <p>
                  The year we made a promise: no animal would be defined by age,
                  trauma, or inconvenience.
                </p>
              </div>

              <p>
                Barnaby didn’t need perfection. He needed patience. Weeks of
                rehabilitation turned into months of recovery. His fur grew
                back. His tail began to wag again. And one afternoon, he found
                his forever home with a retired couple who said he brought
                “peace back into their house.”
              </p>

              <p>
                That single adoption ignited something much bigger than us. What
                started in a small rented garage with two volunteers slowly
                transformed into a structured rescue network supported by
                veterinarians, behavioral specialists, and compassionate
                adopters.
              </p>

              <div className="story-stats">
                <div>
                  <strong>1 Dog</strong>
                  <span>The beginning</span>
                </div>
                <div>
                  <strong>12 Volunteers</strong>
                  <span>The first year</span>
                </div>
                <div>
                  <strong>250+ Lives</strong>
                  <span>Changed forever</span>
                </div>
              </div>

              <p>
                Today, Second Chance stands as proof that dignity,
                science-backed care, and unconditional compassion can rewrite
                even the hardest stories. We don’t rescue animals to save them —
                we rescue them to remind the world they were never disposable.
              </p>

              <blockquote>
                “They didn’t need a miracle — they needed someone who refused to
                give up.”
                <span>— Sarah Miller, Founder</span>
              </blockquote>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="about-cta reveal">
          <h2>Be Part of the Story</h2>
          <p>
            Whether you adopt, volunteer, or donate — you help turn "lost and
            found" into "home at last."
          </p>
          <button>Join Our Mission</button>
        </div>
      </div>
    </section>
  );
};

export default About;
