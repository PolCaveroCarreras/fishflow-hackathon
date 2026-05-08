export default function MetricsGrid({ metrics }) {
  return (
    <>
      <h2>📊 Key Metrics</h2>
      <div className="metrics">
        {metrics.map((m, i) => (
          <div className="metric" key={i}>
            <div className="value">{m.value}</div>
            <div className="label">{m.label}</div>
          </div>
        ))}
      </div>
    </>
  )
}
