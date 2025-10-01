
let leaderboards = {}

export function submitScore(game, alias, score) {
  if (!leaderboards[game]) leaderboards[game] = []
  leaderboards[game].push({ alias, score, date: new Date().toISOString() })
  leaderboards[game].sort((a, b) => b.score - a.score)
  leaderboards[game] = leaderboards[game].slice(0, 10)
}

export function getLeaderboard(game) {
  return leaderboards[game] || []
}

export function resetLeaderboards() {
  leaderboards = {}
}
