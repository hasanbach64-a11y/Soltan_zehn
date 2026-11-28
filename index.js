const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');
const app = express();
const db = new Database(path.join(__dirname, 'soltan.sqlite'));
app.use(express.json({limit:'20kb'}));
app.use(express.static(path.join(__dirname, '..', 'public')));

db.exec(`
CREATE TABLE IF NOT EXISTS users (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 username TEXT NOT NULL UNIQUE,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS wallet_ledger (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 user_id INTEGER NOT NULL,
 amount INTEGER NOT NULL,
 reason TEXT NOT NULL,
 reference TEXT UNIQUE,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(user_id) REFERENCES users(id)
);
CREATE TABLE IF NOT EXISTS progress (
 user_id INTEGER PRIMARY KEY,
 level INTEGER NOT NULL DEFAULT 1,
 score INTEGER NOT NULL DEFAULT 0,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(user_id) REFERENCES users(id)
);
`);

app.get('/api/health', (req,res) => res.json({ok:true, service:'soltan-zehn-api', mode:'starter'}));
app.get('/api/status', (req,res) => res.json({
  product:'سلطان ذهن', languages:['fa','ar','en'],
  features:{demoGame:true, realAccounts:false, onlineLeaderboard:false, coinPayments:false}
}));

// Production TODO: replace this demo endpoint with authenticated, rate-limited account creation.
// Never accept wallet balance or purchased coin amounts directly from an untrusted client.
app.post('/api/register-placeholder', (req,res) => {
  res.status(501).json({error:'Authentication is not implemented. This endpoint is a placeholder.'});
});

// Production TODO: implement progress updates on the server after validating each answer.
// Production TODO: implement payment-provider webhooks with signature verification and idempotency.
app.listen(process.env.PORT || 3000, () => {
  console.log('Sultan Zehn starter running on http://localhost:' + (process.env.PORT || 3000));
});
