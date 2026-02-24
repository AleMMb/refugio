import { useNavigate } from "react-router-dom"
import "./AnimalCard.css"

const AnimalCard = ({ animal }) => {
  const navigate = useNavigate()
  const handleAdopt = () => {
    navigate(`/adopt/${animal.id}`)
  }

  return (
    <div className="animal-card">

      <img
        src={animal.image}
        alt={animal.name}
        className="animal-card-image"
      />

      <div className="animal-card-content">
        <h3 className="animal-card-name">{animal.name}</h3>

        <div className="animal-badges">
          <span className="badge">{animal.sex}</span>
          {animal.neutered && (
            <span className="badge">Neutered</span>
          )}
        </div>

        <p className="animal-card-info">
          {animal.age} 
        </p>

        <p className="animal-card-description">
          {animal.description}
        </p>

        <button className="animal-card-button" onClick={handleAdopt}>
          Apply for Adoption
        </button>
      </div>

    </div>
  )
}

export default AnimalCard

