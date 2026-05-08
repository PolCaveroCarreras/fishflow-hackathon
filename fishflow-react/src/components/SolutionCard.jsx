export default function SolutionCard({ solution, tags }) {
  return (
    <>
      <h2>💡 Solution</h2>
      <div className="card">
        <p>{solution}</p>
        <div style={{marginTop:'1rem'}}>
          {tags.map((t, i) => <span className="tag" key={i}>{t}</span>)}
        </div>
      </div>
    </>
  )
}
