# YouTube Music API Integration Guide

## Current Implementation
The music player currently uses a curated list of calm music with static data. The player includes:
- 8 calm music tracks with emoji covers
- Play/pause and skip controls
- Visual equalizer animation
- Track information display

## Future YouTube Music API Integration

To integrate real YouTube Music functionality, you'll need to set up a backend service since ytmusicapi is a Python library.

### Option 1: Python Backend with ytmusicapi

1. **Install ytmusicapi**
   ```bash
   pip install ytmusicapi
   ```

2. **Create a simple Flask/FastAPI backend**
   ```python
   from ytmusicapi import YTMusic
   from flask import Flask, jsonify
   from flask_cors import CORS

   app = Flask(__name__)
   CORS(app)
   ytmusic = YTMusic()

   @app.route('/api/search/<query>')
   def search_music(query):
       results = ytmusic.search(query, filter='songs', limit=10)
       return jsonify(results)

   @app.route('/api/playlist/calm')
   def get_calm_playlist():
       # Search for calm/lofi playlists
       results = ytmusic.search('lofi calm study', filter='playlists', limit=5)
       return jsonify(results)

   if __name__ == '__main__':
       app.run(port=5000)
   ```

3. **Update React frontend to call backend**
   ```javascript
   const fetchMusic = async () => {
     const response = await fetch('http://localhost:5000/api/playlist/calm')
     const data = await response.json()
     setCalmMusic(data)
   }
   ```

### Option 2: YouTube IFrame Player API (Frontend Only)

Use YouTube's official IFrame Player API directly in React:

1. **Install react-youtube**
   ```bash
   npm install react-youtube
   ```

2. **Update MusicPlayer component**
   ```javascript
   import YouTube from 'react-youtube';

   const videoIds = [
     '5qap5aO4i9A',  // lofi hip hop radio
     'jfKfPfyJRdk',  // lofi sleep radio
     // Add more YouTube video IDs
   ];

   function MusicPlayer() {
     const [player, setPlayer] = useState(null);

     const opts = {
       height: '0',
       width: '0',
       playerVars: {
         autoplay: 0,
       },
     };

     const onReady = (event) => {
       setPlayer(event.target);
     };

     return (
       <YouTube
         videoId={videoIds[currentTrack]}
         opts={opts}
         onReady={onReady}
       />
     );
   }
   ```

### Recommended Approach

For a production app, I recommend:
1. Use YouTube IFrame API for actual playback (Option 2)
2. Use ytmusicapi backend (Option 1) for discovering and searching music
3. Store user preferences and playlists in localStorage or a database

### API Keys & Authentication

- YouTube IFrame API doesn't require authentication for embedded players
- For ytmusicapi with personal playlists, you'll need to authenticate:
  ```python
  ytmusic.setup(filepath='headers_auth.json')
  ```

### Current Static Data Location

The current music data is in: `/src/components/MusicPlayer.jsx`
Line: `const calmMusic = [...]`

Replace this array with data from your chosen API integration.

## Security Notes

- Never expose API keys in frontend code
- Use environment variables for sensitive data
- Implement rate limiting on backend endpoints
- Consider caching API responses to reduce API calls

## Additional Features to Add

- Volume control
- Progress bar with seek functionality
- Queue/playlist management
- Shuffle and repeat modes
- Lyrics display
- Last.fm or Spotify integration
