const express = require('express');
const bcrypt = require('bcryptjs');
const session = require('express-session');
const { DatabaseSync } = require('node:sqlite');
const { randomBytes } = require('node:crypto');

const app = express();
const db = new DatabaseSync('data/users.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    latitude REAL,
    longitude REAL
  )
`);

app.use(express.json());
app.use(express.static('public'));

app.use(session({
  secret: randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'strict' }
}));

app.post('/api/register', async (req, res) => {
  const { username, password } = req.body || {};

  if (typeof username !== 'string' ||
      !username.trim() ||
      typeof password !== 'string' ||
      password.length < 8 ||
      Buffer.byteLength(password) > 72) {
    return res.status(400).json({
      error: 'Invalid username or password'
    });
  }

  const hash = await bcrypt.hash(password, 10);
  const result = db.prepare(
    'INSERT INTO users (username, password) VALUES (?, ?) ON CONFLICT(username) DO NOTHING'
  ).run(username.trim(), hash);

  if (!result.changes) {
    return res.status(409).json({
      error: 'Username already exists'
    });
  }

  res.status(201).json({
    message: 'Registration successful'
  });
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body || {};

  if (typeof username !== 'string' ||
      typeof password !== 'string') {
    return res.status(400).json({
      error: 'Invalid input'
    });
  }

  const user = db.prepare(
    'SELECT * FROM users WHERE username = ?'
  ).get(username.trim());

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({
      error: 'Invalid credentials'
    });
  }

  req.session.regenerate(err => {
    if (err) return res.sendStatus(500);
    req.session.userId = user.id;
    res.json({ message: 'Login successful' });
  });
});


app.use('/leaflet', express.static('node_modules/leaflet/dist'));

app.post('/api/hometown', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({
      error: 'Login required'
    });
  }

  const { latitude, longitude } = req.body || {};

  if (!Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 || latitude > 90 ||
      longitude < -180 || longitude > 180) {
    return res.status(400).json({
      error: 'Invalid coordinates'
    });
  }

  db.prepare(
    'UPDATE users SET latitude = ?, longitude = ? WHERE id = ?'
  ).run(latitude, longitude, req.session.userId);

  res.json({
    message: 'Hometown saved successfully',
    latitude,
    longitude
  });
});

app.get('/api/hometown', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({
      error: 'Login required'
    });
  }

  const hometown = db.prepare(
    'SELECT latitude, longitude FROM users WHERE id = ?'
  ).get(req.session.userId);

  res.json(hometown);
});

app.listen(3001, '127.0.0.1', () => {
  console.log('Server running: http://localhost:3001');
});
