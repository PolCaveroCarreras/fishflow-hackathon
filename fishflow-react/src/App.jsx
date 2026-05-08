import { useState, useEffect } from 'react'
import Header from './components/Header'
import MetricsGrid from './components/MetricsGrid'
import ProblemCard from './components/ProblemCard'
import SolutionCard from './components/SolutionCard'
import Charts from './components/Charts'
import ComparisonTable from './components/ComparisonTable'
import Architecture from './components/Architecture'
import TeamGrid from './components/TeamGrid'
import ThemeToggle from './components/ThemeToggle'
import './App.css'

function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loadedAt, setLoadedAt] = useState(null)
  const [dark, setDark] = useState(true)

  useEffect(() => {
    fetch('/data.json')
      .then(r => r.json())
      .then(d => { setData(d); setLoadedAt(new Date().toLocaleTimeString()) })
      .catch(e => setError(e.message))
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  if (error) return <p style={{color:'#f87171'}}>Error: {error}</p>
  if (!data) return <p>Loading...</p>

  return (
    <div className="container">
      <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />
      <p style={{color:'var(--muted)',fontSize:'.75rem',textAlign:'right'}}>Data loaded at {loadedAt}</p>
      <Header title={data.title} subtitle={data.subtitle} />
      <MetricsGrid metrics={data.metrics} />
      <ProblemCard problem={data.problem} goal={data.goal} />
      <SolutionCard solution={data.solution} tags={data.tags} />
      <Charts charts={data.charts} />
      <ComparisonTable rows={data.comparison} />
      <Architecture />
      <TeamGrid team={data.team} />
    </div>
  )
}

export default App
