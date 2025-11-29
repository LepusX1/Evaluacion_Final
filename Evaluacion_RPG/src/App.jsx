import { useState } from 'react'
import './App.css'

function App() {
  const [morality, setMorality] = useState(0)
  const maxLimit = 25
  const minLimit = -25

  const handleIncrease = () => {
    if (morality < maxLimit) {
      setMorality(morality + 1)
    }
  }

  const handleDecrease = () => {
    if (morality > minLimit) {
      setMorality(morality - 1)
    }
  }

  const getAlignment = () => {
    if (morality > 12) return 'Lawful Good'
    if (morality > 0) return 'Neutral Good'
    if (morality > -12) return 'Chaotic Neutral'
    return 'Chaotic Evil'
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Moral Compass</h1>
        <div className="player-info">
          <span className="name">Demian Montalvo</span>
          <span className="id">ID: 000164818</span>
        </div>
      </div>

      <div className="counter-section">
        <div className={`morality-counter ${morality > 0 ? 'good' : morality < 0 ? 'evil' : 'neutral'}`}>
          {morality}
        </div>
        <p className="alignment">{getAlignment()}</p>
      </div>

      <div className="button-group">
        <button 
          className="btn btn-evil" 
          onClick={handleDecrease}
          disabled={morality <= minLimit}
        >
          ◄ Evil
        </button>
        <button 
          className="btn btn-good" 
          onClick={handleIncrease}
          disabled={morality >= maxLimit}
        >
          Good ►
        </button>
      </div>

      <div className="limits">
        <p>Range: {minLimit} to {maxLimit}</p>
      </div>
    </div>
  )
}

export default App
