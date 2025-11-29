# JavaScript Documentation - Brain's Light

This document provides a detailed explanation of every function and code section in `assets/js/app.js`.

## Table of Contents
1. [Initialization Function](#initialization-function)
2. [Navigation Functions](#navigation-functions)
3. [Local Storage Helpers](#local-storage-helpers)
4. [Mood Check-in Functions](#mood-check-in-functions)
5. [Resources Page Functions](#resources-page-functions)
6. [Stories Functions](#stories-functions)
7. [Chat Functions](#chat-functions)
8. [Emergency Functions](#emergency-functions)
9. [Progress & Journal Functions](#progress--journal-functions)
10. [Utility Functions](#utility-functions)

---

## Initialization Function

**Lines 3-83: `initCommon()`**

This is an Immediately Invoked Function Expression (IIFE) that runs when the script loads.

### Console Logging (Line 4)
```javascript
console.log('Brain\'s Light - Enhanced UI/UX loaded!');
```
- Logs confirmation message to browser console
- Helps with debugging

### Year Display (Lines 6-7)
```javascript
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
```
- Finds element with id "year"
- Sets its text to current year (e.g., "2025")
- Used in footer copyright

### Page Transition (Lines 9-11)
```javascript
document.body.classList.add('page-load');
console.log('Page transition class added');
```
- Adds `page-load` class to body
- Triggers CSS page transition animation
- Logs confirmation

### Navbar Scroll Effect (Lines 13-26)
```javascript
const navbar = document.querySelector('.navbar');
if (navbar) {
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });
}
```
- **Purpose**: Changes navbar appearance when scrolling
- **Logic**:
  - Gets navbar element
  - Listens for scroll events
  - If scrolled more than 50px, adds `scrolled` class
  - Removes class when scrolled back to top
  - `lastScroll` variable tracks position (currently unused but available for future enhancements)

### Smooth Scroll for Anchors (Lines 31-46)
```javascript
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});
```
- **Purpose**: Smooth scrolling for anchor links
- **Logic**:
  - Finds all links starting with "#"
  - Prevents default jump behavior
  - Uses `scrollIntoView` with smooth behavior
  - Scrolls target to start of viewport

### Form Loading States (Lines 48-60)
```javascript
const forms = document.querySelectorAll('form');
forms.forEach(form => {
  form.addEventListener('submit', function() {
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn && !submitBtn.classList.contains('no-loading')) {
      submitBtn.classList.add('loading');
      setTimeout(() => {
        submitBtn.classList.remove('loading');
      }, 2000);
    }
  });
});
```
- **Purpose**: Shows loading state on form submission
- **Logic**:
  - Finds all forms
  - On submit, finds submit button
  - Adds `loading` class (shows spinner via CSS)
  - Removes after 2 seconds
  - Skips if button has `no-loading` class

### Ripple Effect (Lines 62-82)
```javascript
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});
```
- **Purpose**: Creates Material Design-style ripple effect on button clicks
- **Logic**:
  - Finds all buttons
  - On click, creates `<span>` element
  - Calculates button dimensions
  - Positions ripple at click coordinates (centered)
  - Size is max of width/height for circular effect
  - Adds `ripple` class for CSS animation
  - Removes element after 600ms (animation duration)

---

## Navigation Functions

**Lines 85-101: `setActiveNav(name)`**

```javascript
function setActiveNav(name) {
  const map = {
    'Welcome': './index.html',
    'Resources': './resources.html',
    'Stories': './stories.html',
    'Chats': './chats.html',
    'Emergency': './emergency.html',
    'Progress': './progress.html',
  };
  const links = document.querySelectorAll('.navbar .nav-link');
  links.forEach(link => {
    link.classList.remove('active');
    if (name && map[name] && link.getAttribute('href') === map[name]) {
      link.classList.add('active');
    }
  });
}
```

- **Purpose**: Highlights active navigation link
- **Parameters**: `name` - Page name string
- **Logic**:
  - Maps page names to file paths
  - Finds all nav links
  - Removes `active` class from all
  - Adds `active` to matching link
  - Called on each page load

---

## Local Storage Helpers

**Lines 103-116: `storage` Object**

```javascript
const storage = {
  read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  },
  write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
  }
};
```

- **Purpose**: Safe wrapper for localStorage operations
- **Methods**:
  - `read(key, fallback)`: Gets and parses JSON, returns fallback on error
  - `write(key, value)`: Stringifies and saves, silently fails on error
- **Error Handling**: Try-catch prevents crashes if storage is disabled

---

## Mood Check-in Functions

**Lines 118-134: `setupMoodForm()`**

```javascript
function setupMoodForm() {
  const form = document.getElementById('mood-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const mood = Number(document.getElementById('mood').value || 3);
    const note = (document.getElementById('note').value || '').trim();
    const entry = { id: Date.now(), date: new Date().toISOString(), mood, note };
    const all = storage.read('bl.checkins', []);
    all.unshift(entry);
    storage.write('bl.checkins', all);
    form.reset();
    alert('Check-in saved.');
  });
}
```

- **Purpose**: Handles mood check-in form submission
- **Logic**:
  - Prevents default form submission
  - Gets mood value (1-5, defaults to 3)
  - Gets optional note (trimmed)
  - Creates entry object with:
    - `id`: Timestamp (unique identifier)
    - `date`: ISO string (standardized format)
    - `mood`: Number (1-5)
    - `note`: String (optional)
  - Reads existing check-ins
  - Adds new entry to beginning (most recent first)
  - Saves to localStorage
  - Resets form
  - Shows confirmation alert

**Lines 136-142: `goToResourcesWithMood()`**

```javascript
function goToResourcesWithMood() {
  const slider = document.getElementById('mood');
  const mood = slider ? Number(slider.value || 3) : 3;
  const url = new URL('./resources.html', window.location.href);
  url.searchParams.set('mood', String(mood));
  window.location.href = url.toString();
}
```

- **Purpose**: Navigates to resources page with mood parameter
- **Logic**:
  - Gets current mood from slider
  - Creates URL object for resources page
  - Adds mood as query parameter (e.g., `?mood=3`)
  - Navigates to URL
  - Resources page reads this parameter for suggestions

---

## Resources Page Functions

**Lines 144-153: `startBreathing(seconds)`**

```javascript
function startBreathing(seconds = 4) {
  try {
    const el = document.getElementById('exerciseToast');
    if (el && window.bootstrap) {
      const toast = new window.bootstrap.Toast(el);
      toast.show();
    }
  } catch (_) {}
}
```

- **Purpose**: Shows breathing exercise toast notification
- **Parameters**: `seconds` - Breathing duration (default 4, currently unused)
- **Logic**:
  - Finds toast element
  - Checks if Bootstrap is loaded
  - Creates Bootstrap Toast instance
  - Shows toast
  - Silently fails if error

**Lines 155-157: `showGrounding()`**

```javascript
function showGrounding() {
  alert('5-4-3-2-1 Grounding\n\n5 things you can see\n4 things you can touch\n3 things you can hear\n2 things you can smell\n1 thing you can taste');
}
```

- **Purpose**: Displays grounding technique instructions
- **Logic**: Simple alert with technique steps

**Lines 159-222: `setupResourceSuggestions()`**

```javascript
function setupResourceSuggestions() {
  const params = new URLSearchParams(window.location.search);
  const moodParam = params.get('mood');
  const mood = moodParam ? Number(moodParam) : null;
  const slot = document.getElementById('suggested-slot');
  if (!slot || !mood) return;
```

- **Purpose**: Shows mood-based resource suggestions
- **Logic**:
  - Reads URL query parameters
  - Gets mood value
  - Finds container element
  - Exits if no mood or container

```javascript
  const suggestions = {
    low: {
      title: 'Gentle calm for a low mood',
      items: [
        { label: 'Deep breathing (YouTube)', url: 'https://www.youtube.com/watch?v=odADwWzHR24', variant: 'danger' },
        { label: '5-4-3-2-1 Grounding', url: '#', variant: 'outline-primary', onclick: 'showGrounding()' }
      ]
    },
    neutral: {
      title: 'Steady focus to keep you going',
      items: [
        { label: 'Calm focus (Spotify)', url: 'https://open.spotify.com/playlist/37i9dQZF1DX3PFzdbtx1Us', variant: 'success' }
      ]
    },
    high: {
      title: 'Upbeat energy to match your vibe',
      items: [
        { label: 'Feel-good beats (YouTube)', url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk', variant: 'primary' }
      ]
    }
  };
```

- **Purpose**: Defines suggestion sets for different moods
- **Structure**:
  - `low` (mood 1-2): Calming resources
  - `neutral` (mood 3): Focus resources
  - `high` (mood 4-5): Energizing resources
- **Item Properties**:
  - `label`: Button text
  - `url`: Link destination
  - `variant`: Bootstrap button style
  - `onclick`: Optional function call

```javascript
  let pick;
  if (mood <= 2) pick = suggestions.low; 
  else if (mood === 3) pick = suggestions.neutral; 
  else pick = suggestions.high;
```

- **Purpose**: Selects appropriate suggestion set
- **Logic**: Mood 1-2 → low, 3 → neutral, 4-5 → high

```javascript
  const card = document.createElement('div');
  card.className = 'alert alert-info';
  card.innerHTML = `<div class="d-flex align-items-start justify-content-between">
      <div>
        <div class="fw-semibold mb-1">Suggested for your mood (${mood}/5)</div>
        <div class="small">${pick.title}</div>
      </div>
    </div>`;
```

- **Purpose**: Creates suggestion card
- **Logic**: Bootstrap alert with mood display and title

```javascript
  const actions = document.createElement('div');
  actions.className = 'mt-2 d-flex flex-wrap gap-2';
  pick.items.forEach(it => {
    const a = document.createElement('a');
    a.className = `btn btn-${it.variant} btn-sm`;
    a.textContent = it.label;
    if (it.onclick) {
      a.href = '#';
      a.addEventListener('click', (e) => { 
        e.preventDefault(); 
        try { eval(it.onclick); } catch(_) {} 
      });
    } else {
      a.href = it.url;
      a.target = '_blank';
      a.rel = 'noopener';
    }
    actions.appendChild(a);
  });
  card.appendChild(actions);
  slot.appendChild(card);
```

- **Purpose**: Creates action buttons
- **Logic**:
  - Creates container div
  - For each item, creates link button
  - If `onclick` exists, prevents default and calls function
  - Otherwise, sets href and opens in new tab
  - Appends to card, then card to slot

```javascript
  slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
```

- **Purpose**: Smoothly scrolls to suggestions
- **Logic**: Scrolls container into view

---

## Stories Functions

**Lines 224-260: `setupStories()`**

```javascript
function setupStories() {
  const form = document.getElementById('story-form');
  const list = document.getElementById('stories-list');
  if (!form || !list) return;
```

- **Purpose**: Manages story submission and display
- **Initialization**: Gets form and list elements

```javascript
  function render() {
    const stories = storage.read('bl.stories', []);
    list.innerHTML = '';
    if (!stories.length) {
      list.innerHTML = '<div class="text-muted small">No stories yet. Be the first to share.</div>';
      return;
    }
    stories.forEach(s => {
      const card = document.createElement('div');
      card.className = 'p-3 bg-white rounded-3 shadow-sm';
      const name = s.name ? `<strong>${escapeHtml(s.name)}</strong>` : '<em>Anonymous</em>';
      const date = new Date(s.date).toLocaleString();
      card.innerHTML = `<div class="small text-muted">${name} • ${date}</div><div class="mt-1">${escapeHtml(s.text)}</div>`;
      list.appendChild(card);
    });
  }
```

- **Purpose**: Renders all stories
- **Logic**:
  - Reads stories from storage
  - Clears list
  - Shows message if empty
  - For each story:
    - Creates card element
    - Formats name (or "Anonymous")
    - Formats date
    - Escapes HTML for security
    - Appends to list

```javascript
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('story-name').value.trim();
    const text = document.getElementById('story-text').value.trim();
    if (!text) return;
    const stories = storage.read('bl.stories', []);
    stories.unshift({ id: Date.now(), date: new Date().toISOString(), name, text });
    storage.write('bl.stories', stories);
    form.reset();
    render();
  });

  render();
}
```

- **Purpose**: Handles form submission
- **Logic**:
  - Prevents default submit
  - Gets name and text (trimmed)
  - Validates text exists
  - Creates story object
  - Adds to beginning of array
  - Saves to storage
  - Resets form
  - Re-renders list
- **Initial Render**: Calls `render()` on page load

---

## Chat Functions

**Lines 262-305: `setupChat()`**

```javascript
function setupChat() {
  const form = document.getElementById('chat-form');
  const log = document.getElementById('chat-log');
  const input = document.getElementById('chat-input');
  const nameInput = document.getElementById('chat-name');
  if (!form || !log || !input) return;
```

- **Purpose**: Manages chat functionality
- **Initialization**: Gets form, log, and input elements

```javascript
  function render() {
    const msgs = storage.read('bl.chat', []);
    log.innerHTML = '';
    msgs.slice(-200).forEach(m => {
      const row = document.createElement('div');
      row.className = 'd-flex mb-2';
      const bubble = document.createElement('div');
      bubble.className = 'message p-2 rounded-3 ' + (m.me ? 'bg-primary text-white ms-auto me-1 message me' : 'bg-white border me-auto ms-1');
      const name = m.name ? `<span class="small opacity-75">${escapeHtml(m.name)}</span><br/>` : '';
      bubble.innerHTML = `${name}${escapeHtml(m.text)}<div class="small opacity-50 mt-1">${new Date(m.date).toLocaleTimeString()}</div>`;
      row.appendChild(bubble);
      log.appendChild(row);
    });
    log.scrollTop = log.scrollHeight;
  }
```

- **Purpose**: Renders chat messages
- **Logic**:
  - Reads messages from storage
  - Clears log
  - Takes last 200 messages (performance)
  - For each message:
    - Creates row container
    - Creates bubble with appropriate classes
    - User messages: right-aligned, primary color
    - Other messages: left-aligned, white background
    - Includes name (if provided)
    - Includes timestamp
    - Escapes HTML
  - Scrolls to bottom

```javascript
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const name = (nameInput?.value || '').trim();
    const msgs = storage.read('bl.chat', []);
    msgs.push({ id: Date.now(), date: new Date().toISOString(), text, name, me: true });
    storage.write('bl.chat', msgs);
    input.value = '';
    render();
  });

  render();
}
```

- **Purpose**: Handles message submission
- **Logic**:
  - Prevents default submit
  - Gets text (required)
  - Gets name (optional, uses optional chaining)
  - Creates message object with `me: true` flag
  - Saves to storage
  - Clears input
  - Re-renders

**Lines 301-305: `clearChat()`**

```javascript
function clearChat() {
  storage.write('bl.chat', []);
  const log = document.getElementById('chat-log');
  if (log) log.innerHTML = '';
}
```

- **Purpose**: Clears all chat messages
- **Logic**: Writes empty array to storage and clears display

---

## Emergency Functions

**Lines 307-321: `shareLocation()`**

```javascript
function shareLocation() {
  if (!navigator.geolocation) {
    alert('Geolocation not supported on this device.');
    return;
  }
  navigator.geolocation.getCurrentPosition((pos) => {
    const { latitude, longitude } = pos.coords;
    const url = `https://maps.google.com/?q=${latitude},${longitude}`;
    navigator.clipboard?.writeText(url);
    alert('Location link copied to clipboard:\n' + url);
  }, () => {
    alert('Unable to fetch location.');
  }, { enableHighAccuracy: true, timeout: 8000 });
}
```

- **Purpose**: Gets user location and copies Google Maps link
- **Logic**:
  - Checks geolocation support
  - Gets current position
  - Extracts coordinates
  - Creates Google Maps URL
  - Copies to clipboard (optional chaining for browser support)
  - Shows confirmation
  - Error handler shows failure message
  - Options: high accuracy, 8s timeout

---

## Progress & Journal Functions

**Lines 323-349: `setupProgress()`**

```javascript
function setupProgress() {
  const canvas = document.getElementById('mood-canvas');
  const list = document.getElementById('checkins');
  const stats = document.getElementById('stats');
  const journalForm = document.getElementById('journal-form');
  const journalList = document.getElementById('journal-list');

  const checkins = storage.read('bl.checkins', []);
  if (canvas) drawMoodChart(canvas, checkins);
  if (list) renderCheckins(list, checkins);
  if (stats) renderStats(stats, checkins);
```

- **Purpose**: Initializes progress page
- **Logic**:
  - Gets all required elements
  - Reads check-ins
  - Conditionally calls functions if elements exist

```javascript
  if (journalForm && journalList) {
    journalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('journal-text').value.trim();
      if (!text) return;
      const entries = storage.read('bl.journal', []);
      entries.unshift({ id: Date.now(), date: new Date().toISOString(), text });
      storage.write('bl.journal', entries);
      journalForm.reset();
      renderJournal(journalList, entries);
    });
    renderJournal(journalList, storage.read('bl.journal', []));
  }
}
```

- **Purpose**: Sets up journal form
- **Logic**:
  - Prevents default submit
  - Gets and validates text
  - Creates journal entry
  - Saves to storage
  - Resets form
  - Re-renders list
  - Initial render on load

**Lines 351-365: `renderCheckins(container, checkins)`**

```javascript
function renderCheckins(container, checkins) {
  container.innerHTML = '';
  if (!checkins.length) {
    container.innerHTML = '<div class="text-muted small">No check-ins yet.</div>';
    return;
  }
  checkins.slice(0, 20).forEach(c => {
    const item = document.createElement('div');
    item.className = 'd-flex align-items-center justify-content-between p-2 bg-white border rounded';
    item.innerHTML = `<span class="badge bg-primary badge-mood">${c.mood}</span>
      <span class="small text-muted flex-grow-1 ms-2">${new Date(c.date).toLocaleString()}</span>
      <span>${escapeHtml(c.note || '')}</span>`;
    container.appendChild(item);
  });
}
```

- **Purpose**: Renders check-in list
- **Parameters**: `container` - DOM element, `checkins` - array
- **Logic**:
  - Clears container
  - Shows message if empty
  - Takes first 20 (performance)
  - Creates item with mood badge, date, note
  - Escapes HTML

**Lines 367-371: `renderStats(el, checkins)`**

```javascript
function renderStats(el, checkins) {
  if (!checkins.length) { el.textContent = ''; return; }
  const avg = (checkins.reduce((a, c) => a + Number(c.mood || 0), 0) / checkins.length).toFixed(2);
  el.textContent = `Entries: ${checkins.length} • Average mood: ${avg}`;
}
```

- **Purpose**: Calculates and displays statistics
- **Logic**:
  - Returns if no check-ins
  - Calculates average mood (sum divided by count)
  - Formats to 2 decimal places
  - Displays count and average

**Lines 373-385: `renderJournal(container, entries)`**

```javascript
function renderJournal(container, entries) {
  container.innerHTML = '';
  if (!entries.length) {
    container.innerHTML = '<div class="text-muted small">No journal entries yet.</div>';
    return;
  }
  entries.slice(0, 50).forEach(e => {
    const item = document.createElement('div');
    item.className = 'p-2 bg-white border rounded';
    item.innerHTML = `<div class="small text-muted">${new Date(e.date).toLocaleString()}</div><div>${escapeHtml(e.text)}</div>`;
    container.appendChild(item);
  });
}
```

- **Purpose**: Renders journal entries
- **Logic**: Similar to check-ins, shows date and text, limits to 50 entries

**Lines 387-430: `drawMoodChart(canvas, checkins)`**

```javascript
function drawMoodChart(canvas, checkins) {
  const ctx = canvas.getContext('2d');
  const width = canvas.width = canvas.clientWidth;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
```

- **Purpose**: Draws mood chart on canvas
- **Initialization**:
  - Gets 2D context
  - Sets width to element width (responsive)
  - Height set in HTML
  - Clears canvas

```javascript
  const data = [...checkins].slice(0, 30).reverse();
  if (!data.length) {
    ctx.fillStyle = '#64748b';
    ctx.fillText('No data yet', 10, 20);
    return;
  }
```

- **Purpose**: Prepares data
- **Logic**:
  - Takes last 30 check-ins
  - Reverses for chronological order
  - Shows message if no data

```javascript
  const padding = 24;
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;
  const xStep = innerW / Math.max(1, data.length - 1);
```

- **Purpose**: Calculates chart dimensions
- **Logic**:
  - 24px padding on all sides
  - Inner dimensions (drawable area)
  - X step (spacing between points)

```javascript
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding + (innerH * i) / 4;
    ctx.beginPath(); ctx.moveTo(padding, y); ctx.lineTo(width - padding, y); ctx.stroke();
  }
```

- **Purpose**: Draws grid lines
- **Logic**:
  - Light gray color
  - 5 horizontal lines (0-4 mood levels)
  - Evenly spaced

```javascript
  ctx.strokeStyle = '#4f46e5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  data.forEach((d, i) => {
    const x = padding + i * xStep;
    const y = padding + innerH - ((Number(d.mood) - 1) / 4) * innerH;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
```

- **Purpose**: Draws mood line
- **Logic**:
  - Brand color, 2px width
  - For each point:
    - Calculates X position
    - Calculates Y (mood 1-5 maps to bottom-top)
    - Moves to first point, lines to others
  - Strokes line

```javascript
  ctx.fillStyle = '#4f46e5';
  data.forEach((d, i) => {
    const x = padding + i * xStep;
    const y = padding + innerH - ((Number(d.mood) - 1) / 4) * innerH;
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
  });
}
```

- **Purpose**: Draws data points
- **Logic**:
  - Brand color
  - Draws 3px circles at each data point
  - Full circle (0 to 2π radians)

---

## Utility Functions

**Lines 432-440: `escapeHtml(str)`**

```javascript
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
```

- **Purpose**: Prevents XSS attacks by escaping HTML
- **Parameters**: `str` - String to escape
- **Returns**: Escaped string
- **Logic**:
  - Converts to string
  - Replaces special characters with HTML entities
  - Prevents script injection in user-generated content

---

## JavaScript Best Practices Used

1. **Error Handling**: Try-catch blocks prevent crashes
2. **Null Checks**: Validates elements before use
3. **Security**: HTML escaping prevents XSS
4. **Performance**: Limits data rendering (20-200 items)
5. **Modularity**: Separate functions for each feature
6. **Modern JS**: Arrow functions, template literals, destructuring
7. **Accessibility**: Keyboard navigation support
8. **User Feedback**: Loading states, confirmations
9. **Data Validation**: Checks for required fields
10. **Local Storage**: Safe wrapper with error handling




