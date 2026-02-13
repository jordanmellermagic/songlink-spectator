# SongLink Spectator

Spectator-facing app for SongLink music prediction.

## Features

- Clean Google-like interface
- Service selection (Spotify/Apple Music/YouTube)
- WebSocket connection to backend
- Auto-opens music apps
- Stays on google.com in Safari

## Deploy to Render

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/songlink-spectator.git
git push -u origin main
```

2. **Create Web Service on Render**:
   - Go to render.com → New → Web Service
   - Connect your GitHub repo
   - Name: `songlink-spectator` (or your choice)
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: Free

3. **Add Environment Variables**:
   ```
   BACKEND_URL=https://your-backend.onrender.com
   ```
   
   Replace with your actual backend URL from step 1.

4. **Deploy!**

## Usage

Users access: `https://your-spectator.onrender.com/username`

Where `username` is their registered username from the backend.

## Local Development

```bash
npm install
cp .env.example .env
# Edit .env with backend URL
npm start
```

Server runs on http://localhost:3001
