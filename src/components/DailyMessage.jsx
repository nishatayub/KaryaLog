import { useState } from 'react'
import './DailyMessage.css'

const messages = [
  {
    day: 0, // Sunday
    message: "🌸 Sweet soul, remember that rest is not a reward, it's a necessity. Today, let yourself bloom at your own pace. You're doing better than you think, and the world is lucky to have your gentle presence in it. Take a deep breath and trust the journey. 🌸"
  },
  {
    day: 1, // Monday
    message: "✨ Good morning, beautiful! Mondays are just fresh starts in disguise. You have 168 hours this week to create magic, but remember - you don't have to do it all at once. Your progress, no matter how small, is still progress. Be kind to yourself today. ✨"
  },
  {
    day: 2, // Tuesday
    message: "🌟 Hey there, wonderful human! You know what's amazing? You woke up today and chose to keep going. That takes courage. Your dreams are valid, your efforts matter, and your presence makes a difference. Keep shining, even when you feel like a flicker. 🌟"
  },
  {
    day: 3, // Wednesday
    message: "💖 Midweek reminder: You are not behind. You are not falling short. You are exactly where you need to be. The path you're walking is uniquely yours, and every step - even the stumbles - are teaching you something beautiful. You're doing wonderfully. 💖"
  },
  {
    day: 4, // Thursday
    message: "🌺 Dear heart, your worth isn't measured by your productivity. You are valuable simply because you exist. Today, be gentle with yourself. Celebrate the small wins, forgive the mistakes, and remember that growth happens in the quiet moments too. You're amazing! 🌺"
  },
  {
    day: 5, // Friday
    message: "🦋 You made it through another week, and that's something to celebrate! Remember, butterflies can't see their own wings, but everyone else can see how beautiful they are. You might not see your own magic, but trust me - it's there, and it's extraordinary. 🦋"
  },
  {
    day: 6, // Saturday
    message: "🌈 Weekend warrior! Today is yours to do with as you please. Whether you rest or conquer your to-do list, both are valid choices. You deserve joy, peace, and all the good things life has to offer. Don't forget to do something that makes your heart smile today! 🌈"
  }
]

function DailyMessage() {
  const [isOpen, setIsOpen] = useState(false)
  const today = new Date()
  const dayOfWeek = today.getDay()
  const dateString = today.toDateString()
  const lastOpened = localStorage.getItem('messageLastOpened')
  
  const [hasOpened] = useState(lastOpened === dateString)
  const [currentMessage] = useState(() => {
    const todaysMessage = messages.find(m => m.day === dayOfWeek)
    return todaysMessage.message
  })

  const handleEnvelopeClick = () => {
    if (!hasOpened) {
      setIsOpen(true)
    }
  }

  const handleClose = () => {
    setIsOpen(false)
    
    // Mark as opened today
    const today = new Date()
    localStorage.setItem('messageLastOpened', today.toDateString())
    // Force page reload to update hasOpened state
    window.location.reload()
  }

  return (
    <>
      <div className={`daily-message-container ${hasOpened ? 'opened' : ''}`} onClick={handleEnvelopeClick}>
        {!hasOpened ? (
          // Closed envelope
          <svg className="envelope" width="80" height="60" viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="12" width="72" height="44" fill="white" stroke="#DD7A83" strokeWidth="4"/>
            <path d="M4 12 L40 36 L76 12" fill="#E3BFC3" stroke="#DD7A83" strokeWidth="4"/>
            <path d="M4 12 L40 36 L76 12" stroke="#DD7A83" strokeWidth="4" fill="none"/>
            <rect x="34" y="26" width="12" height="8" fill="#DD7A83"/>
            <text x="40" y="48" fontSize="20" textAnchor="middle" fill="#DD7A83">💌</text>
          </svg>
        ) : (
          // Open envelope
          <svg className="envelope opened" width="80" height="60" viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="16" width="72" height="40" fill="white" stroke="#DD7A83" strokeWidth="4"/>
            <path d="M4 16 L40 4 L76 16" fill="#E3BFC3" stroke="#DD7A83" strokeWidth="4"/>
            <rect x="20" y="20" width="40" height="30" fill="#FFE4E1" stroke="#DD7A83" strokeWidth="2"/>
            <line x1="24" y1="28" x2="56" y2="28" stroke="#DD7A83" strokeWidth="2"/>
            <line x1="24" y1="34" x2="56" y2="34" stroke="#DD7A83" strokeWidth="2"/>
            <line x1="24" y1="40" x2="48" y2="40" stroke="#DD7A83" strokeWidth="2"/>
          </svg>
        )}
        <div className="message-label">
          {!hasOpened ? 'Daily Message ✨' : 'Opened ✓'}
        </div>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="message-modal-overlay" onClick={handleClose}>
          <div className="message-modal" onClick={(e) => e.stopPropagation()}>
            <div className="message-header">Today's Message 💝</div>
            <div className="message-content">
              <p>{currentMessage}</p>
            </div>
            <button className="message-close-btn" onClick={handleClose}>
              Close & Save ✨
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default DailyMessage
