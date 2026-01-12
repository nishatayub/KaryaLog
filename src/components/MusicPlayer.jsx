import { useState, useEffect, useRef } from 'react'
import YouTube from 'react-youtube'
import './MusicPlayer.css'

// Real YouTube videos - Calm/Lofi music streams
const calmMusic = [
  {
    id: 1,
    title: "Lofi Hip Hop Study",
    artist: "ChilledCow",
    cover: "🎵",
    duration: "Live",
    videoId: "jfKfPfyJRdk"  // lofi hip hop radio - beats to relax/study to
  },
  {
    id: 2,
    title: "Peaceful Piano",
    artist: "Ludovico Einaudi",
    cover: "🎹",
    duration: "3:12",
    videoId: "2oEDie8k8fY"  // Peaceful Piano Music
  },
  {
    id: 3,
    title: "Rain Sounds",
    artist: "Nature Sounds",
    cover: "🌧️",
    duration: "4:30",
    videoId: "q76bMs-NwRk"  // Rain sounds for sleeping
  },
  {
    id: 4,
    title: "Ocean Waves",
    artist: "Ambient Relax",
    cover: "🌊",
    duration: "3:45",
    videoId: "V1Pl8CzNzCw"  // Ocean waves
  },
  {
    id: 5,
    title: "Cafe Jazz",
    artist: "Smooth Jazz Cafe",
    cover: "☕",
    duration: "2:58",
    videoId: "Dx5qFachd3A"  // Jazz cafe music
  },
  {
    id: 6,
    title: "Gentle Guitar",
    artist: "Acoustic Flow",
    cover: "🎸",
    duration: "2:50",
    videoId: "eKFTSSKCzWA"  // Acoustic guitar
  },
  {
    id: 7,
    title: "Meditation Music",
    artist: "Zen Sounds",
    cover: "🧘",
    duration: "3:20",
    videoId: "lFcSrYw-ARY"  // Meditation music
  },
  {
    id: 8,
    title: "Study Beats",
    artist: "Focus Flow",
    cover: "📚",
    duration: "Live",
    videoId: "5qap5aO4i9A"  // Lofi hip hop study beats
  }
]

// Generate bars outside component to avoid impure function during render
const generateBars = () => Array(12).fill(0).map(() => Math.random() * 100)

function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [bars] = useState(generateBars)
  const playerRef = useRef(null)

  const track = calmMusic[currentTrack]

  const opts = {
    height: '0',
    width: '0',
    playerVars: {
      autoplay: 0,
      controls: 0,
      modestbranding: 1,
      rel: 0,
    },
  }

  const onReady = (event) => {
    playerRef.current = event.target
  }

  const onError = (event) => {
    console.error('YouTube Player Error:', event.data)
    // Skip to next track on error
    handleNext()
  }

  const onStateChange = (event) => {
    // YouTube Player States: -1 (unstarted), 0 (ended), 1 (playing), 2 (paused), 3 (buffering), 5 (cued)
    if (event.data === 1) {
      setIsPlaying(true)
    } else if (event.data === 2 || event.data === 0) {
      setIsPlaying(false)
    }
    
    // Auto-play next track when current one ends
    if (event.data === 0) {
      handleNext()
    }
  }

  const handlePrevious = () => {
    setCurrentTrack((prev) => (prev - 1 + calmMusic.length) % calmMusic.length)
    setIsPlaying(false)
  }

  const handleNext = () => {
    setCurrentTrack((prev) => (prev + 1) % calmMusic.length)
    setIsPlaying(false)
  }

  const handlePlayPause = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pauseVideo()
      } else {
        playerRef.current.playVideo()
      }
    }
  }

  // Reset player when track changes
  useEffect(() => {
    if (playerRef.current && isPlaying) {
      setTimeout(() => {
        playerRef.current.playVideo()
      }, 500)
    }
  }, [currentTrack, isPlaying])

  return (
    <div className="music-player">
      <div className="music-header">Music</div>
      
      {/* Hidden YouTube player */}
      <div style={{ display: 'none' }}>
        <YouTube
          videoId={track.videoId}
          opts={opts}
          onReady={onReady}
          onStateChange={onStateChange}
          onError={onError}
        />
      </div>
      
      <div className="album-cover">
        <img 
          src={`https://img.youtube.com/vi/${track.videoId}/hqdefault.jpg`} 
          alt={track.title}
          className="cover-image"
        />
      </div>
      
      <div className="track-info">
        <div className="track-title">{track.title}</div>
        <div className="track-artist">{track.artist}</div>
        <div className="track-duration">{track.duration}</div>
      </div>
      
      <div className="equalizer">
        {bars.map((height, i) => (
          <div 
            key={i} 
            className={`bar ${isPlaying ? 'playing' : ''}`}
            style={{
              '--height': `${height}%`,
              '--delay': `${i * 0.1}s`
            }}
          />
        ))}
      </div>
      
      <div className="controls">
        <button className="control-btn" onClick={handlePrevious}>
          ◄
        </button>
        <button className="control-btn play-btn" onClick={handlePlayPause}>
          {isPlaying ? '❚❚' : '►'}
        </button>
        <button className="control-btn" onClick={handleNext}>
          ►
        </button>
      </div>
    </div>
  )
}

export default MusicPlayer
