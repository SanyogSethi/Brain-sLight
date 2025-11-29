(function initCommon() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  
  document.body.classList.add('page-load');
  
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
})();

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

function goToResourcesWithMood() {
  const slider = document.getElementById('mood');
  const mood = slider ? Number(slider.value || 3) : 3;
  const url = new URL('./resources.html', window.location.href);
  url.searchParams.set('mood', String(mood));
  window.location.href = url.toString();
}

function startBreathing(seconds = 4) {
  try {
    const el = document.getElementById('exerciseToast');
    if (el && window.bootstrap) {
      const toast = new window.bootstrap.Toast(el);
      toast.show();
    }
  } catch (_) {}
}

function showGrounding() {
  alert('5-4-3-2-1 Grounding\n\n5 things you can see\n4 things you can touch\n3 things you can hear\n2 things you can smell\n1 thing you can taste');
}

function setupResourceSuggestions() {
  const params = new URLSearchParams(window.location.search);
  const moodParam = params.get('mood');
  const mood = moodParam ? Number(moodParam) : null;
  const slot = document.getElementById('suggested-slot');
  if (!slot || !mood) return;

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

  let pick;
  if (mood <= 2) pick = suggestions.low; else if (mood === 3) pick = suggestions.neutral; else pick = suggestions.high;

  const card = document.createElement('div');
  card.className = 'alert alert-info';
  card.innerHTML = `<div class="d-flex align-items-start justify-content-between">
      <div>
        <div class="fw-semibold mb-1">Suggested for your mood (${mood}/5)</div>
        <div class="small">${pick.title}</div>
      </div>
    </div>`;

  const actions = document.createElement('div');
  actions.className = 'mt-2 d-flex flex-wrap gap-2';
  pick.items.forEach(it => {
    const a = document.createElement('a');
    a.className = `btn btn-${it.variant} btn-sm`;
    a.textContent = it.label;
    if (it.onclick) {
      a.href = '#';
      a.addEventListener('click', (e) => { e.preventDefault(); try { eval(it.onclick); } catch(_) {} });
    } else {
      a.href = it.url;
      a.target = '_blank';
      a.rel = 'noopener';
    }
    actions.appendChild(a);
  });
  card.appendChild(actions);
  slot.appendChild(card);

  slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setupStories() {
  const form = document.getElementById('story-form');
  const list = document.getElementById('stories-list');
  if (!form || !list) return;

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

function setupChat() {
  const form = document.getElementById('chat-form');
  const log = document.getElementById('chat-log');
  const input = document.getElementById('chat-input');
  const nameInput = document.getElementById('chat-name');
  if (!form || !log || !input) return;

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

function clearChat() {
  storage.write('bl.chat', []);
  const log = document.getElementById('chat-log');
  if (log) log.innerHTML = '';
}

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

function renderStats(el, checkins) {
  if (!checkins.length) { el.textContent = ''; return; }
  const avg = (checkins.reduce((a, c) => a + Number(c.mood || 0), 0) / checkins.length).toFixed(2);
  el.textContent = `Entries: ${checkins.length} • Average mood: ${avg}`;
}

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

function drawMoodChart(canvas, checkins) {
  const ctx = canvas.getContext('2d');
  const width = canvas.width = canvas.clientWidth;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);

  const data = [...checkins].slice(0, 30).reverse();
  if (!data.length) {
    ctx.fillStyle = '#64748b';
    ctx.fillText('No data yet', 10, 20);
    return;
  }
  const padding = 24;
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;
  const xStep = innerW / Math.max(1, data.length - 1);

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding + (innerH * i) / 4;
    ctx.beginPath(); ctx.moveTo(padding, y); ctx.lineTo(width - padding, y); ctx.stroke();
  }

  ctx.strokeStyle = '#4f46e5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  data.forEach((d, i) => {
    const x = padding + i * xStep;
    const y = padding + innerH - ((Number(d.mood) - 1) / 4) * innerH;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.fillStyle = '#4f46e5';
  data.forEach((d, i) => {
    const x = padding + i * xStep;
    const y = padding + innerH - ((Number(d.mood) - 1) / 4) * innerH;
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
