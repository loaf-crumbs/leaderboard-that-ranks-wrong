const express = require('express')
const path = require('path')
const { getPlayers } = require('./db')

const app = express()
const PORT = 3000

app.use(express.static(path.join(__dirname, 'public')))

// The leaderboard: every player, ranked from highest score to lowest.
app.get('/api/leaderboard', async (req, res) => {
  try {
    const players = await getPlayers()

    // Rank highest score first.
    const ranked = players.sort((a, b) => {
      if (a.score > b.score) return -1
      if (a.score < b.score) return 1
      return 0
    })

    res.json({ leaderboard: ranked })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`Leaderboard running at http://localhost:${PORT}`)
})
