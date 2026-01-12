import { useState, useEffect, useRef } from 'react'
import './Notes.css'

function Notes() {
  const isInitialMount = useRef(true)
  const [notes, setNotes] = useState(() => {
    try {
      return localStorage.getItem('dailyNotes') || ''
    } catch (error) {
      console.error('Failed to load notes:', error)
      return ''
    }
  })

  useEffect(() => {
    if (!isInitialMount.current) {
      try {
        localStorage.setItem('dailyNotes', notes)
      } catch (error) {
        console.error('Failed to save notes:', error)
      }
    } else {
      isInitialMount.current = false
    }
  }, [notes])

  return (
    <div className="notes-container">
      <div className="notes-header">Notes for the Day</div>
      <textarea
        className="notes-textarea"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write your thoughts..."
      />
    </div>
  )
}

export default Notes
