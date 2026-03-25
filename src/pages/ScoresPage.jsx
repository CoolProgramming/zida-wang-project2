function ScoresPage() {
  const scores = [
    { username: "alice", completed: 12 },
    { username: "mike", completed: 10 },
    { username: "lucy", completed: 8 },
    { username: "ryan", completed: 7 },
    { username: "emma", completed: 5 },
  ];

  return (
    <section className="card">
      <h2>High Scores</h2>
      <table className="score-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Sudokus Completed</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((item) => (
            <tr key={item.username}>
              <td>{item.username}</td>
              <td>{item.completed}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default ScoresPage;