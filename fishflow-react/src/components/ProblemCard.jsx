export default function ProblemCard({ problem, goal }) {
  return (
    <>
      <h2>🎯 Problem Statement</h2>
      <div className="card">
        <p dangerouslySetInnerHTML={{ __html: problem }} />
        <p style={{marginTop:'.75rem'}}><strong>Our goal:</strong> {goal}</p>
      </div>
    </>
  )
}
