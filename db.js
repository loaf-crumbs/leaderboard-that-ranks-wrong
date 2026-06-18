// A tiny stand-in for a database. Every lookup is async and adds a little
// latency, exactly like a real query would. Nothing in here is broken — but
// note how the scores arrived: as strings. They came in over JSON from the
// game clients, and nobody coerced them on the way in.

const PLAYERS = [
  { id: 'p-dan', name: 'Dan', score: '25' },
  { id: 'p-ben', name: 'Ben', score: '90' },
  { id: 'p-finn', name: 'Finn', score: '110' },
  { id: 'p-ada', name: 'Ada', score: '100' },
  { id: 'p-cleo', name: 'Cleo', score: '9' },
  { id: 'p-eve', name: 'Eve', score: '8' },
]

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Read every player and their score.
async function getPlayers() {
  await delay(120)
  return PLAYERS.map((p) => ({ ...p }))
}

module.exports = { getPlayers }
