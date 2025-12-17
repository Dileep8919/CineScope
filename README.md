# CineScope - Multilingual Movie News Platform

![CineScope](https://img.shields.io/badge/CineScope-Movie%20News-gold?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.2-purple?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan?style=for-the-badge&logo=tailwindcss)

## 🎬 About

**CineScope** is India's first multilingual movie news platform, delivering the latest updates, exclusive gossip, and breaking news from **Telugu, Hindi, Tamil, Kannada, and Malayalam** film industries—all in one place!

### ✨ Key Features

- 🌍 **Multilingual Support**: Seamlessly switch between 5 major Indian film industries
- 🔥 **Trending News**: Real-time trending stories across all industries
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- 🎨 **Cinematic Design**: Modern, engaging UI with golden-dark theme
- ⚡ **Fast & Smooth**: Built with Vite for lightning-fast performance
- 🎯 **Category Filters**: Filter news by releases, gossip, announcements, and more
- 💾 **Persistent Selection**: Your industry preference is saved across sessions
- ♿ **Accessible**: Screen reader friendly with keyboard navigation support

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Movienews
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 🎯 Project Structure

```
Movienews/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Navigation & industry selector
│   │   ├── Hero.jsx             # Hero section with stats
│   │   ├── TrendingSection.jsx  # Trending news showcase
│   │   ├── CategoryFilter.jsx   # Category filter buttons
│   │   ├── NewsGrid.jsx         # Main news grid
│   │   ├── NewsCard.jsx         # Individual news card
│   │   └── Footer.jsx           # Footer with links
│   ├── context/
│   │   └── LanguageContext.jsx  # State management
│   ├── data/
│   │   └── newsData.js          # Mock news data
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
└── README.md                    # This file
```

## 🎨 Tech Stack

- **Frontend Framework**: React 18.3
- **Build Tool**: Vite 5.2
- **Styling**: Tailwind CSS 3.4
- **Icons**: Lucide React
- **State Management**: React Context API
- **Storage**: localStorage for persistence

## 🌟 Features Breakdown

### 1. Industry Selector
- Dropdown in header for selecting film industry
- Persists selection using localStorage
- Dynamically filters all content based on selection

### 2. Trending Section
- Showcases top 6 trending stories
- Ranked display with eye-catching badges
- Filters based on selected industry

### 3. Category Filters
- 6 categories: All News, Releases, Gossip, Announcements, Behind the Scenes, Trending
- Sticky navigation for easy access
- Responsive grid layout on mobile

### 4. News Cards
- Beautiful card design with hover effects
- Industry and category badges
- Author information and relative timestamps
- Trending indicators

### 5. Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interactions
- Smooth animations and transitions

## 🎭 Supported Industries

| Industry | Content Focus |
|----------|--------------|
| 🎭 Telugu | Tollywood cinema news |
| 🎪 Hindi | Bollywood updates |
| 🎨 Tamil | Kollywood stories |
| 🎯 Kannada | Sandalwood news |
| 🎸 Malayalam | Mollywood updates |

## 📝 Customization

### Adding New News Articles

Edit `src/data/newsData.js` and add new articles to the `newsArticles` array:

```javascript
{
  id: 21,
  industry: 'telugu', // or 'hindi', 'tamil', 'kannada', 'malayalam'
  category: 'releases', // or 'gossip', 'announcements', etc.
  title: 'Your News Title',
  excerpt: 'Brief description',
  image: 'https://your-image-url.com/image.jpg',
  date: '2024-12-17',
  trending: true, // or false
  author: 'Author Name'
}
```

### Changing Colors

Update `tailwind.config.js` to customize the theme:

```javascript
colors: {
  cinema: {
    dark: '#0a0e27',    // Main background
    darker: '#050814',   // Darker sections
    gold: '#d4af37',     // Primary accent
    red: '#e50914',      // Trending badges
    purple: '#8b5cf6',   // Category badges
  }
}
```

## 🔮 Future Enhancements

- [ ] Backend API integration
- [ ] Real-time news updates
- [ ] User authentication
- [ ] Bookmark favorite articles
- [ ] Push notifications
- [ ] Search functionality
- [ ] Share to social media
- [ ] Dark/Light theme toggle
- [ ] Regional language content (not just English)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ for movie lovers across India

---

**CineScope** - *Your Ultimate Movie News Destination* 🎬

