import { useState } from 'react'
import './MoodTracker.css'

const moods = ['😊', '😌', '😐', '😔', '😴']

function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState(null)
  const today = new Date().getDate()

  return (
    <div className="mood-tracker">
      <div className="mood-header">Mood</div>
      <div className="mood-date">Day {today}</div>
      <div className="mood-selector">
        {moods.map((mood, index) => (
          <button
            key={index}
            className={`mood-btn ${selectedMood === index ? 'selected' : ''}`}
            onClick={() => setSelectedMood(index)}
          >
            {mood}
          </button>
        ))}
      </div>
    </div>
  )
}

export default MoodTracker
