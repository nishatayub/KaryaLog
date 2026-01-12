<div align="center">

# 🌸 KaryaLog 🌸

### *Your Daily Companion for Tasks, Music & Mindfulness*

[![Made with Love](https://img.shields.io/badge/Made%20with-Love-E3BFC3?style=for-the-badge&logo=heart)](https://github.com)
[![React](https://img.shields.io/badge/React-19.2.0-DD7A83?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-E3BFC3?style=for-the-badge&logo=vite)](https://vitejs.dev/)

*A pixel-art themed productivity dashboard that combines task management, mood tracking, daily inspiration, and music—all in one beautiful interface.*

[✨ Live Demo](#) • [🚀 Quick Start](#-quick-start) • [📖 Features](#-features) • [🎨 Screenshots](#-screenshots)

---

</div>

## 🎯 What is KaryaLog?

KaryaLog is more than just a to-do app—it's your daily sanctuary for productivity and peace. Built with a dreamy pixel-art aesthetic in soft pink gradients, it helps you organize your day while taking care of your mental wellbeing.

**Karya** (कार्य) means "work" or "task" in Hindi/Sanskrit, reflecting the app's purpose as your personal work companion.

## ✨ Features

### 📝 **Task Management**
- ✅ Add, complete, and delete tasks with ease
- 💾 Persistent storage—your tasks stay even after refresh
- 🎯 Clean, distraction-free interface
- 📊 Real-time task completion tracking

### 🎵 **Music Player**
- 🎧 8 curated calm music tracks (Lofi, Piano, Jazz, Nature Sounds)
- ▶️ Real YouTube music integration
- 🎚️ Animated equalizer bars
- ⏯️ Play/Pause controls with auto-advance
- 🖼️ Dynamic album covers that change with songs

### 😊 **Mood Tracker**
- 😀 Track your daily mood with emoji selector
- 📅 Daily mood logging
- 🎨 Visual representation of how you're feeling

### 💌 **Daily Messages**
- 📬 One inspiring message per day
- ✨ Beautiful envelope animation
- 📆 7 unique messages (one for each day of the week)
- 💖 Motivational and uplifting content
- 🌟 Modal with blur effect

### 📓 **Notes for the Day**
- 📝 Quick note-taking area
- 💾 Auto-saves as you type
- 💭 Perfect for thoughts, reminders, or journaling

### 🎨 **Pixel-Art Design**
- 🕹️ Retro pixel font (Press Start 2P)
- 🌸 Soft pink gradient theme (#E3BFC3 & #DD7A83)
- ⭐ Floating pixel decorations (stars, hearts, clouds, diamonds)
- ✨ Smooth animations and transitions
- 📱 Fully responsive design

## 🖼️ Screenshots

> *Beautiful pixel-art interface with smooth pink gradients*

```
┌─────────────────────────────────────────────────────────┐
│  📝 Tasks          │  😊 Mood    │  🎵 Music           │
│  ┌──────────────┐  │  ┌────────┐ │  ┌───────────────┐ │
│  │              │  │  │ 😊😌😐 │ │  │   🎹          │ │
│  │  Your Tasks  │  │  │        │ │  │               │ │
│  │              │  │  │ 😔😴   │ │  │   ▶️ ⏸️       │ │
│  └──────────────┘  │  └────────┘ │  └───────────────┘ │
│                    │              │                     │
│                    │  💌 Daily Message                  │
│                    │  ┌──────────────────────────────┐ │
│                    │  │    Click for inspiration!    │ │
│                    │  └──────────────────────────────┘ │
│                    │                                    │
│                    │  📓 Notes for the Day              │
│                    │  ┌──────────────────────────────┐ │
│                    │  │  Write your thoughts...      │ │
│                    │  └──────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/karyalog.git

# Navigate to project directory
cd karyalog

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` in your browser 🎉

### Build for Production

```bash
npm run build
npm run preview
```

## 🛠️ Tech Stack

<table>
<tr>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React" />
<br>React 19
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=vite" width="48" height="48" alt="Vite" />
<br>Vite
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=js" width="48" height="48" alt="JavaScript" />
<br>JavaScript
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=css" width="48" height="48" alt="CSS" />
<br>CSS3
</td>
</tr>
</table>

**Key Libraries:**
- `react-youtube` - YouTube IFrame API integration
- `localStorage` - Client-side data persistence
- Google Fonts (Press Start 2P) - Pixel font

## 📦 Project Structure

```
karyalog/
├── 📁 public/
│   └── favicon.svg              # Custom pixel checkmark favicon
├── 📁 src/
│   ├── 📁 components/
│   │   ├── MusicPlayer.jsx      # 🎵 YouTube music integration
│   │   ├── MusicPlayer.css
│   │   ├── MoodTracker.jsx      # 😊 Daily mood selection
│   │   ├── MoodTracker.css
│   │   ├── DailyMessage.jsx     # 💌 Inspirational messages
│   │   ├── DailyMessage.css
│   │   ├── Notes.jsx            # 📓 Note-taking component
│   │   └── Notes.css
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # Global styles & layout
│   ├── index.css                # Base styles
│   └── main.jsx                 # Entry point
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── DEPLOYMENT.md               # Deployment guide
└── README.md                   # You are here!
```

## 🎨 Color Palette

```css
/* 🌸 Primary Pink Gradient */
Light Pink:  #E3BFC3  /* Background, soft accents */
Dark Pink:   #DD7A83  /* Borders, text, buttons */

/* 🎯 Accents */
White:       #FFFFFF  /* Cards, input fields */
Beige:       #F5F5DC  /* Alternative background */
```

## 🎵 Music Integration

KaryaLog features **real music playback** using the YouTube IFrame API:

| Track | Artist | Type |
|-------|--------|------|
| 🎵 Lofi Hip Hop Study | ChilledCow | Live Stream |
| 🎹 Peaceful Piano | Ludovico Einaudi | Ambient |
| 🌧️ Rain Sounds | Nature Sounds | Nature |
| 🌊 Ocean Waves | Ambient Relax | Nature |
| ☕ Cafe Jazz | Smooth Jazz Cafe | Jazz |
| 🎸 Gentle Guitar | Acoustic Flow | Acoustic |
| 🧘 Meditation Music | Zen Sounds | Meditation |
| 📚 Study Beats | Focus Flow | Lofi |

All music plays in the background with a **hidden player** for a seamless experience.

## 📱 Responsive Design

KaryaLog adapts beautifully to any screen size:

| Device | Layout |
|--------|--------|
| 💻 Desktop (1400px+) | Side-by-side grid layout |
| 📱 Tablet (768px - 1024px) | Stacked sections |
| 📲 Mobile (320px+) | Vertical stack, optimized spacing |

## 🔒 Data Persistence

All your data stays **private and local**:
- ✅ Tasks stored in browser localStorage
- 📝 Notes auto-saved locally
- 😊 Mood tracking per day
- 💌 Message open state tracked daily
- 🔐 No server, no tracking, no accounts needed

## 🚀 Deployment

### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Option 2: Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 3: GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/karyalog",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Then run: `npm run deploy`

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 💖 Acknowledgments

- 🎮 Pixel art inspiration from retro gaming aesthetics
- 🎵 Music provided via YouTube
- 🔤 Press Start 2P font by Google Fonts
- ⚛️ React community for amazing tools
- 🌸 All the productivity apps that inspired this project

## 🌟 Future Enhancements

- [ ] 🌙 Dark mode toggle
- [ ] 🏷️ Custom task categories with colors
- [ ] 📊 Weekly mood statistics & charts
- [ ] ⏱️ Pomodoro timer integration
- [ ] 🎯 Task priority levels (High/Med/Low)
- [ ] 📄 Export tasks as PDF/CSV
- [ ] 🎶 Custom music playlist support
- [ ] 🌍 Multi-language support (Hindi, Spanish, French)
- [ ] 📱 Progressive Web App (PWA)
- [ ] ☁️ Optional cloud sync
- [ ] 🎨 Theme customization
- [ ] 📅 Calendar view for tasks

## 🐛 Known Issues

- YouTube music may be blocked in some countries
- Ad blockers might interfere with music playback
- Requires internet connection for music

## 💬 Support

Having issues? Questions? 

- 📧 Email: your.email@example.com
- 🐛 [Report Bug](https://github.com/yourusername/karyalog/issues)
- 💡 [Request Feature](https://github.com/yourusername/karyalog/issues)

---

<div align="center">

**Made with 💖, ☕, and pixel-perfect code**

*If KaryaLog brightens your day, consider giving it a ⭐*

### [⬆ Back to Top](#-karyalog-)

</div>
