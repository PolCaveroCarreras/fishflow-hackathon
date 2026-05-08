export default function ComparisonTable({ rows }) {
  return (
    <>
      <h2>🏆 Before vs After</h2>
      <table>
        <thead><tr><th>Metric</th><th>Before</th><th>FishFlow</th><th>Improvement</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}><td>{r.metric}</td><td>{r.before}</td><td>{r.after}</td><td><strong>{r.improvement}</strong></td></tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
