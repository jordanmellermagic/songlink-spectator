require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3000';

app.use(express.static('public'));

// Main spectator page
app.get('/:username', (req, res) => {
  const username = req.params.username;
  
  res.send(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Select Service</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #fff;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }
    .container { max-width: 400px; width: 100%; }
    h1 { font-size: 1.5rem; text-align: center; margin-bottom: 2rem; color: #333; }
    .btn {
      display: flex;
      align-items: center;
      gap: 1rem;
      width: 100%;
      padding: 1.25rem;
      margin: 0.75rem 0;
      background: #fff;
      border: 2px solid #e0e0e0;
      border-radius: 12px;
      color: #333;
      font-size: 1.1rem;
      cursor: pointer;
      transition: all 0.2s;
      font-weight: 500;
    }
    .btn:active { transform: scale(0.98); }
    .spotify { border-color: #1ed760; color: #1ed760; }
    .apple { border-color: #fc3c44; color: #fc3c44; }
    .youtube { border-color: #ff0000; color: #ff0000; }
    .icon { font-size: 1.5rem; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Select Music Service</h1>
    <button class="btn spotify" onclick="select('spotify')">
      <span class="icon">🎧</span>
      <span>Spotify</span>
    </button>
    <button class="btn apple" onclick="select('apple')">
      <span class="icon">🎵</span>
      <span>Apple Music</span>
    </button>
    <button class="btn youtube" onclick="select('youtube')">
      <span class="icon">▶️</span>
      <span>YouTube</span>
    </button>
  </div>
  <script>
    async function select(service) {
      await fetch('${BACKEND_URL}/api/spectator/${username}/service', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service })
      });
      window.location.href = '/${username}/wait?service=' + service;
    }
  </script>
</body>
</html>`);
});

// Waiting page
app.get('/:username/wait', (req, res) => {
  const username = req.params.username;
  const service = req.query.service;
  
  res.send(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Google</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🔍</text></svg>">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: Arial, sans-serif;
      background: #fff;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .google-logo {
      text-align: center;
      font-size: 4rem;
      font-weight: 700;
      letter-spacing: -2px;
    }
    .g-blue { color: #4285f4; }
    .o-red { color: #ea4335; }
    .o-yellow { color: #fbbc05; }
    .g-blue2 { color: #4285f4; }
    .l-green { color: #34a853; }
    .e-red { color: #ea4335; }
    .search-box {
      margin-top: 2rem;
      width: 500px;
      max-width: 90%;
    }
    input {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 1px solid #dfe1e5;
      border-radius: 24px;
      font-size: 1rem;
      outline: none;
    }
    input:focus { border-color: #dfe1e5; box-shadow: 0 1px 6px rgba(32,33,36,.28); }
  </style>
</head>
<body>
  <div>
    <div class="google-logo">
      <span class="g-blue">G</span><span class="o-red">o</span><span class="o-yellow">o</span><span class="g-blue2">g</span><span class="l-green">l</span><span class="e-red">e</span>
    </div>
    <div class="search-box">
      <input type="text" placeholder="Search Google or type a URL" readonly>
    </div>
  </div>
  <script>
    if ('wakeLock' in navigator) {
      navigator.wakeLock.request('screen').catch(() => {});
    }

    const wsUrl = '${BACKEND_URL}'.replace('http', 'ws') + '?username=${username}';
    console.log('Connecting to:', wsUrl);
    
    const ws = new WebSocket(wsUrl);
    
    ws.onopen = () => console.log('✅ Connected');
    ws.onerror = (e) => console.error('❌ Error:', e);
    
    ws.onmessage = (e) => {
      console.log('📨 Message:', e.data);
      
      try {
        const data = JSON.parse(e.data);
        if (data.type === 'play') {
          const { service, trackId, timestamp } = data;
          
          let url;
          if (service === 'spotify') {
            url = \`spotify:track:\${trackId}\`;
          } else if (service === 'apple') {
            url = \`music://music.apple.com/us/song/\${trackId}\`;
          } else {
            url = \`https://youtube.com/watch?v=\${trackId}&t=\${timestamp}s&autoplay=1\`;
          }
          
          console.log('Opening:', url);
          window.location.href = url;
        }
      } catch (err) {
        console.error('Parse error:', err);
      }
    };
  </script>
</body>
</html>`);
});

// Redirect root to Google
app.get('/', (req, res) => {
  res.redirect('https://google.com');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🎵 SongLink Spectator running on port ${PORT}`);
  console.log(`Backend URL: ${BACKEND_URL}`);
});
