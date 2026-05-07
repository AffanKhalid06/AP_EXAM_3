export default function LeaderBoard(){
    return(
        <div>
  <meta charSet="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>snk Leaderboard</title>
  <link rel="stylesheet" href="snake.css" />
  <main className="game-page">
    {/* ===== NavBar ===== */}
    <nav className="nav-bar">
      <span className="nav-brand">SNAKE</span>
      <div className="nav-links-group">
        <a href="lobby.html">Lobby</a>
        <a href="leaderboard.html">Leaderboard</a>
        <a href="profile.html">Profile</a>
      </div>
      <div className="nav-right">
        <button className="nav-logout">Logout</button>
      </div>
    </nav>
    <header className="game-header">
      <h1 className="game-title">SNAKE</h1>
      <p className="game-subtitle">Leaderboard</p>
    </header>
    <div className="leaderboard-panel">
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Player</th>
            <th>High Score</th>
          </tr>
        </thead>
        <tbody>
          <tr className="lb-gold">
            <td className="lb-rank">1</td>
            <td>GoldPlayer</td>
            <td className="player-score">120</td>
          </tr>
          <tr className="lb-silver">
            <td className="lb-rank">2</td>
            <td>SilverPlayer</td>
            <td className="player-score">95</td>
          </tr>
          <tr className="lb-bronze">
            <td className="lb-rank">3</td>
            <td>BronzePlayer</td>
            <td className="player-score">78</td>
          </tr>
          <tr>
            <td className="lb-rank">4</td>
            <td>PlayerFour</td>
            <td className="player-score">42</td>
          </tr>
          <tr>
            <td className="lb-rank">5</td>
            <td>PlayerFive</td>
            <td className="player-score">31</td>
          </tr>
          {/* Empty state (shown when no scores exist) */}
          {/* <tr><td colspan="3" class="lb-empty">No scores yet — play a game!</td></tr> */}
        </tbody>
      </table>
    </div>
  </main>
</div>

    )
}