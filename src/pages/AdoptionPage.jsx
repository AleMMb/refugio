import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { getAnimals } from "../services/animalsService"
import "./AdoptionPage.css"

const AdoptionPage = () => {
  const { id } = useParams()
  const [animal, setAnimal] = useState(null)
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  const totalSteps = 3

  useEffect(() => {
    const fetchAnimal = async () => {
      const data = await getAnimals()
      const selected = data.find(a => a.id === parseInt(id))
      console.log("Selected animal:", selected)
      setAnimal(selected)
    }
    fetchAnimal()
  }, [id])

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (!animal) return <p>Loading...</p>

  const progressPercent = (step / totalSteps) * 100

  return (
    <div className="adoption-wrapper">

      {/* HEADER */}
      <div className="adoption-hero">
        <img src={animal.image} alt={animal.name} />
        <div>
          <h1>Apply to Adopt {animal.name}</h1>
          <p>Please complete the steps below to submit your application.</p>
        </div>
      </div>

      {!submitted ? (
        <div className="multi-step-form">

          {/* PROGRESS BAR */}
          <div className="progress-container">
            <div
              className="progress-bar"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>

          <div className="step-indicator">
            Step {step} of {totalSteps}
          </div>

          <form onSubmit={handleSubmit}>

            {/* STEP 1 */}
            {step === 1 && (
              <div className="form-step">
                <h3>Personal Information</h3>
                <input type="text" placeholder="Full Name" required />
                <input type="email" placeholder="Email" required />
                <input type="tel" placeholder="Phone Number" required />
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="form-step">
                <h3>Home Information</h3>
                <select required>
                  <option value="">Type of Housing</option>
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Farm</option>
                </select>

                <select required>
                  <option value="">Do you own or rent?</option>
                  <option>Own</option>
                  <option>Rent</option>
                </select>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="form-step">
                <h3>Experience & Motivation</h3>
                <textarea
                  placeholder="Describe your experience with pets..."
                  rows="3"
                  required
                />
                <textarea
                  placeholder="Why would you like to adopt?"
                  rows="4"
                  required
                />
              </div>
            )}

            {/* BUTTONS */}
            <div className="form-navigation">
              {step > 1 && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={prevStep}
                >
                  Back
                </button>
              )}

              {step < totalSteps && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={nextStep}
                >
                  Next
                </button>
              )}

              {step === totalSteps && (
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Submit Application
                </button>
              )}
            </div>

          </form>
        </div>
      ) : (
        <div className="adoption-success">
          <h2>Application Submitted Successfully</h2>
          <p>
            Thank you for applying to adopt {animal.name}.
            Our team will contact you soon.
          </p>
        </div>
      )}

    </div>
  )
}

export default AdoptionPage
