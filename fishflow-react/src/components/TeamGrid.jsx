export default function TeamGrid({ team }) {
  return (
    <>
      <h2>👥 Team</h2>
      <div className="team">
        {team.map((m, i) => (
          <div className="member" key={i}>
            <div className="avatar">{m.emoji}</div>
            <div className="name">{m.name}</div>
            <div className="role">{m.role}</div>
          </div>
        ))}
      </div>
    </>
  )
}
