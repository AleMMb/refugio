import { Link } from "react-router-dom"
import "./Footer.css"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h3>Second Chance</h3>
          <p>We rescue, care for, and find responsible homes for animals.</p>
        </div>

        <div className="footer-links">
          <h4>Adopt</h4>
          <Link to="/Dogs">Dogs</Link>
          <Link to="/Cats">Cats</Link>
          <Link to="/Others">Others</Link>
        </div>

        <div className="footer-links">
          <h4>Information</h4>
          <Link to="/About">Who we are?</Link>
          <Link to="/Donations">Colaboration</Link>
          <Link to="/Contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h4>Contacto</h4>
          <p>Email: contacto@SecondChance.cl</p>
          <p>Concepción, Chile</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Alejandra Mella B - All rights reserved</p>
      </div>
    </footer>
  )
}

export default Footer