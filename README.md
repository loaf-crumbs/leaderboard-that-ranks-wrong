# leaderboard-that-ranks-wrong

A Loaf crumb. Clone it, run it, find what's broken.

## Setup

```bash
npm install
npm start
```

Opens at `http://localhost:3000`.

## What you're looking at

A game leaderboard. It loads every player and shows them ranked from the highest score down to the lowest.

Six players come back, all the names are right, all the scores are right — but the order is nonsense. The top spot goes to a 90, while the two genuine high scores (110 and 100) sink to the bottom of the board.

You can also hit the API directly:

```bash
curl http://localhost:3000/api/leaderboard
```

## Files

```
server.js   — the Express API (one endpoint: the ranked leaderboard)
db.js       — a fake async data layer (nothing broken here — but read it)
public/     — the page that renders the board
```

The math is never the problem here. The sort is. Look closely at *what* is being compared.
