export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button onClick={onToggle} style={{
      position:'fixed', top:'1rem', right:'1rem', background:'var(--surface)',
      border:'1px solid #334155', borderRadius:'8px', padding:'.5rem 1rem',
      cursor:'pointer', fontSize:'1.2rem', zIndex:100
    }}>
      {dark ? '☀️' : '🌙'}
    </button>
  )
}
