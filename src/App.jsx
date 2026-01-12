import { useState, useEffect, useRef } from 'react'
import './App.css'
import MusicPlayer from './components/MusicPlayer'
import MoodTracker from './components/MoodTracker'
import Notes from './components/Notes'
import DailyMessage from './components/DailyMessage'

function App() {
  const isInitialMount = useRef(true)
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })
  const [inputValue, setInputValue] = useState('')

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
    } else {
      localStorage.setItem('todos', JSON.stringify(todos))
    }
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false,
        createdAt: new Date().toISOString()
      }
      setTodos([newTodo, ...todos])
      setInputValue('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const completedCount = todos.filter(todo => todo.completed).length

  return (
    <div className="app">
      {/* Pixelated background decorations */}
      <svg className="pixel-star pixel-1" width="32" height="32" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="0" width="2" height="2" fill="white" opacity="0.6"/>
        <rect x="2" y="2" width="4" height="4" fill="white" opacity="0.6"/>
        <rect x="0" y="3" width="2" height="2" fill="white" opacity="0.6"/>
        <rect x="6" y="3" width="2" height="2" fill="white" opacity="0.6"/>
        <rect x="3" y="6" width="2" height="2" fill="white" opacity="0.6"/>
      </svg>
      
      <svg className="pixel-star pixel-2" width="24" height="24" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="0" width="2" height="2" fill="#ffffff" opacity="0.4"/>
        <rect x="2" y="2" width="4" height="4" fill="#ffffff" opacity="0.4"/>
        <rect x="0" y="3" width="2" height="2" fill="#ffffff" opacity="0.4"/>
        <rect x="6" y="3" width="2" height="2" fill="#ffffff" opacity="0.4"/>
        <rect x="3" y="6" width="2" height="2" fill="#ffffff" opacity="0.4"/>
      </svg>

      <svg className="pixel-heart pixel-3" width="40" height="40" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="4" height="2" fill="#ffffff" opacity="0.5"/>
        <rect x="10" y="2" width="4" height="2" fill="#ffffff" opacity="0.5"/>
        <rect x="0" y="4" width="2" height="4" fill="#ffffff" opacity="0.5"/>
        <rect x="6" y="4" width="4" height="2" fill="#ffffff" opacity="0.5"/>
        <rect x="14" y="4" width="2" height="4" fill="#ffffff" opacity="0.5"/>
        <rect x="2" y="8" width="12" height="2" fill="#ffffff" opacity="0.5"/>
        <rect x="4" y="10" width="8" height="2" fill="#ffffff" opacity="0.5"/>
        <rect x="6" y="12" width="4" height="2" fill="#ffffff" opacity="0.5"/>
        <rect x="7" y="14" width="2" height="2" fill="#ffffff" opacity="0.5"/>
      </svg>

      <svg className="pixel-cloud pixel-4" width="48" height="32" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="4" width="12" height="2" fill="#ffffff" opacity="0.3"/>
        <rect x="4" y="6" width="16" height="6" fill="#ffffff" opacity="0.3"/>
        <rect x="6" y="12" width="12" height="2" fill="#ffffff" opacity="0.3"/>
      </svg>

      <svg className="pixel-diamond pixel-5" width="28" height="28" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="0" width="2" height="2" fill="#ffffff" opacity="0.5"/>
        <rect x="2" y="2" width="4" height="2" fill="#ffffff" opacity="0.5"/>
        <rect x="1" y="3" width="6" height="2" fill="#ffffff" opacity="0.5"/>
        <rect x="2" y="5" width="4" height="2" fill="#ffffff" opacity="0.5"/>
        <rect x="3" y="7" width="2" height="1" fill="#ffffff" opacity="0.5"/>
      </svg>

      <svg className="pixel-star pixel-6" width="20" height="20" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="0" width="2" height="2" fill="white" opacity="0.6"/>
        <rect x="2" y="2" width="4" height="4" fill="white" opacity="0.6"/>
        <rect x="0" y="3" width="2" height="2" fill="white" opacity="0.6"/>
        <rect x="6" y="3" width="2" height="2" fill="white" opacity="0.6"/>
        <rect x="3" y="6" width="2" height="2" fill="white" opacity="0.6"/>
      </svg>

      <svg className="pixel-cloud pixel-7" width="40" height="28" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="4" width="12" height="2" fill="#ffffff" opacity="0.35"/>
        <rect x="4" y="6" width="16" height="6" fill="#ffffff" opacity="0.35"/>
        <rect x="6" y="12" width="12" height="2" fill="#ffffff" opacity="0.35"/>
      </svg>

      <svg className="pixel-diamond pixel-8" width="24" height="24" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="0" width="2" height="2" fill="#ffffff" opacity="0.45"/>
        <rect x="2" y="2" width="4" height="2" fill="#ffffff" opacity="0.45"/>
        <rect x="1" y="3" width="6" height="2" fill="#ffffff" opacity="0.45"/>
        <rect x="2" y="5" width="4" height="2" fill="#ffffff" opacity="0.45"/>
        <rect x="3" y="7" width="2" height="1" fill="#ffffff" opacity="0.45"/>
      </svg>

      <div className="dashboard-grid">
        {/* TODO DIV - Large left section */}
        <div className="todo-section">
          <h1 className="title">Today's Tasks</h1>

          <form onSubmit={addTodo} className="input-section">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Add a new task..."
              className="todo-input"
            />
            <button type="submit" className="add-button">
              <span className="add-icon">+</span>
            </button>
          </form>

          <div className="todos-container">
            {todos.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <p className="empty-text">No tasks yet. Start by adding one!</p>
              </div>
            ) : (
              <ul className="todos-list">
                {todos.map((todo) => (
                  <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                    <div className="todo-content">
                      <button
                        className="checkbox"
                        onClick={() => toggleTodo(todo.id)}
                      >
                        {todo.completed && <span className="checkmark">✓</span>}
                      </button>
                      <span className="todo-text">{todo.text}</span>
                    </div>
                    <button
                      className="delete-button"
                      onClick={() => deleteTodo(todo.id)}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {completedCount > 0 && (
            <div className="footer">
              <button className="clear-button" onClick={clearCompleted}>
                Clear Completed ({completedCount})
              </button>
            </div>
          )}
        </div>

        {/* Right side grid */}
        <div className="right-grid">
          {/* Mood Tracker - Top left */}
          <div className="mood-section">
            <MoodTracker />
            <DailyMessage />
          </div>

          {/* Music Player - Top right */}
          <div className="music-section">
            <MusicPlayer />
          </div>
          {/* Notes - Bottom spanning both columns */}
          <div className="notes-section">
            <Notes />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
