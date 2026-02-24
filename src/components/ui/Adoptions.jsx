import { useEffect, useState } from "react"
import AnimalCard from "./AnimalCard"
import { getAnimals } from "../../services/animalsService"
import AnimalSkeleton from "../layouts/AnimalSkeleton"
import "./Adoptions.css"


const Adoptions = ({ species }) => {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [sexFilter, setSexFilter] = useState("all")
  const [onlyNeutered, setOnlyNeutered] = useState(false)

  useEffect(() => {
    const fetchAnimals = async () => {
      setLoading(true);
      try {
        const data = await getAnimals();
        const filteredBySpecies = data.filter(animal => animal.species === species);
        setAnimals(filteredBySpecies);
      } finally {
        setLoading(false);
      }
    };
    fetchAnimals();
  }, [species]);

  const filteredAnimals = animals.filter(animal => {
    const matchSex =
      sexFilter === "all" || animal.sex === sexFilter

    const matchNeutered =
      !onlyNeutered || animal.neutered === true

    return matchSex && matchNeutered
  })

  return (
    <section className="adoptions">

      <div className="adoptions-header">
    <h1>
      {species === "dog" ? "Dogs for Adoption" : 
       species === "cat" ? "Cats for Adoption" : 
       "Other Animals for Adoption"}
    </h1>
    
    <div className="filters-container">
      {/* Selector de sexo con un label elegante */}
      <div className="filter-group">
  <label htmlFor="sex-filter">Gender</label>
  <div className="select-wrapper"> {/* Nuevo contenedor */}
    <select
      id="sex-filter"
      className="custom-select"
      value={sexFilter}
      onChange={(e) => setSexFilter(e.target.value)}
    >
      <option value="all">All Genders</option>
      <option value="macho">Male</option>
      <option value="hembra">Female</option>
    </select>
  </div>
</div>

      {/* Checkbox estilizado */}
      <label className="custom-checkbox-container">
        <input
          type="checkbox"
          checked={onlyNeutered}
          onChange={(e) => setOnlyNeutered(e.target.checked)}
        />
        <span className="checkmark"></span>
        Neutered only
      </label>
    </div>
  </div>

      {/* <h1>{species === "dog" ? "Dogs for Adoption" : species === "cat" ? "Cats for Adoption" : "Other Animals for Adoption"}</h1>
      <div className="filters">
        <select
          value={sexFilter}
          onChange={(e) => setSexFilter(e.target.value)}
        >
          <option value="all">all</option>
          <option value="macho">male</option>
          <option value="hembra">female</option>
        </select>
        <label className="checkbox-filter">
          <input
            type="checkbox"
            checked={onlyNeutered}
            onChange={(e) => setOnlyNeutered(e.target.checked)}
          />
          Neutered
        </label>

      </div>*/}

      <div className="adoptions-grid">
        {loading ? (
          Array(6).fill(0).map((_, i) => <AnimalSkeleton key={i} />)
        ) : filteredAnimals.length > 0 ? (
          filteredAnimals.map(animal => (
            <AnimalCard key={animal.id} animal={animal} />
          ))
        ) : (
          <p>There are no matches, please try again.</p>
        )}
      </div>
    </section>
  );
}

export default Adoptions
