import Hero from "../components/layouts/Hero";

import "./Home.css";

export default function Us() {
  return (
    <main className="home-container">
      <Hero />
      <section className="impact-section">
        <div className="impact-container">
          <div className="impact-image"></div>

          <div className="impact-content">
            <h2>Adoption Changes Two Lives</h2>

            <p>
              When you adopt, you don’t just save one life — you create space to
              rescue another. Adoption is not a transaction. It is a commitment,
              a responsibility, and a powerful act of compassion.
            </p>

            <div className="impact-stats">
              <div>
                <h3>1</h3>
                <span>Life Saved</span>
              </div>

              <div>
                <h3>1</h3>
                <span>Space Opened</span>
              </div>

              <div>
                <h3>∞</h3>
                <span>Love Returned</span>
              </div>
            </div>

            <button className="impact-btn">Explore Available Pets</button>
          </div>
        </div>
      </section>
    </main>
  );
}
