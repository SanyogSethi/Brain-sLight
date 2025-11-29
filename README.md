# Brain's Light - Mental Health & Wellness Web Application

## Project Overview

**Brain's Light** is a comprehensive mental health and wellness web application designed to help users track their emotional well-being, access resources, and connect with a supportive community. The application focuses on providing a safe, user-friendly interface for mood tracking, journaling, and accessing mental health resources.

## Technologies Used

### Frontend Technologies

1. **HTML5**
   - Semantic markup for accessibility
   - Modern HTML5 features for structure

2. **CSS3**
   - Custom CSS with CSS Variables for theming
   - Advanced animations and transitions
   - Responsive design with media queries
   - Custom scrollbar styling
   - Keyframe animations for smooth UI effects

3. **JavaScript (Vanilla ES6+)**
   - No build tools or frameworks
   - Modern JavaScript features (arrow functions, template literals, destructuring)
   - Local Storage API for data persistence
   - Canvas API for mood chart visualization
   - Geolocation API for emergency features

4. **Bootstrap 5.3.3**
   - Responsive grid system
   - Pre-built components (navbar, cards, buttons, forms)
   - Utility classes for rapid development
   - Bootstrap Icons for consistent iconography

### APIs & Browser Features

- **Local Storage API**: Stores user data locally (mood check-ins, stories, chat messages, journal entries)
- **Canvas API**: Renders mood tracking charts
- **Geolocation API**: Enables location sharing for emergency situations
- **Clipboard API**: Copies location links to clipboard

## Website Functionalities

### 1. Welcome Page (index.html)
- **Mood Check-in System**
  - Interactive slider (1-5 scale) for mood rating
  - Optional note-taking for context
  - Saves check-ins to local storage
  - Visual feedback on submission
  
- **Quick Navigation**
  - Direct links to emergency contacts
  - Access to progress tracking
  - Mood-based resource suggestions

- **Daily Reminders**
  - Motivational messages
  - Wellness tips

### 2. Resources Page (resources.html)
- **Mood-Based Suggestions**
  - Dynamic resource recommendations based on mood (1-5 scale)
  - Low mood: Calming resources (breathing exercises, grounding techniques)
  - Neutral mood: Focus and concentration resources
  - High mood: Upbeat and energizing content

- **Mindful Exercises**
  - Box breathing (4-4-4-4 rhythm) with interactive timer
  - 5-4-3-2-1 Grounding technique guide
  - Journaling prompts

- **Playlists & Media**
  - Spotify playlists for calm focus
  - YouTube videos for guided breathing
  - External links to mental health resources

### 3. Stories Page (stories.html)
- **Community Story Sharing**
  - Anonymous or named story submissions
  - Local storage for community stories
  - Chronological display of shared experiences
  - Encourages peer support and connection

### 4. Chats Page (chats.html)
- **Local Chat System**
  - Real-time message display
  - Optional name/alias for messages
  - Message history stored locally
  - Auto-scroll to latest messages
  - Clear chat functionality
  - Message timestamps

### 5. Emergency Page (emergency.html)
- **Crisis Support**
  - Quick access to emergency numbers (112, 988)
  - International crisis hotlines
  - Location sharing via geolocation
  - Safety plan guidelines
  - Grounding techniques for immediate relief

### 6. Progress Page (progress.html)
- **Mood Tracking Visualization**
  - Interactive canvas-based mood chart
  - Displays last 30 check-ins
  - Visual trend analysis
  - Statistics (total entries, average mood)

- **Check-in History**
  - Chronological list of all mood check-ins
  - Displays mood rating, date, and notes
  - Limited to most recent 20 entries

- **Journaling System**
  - Personal journal entries
  - Timestamp for each entry
  - Chronological display
  - Unlimited entries (stored locally)

## Key Features

### User Experience Enhancements
- **Smooth Animations**: Page transitions, hover effects, and loading states
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Accessibility**: Focus states, keyboard navigation, reduced motion support
- **Visual Feedback**: Button ripples, hover effects, loading indicators

### Data Management
- **Local Storage**: All data stored in browser's local storage
- **No Backend Required**: Fully client-side application
- **Privacy-Focused**: Data never leaves the user's device
- **Persistent Data**: Check-ins, stories, chats, and journals persist across sessions

### UI/UX Features
- **Smooth Scrolling**: Enhanced scroll behavior throughout the site
- **Interactive Elements**: Hover effects, transitions, and animations
- **Custom Styling**: Branded color scheme with gradient effects
- **Modern Design**: Clean, minimalist interface with thoughtful spacing

## File Structure

```
Proj/
├── index.html          # Welcome/Mood check-in page
├── resources.html      # Mental health resources
├── stories.html        # Community stories
├── chats.html          # Local chat system
├── emergency.html      # Crisis support
├── progress.html       # Mood tracking & journaling
├── assets/
│   ├── css/
│   │   └── styles.css  # All custom styling
│   └── js/
│       └── app.js      # All JavaScript functionality
└── README.md           # This file
```

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Local Storage support required
- Canvas API support for mood charts
- Geolocation API (optional, for emergency features)

## Privacy & Security

- **100% Client-Side**: No data sent to external servers
- **Local Storage Only**: All data stored in browser
- **No Cookies**: No tracking or analytics
- **No External Dependencies**: Only Bootstrap CDN for UI framework

## Usage Instructions

1. Open `index.html` in a web browser
2. Navigate through pages using the navbar
3. Complete mood check-ins on the welcome page
4. Access resources based on your mood
5. Share stories or read community stories
6. Use the chat feature for local messaging
7. Track your progress and maintain a journal
8. Access emergency resources when needed

## Future Enhancements

Potential improvements for future versions:
- Export data functionality
- Data visualization improvements
- Additional mental health resources
- Community features
- Reminder notifications
- Data backup/restore

## Development Notes

- No build process required
- Pure vanilla JavaScript
- CSS with modern features
- Bootstrap for rapid UI development
- Fully responsive design
- Accessibility considerations included




