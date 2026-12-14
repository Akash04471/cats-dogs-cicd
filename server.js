const express = require('express');

const app = express();
const PORT = process.env.PORT || 80;
const APP_VERSION = process.env.APP_VERSION || '1.0.0';

app.use(express.json());

const votes = {
  cats: 0,
  dogs: 0
};

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Cats vs Dogs</title>
      <style>
        body { font-family: Arial, sans-serif; text-align: center; margin-top: 50px; background: #f4f6f9; }
        .card { display: inline-block; background: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        button { padding: 10px 20px; margin: 10px; font-size: 16px; cursor: pointer; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Cats vs Dogs Voting App</h1>
        <p>Version: <strong>${APP_VERSION}</strong></p>
        <p>Cats: <span id="cats">${votes.cats}</span> | Dogs: <span id="dogs">${votes.dogs}</span></p>
        <button onclick="vote('cats')">Vote Cats</button>
        <button onclick="vote('dogs')">Vote Dogs</button>
      </div>
      <script>
        async function vote(choice) {
          const res = await fetch('/api/vote/' + choice, { method: 'POST' });
          const data = await res.json();
          document.getElementById('cats').textContent = data.cats;
          document.getElementById('dogs').textContent = data.dogs;
        }
      </script>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    version: APP_VERSION,
    uptimeSeconds: Math.floor(process.uptime())
  });
});

app.get('/api/votes', (req, res) => {
  res.json(votes);
});

app.post('/api/vote/:choice', (req, res) => {
  const { choice } = req.params;
  if (choice !== 'cats' && choice !== 'dogs') {
    return res.status(400).json({ error: 'Choice must be cats or dogs' });
  }
  votes[choice] += 1;
  res.json(votes);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Cats vs Dogs app v${APP_VERSION} listening on port ${PORT}`);
  });
}

module.exports = app;

