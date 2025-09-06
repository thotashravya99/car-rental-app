// backend/server.js
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// read unique project id (created at repo root)
let projectId = 'unknown';
try {
  projectId = fs.readFileSync(path.join(__dirname, '..', '.project-id'), 'utf8').trim();
} catch (err) {
  // keep projectId 'unknown' if missing
}

// simple health route (returns unique id)
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    projectId,
    env: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  });
});

// catch-all
app.use((req, res) => res.status(404).json({ error: 'Not Found' }));

app.listen(PORT, () => {
  console.log(`✅ Server running — http://localhost:${PORT}`);
  console.log(`Project Id: ${projectId}`);
});
