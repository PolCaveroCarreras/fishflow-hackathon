import { Bar, Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend)
ChartJS.defaults.color = '#94a3b8'
ChartJS.defaults.borderColor = '#334155'

export default function Charts({ charts }) {
  const colors = { accent: '#38bdf8', accent2: '#818cf8' }

  return (
    <>
      <h2>📈 Results</h2>
      <div className="chart-row">
        <Bar
          data={{
            labels: charts.accuracy.labels,
            datasets: [{ label: 'Accuracy %', data: charts.accuracy.data, backgroundColor: [colors.accent, colors.accent, colors.accent2, colors.accent, colors.accent2] }]
          }}
          options={{ plugins: { title: { display: true, text: 'Accuracy by Habitat', color: '#e2e8f0' } }, scales: { y: { beginAtZero: false, min: 80 } } }}
        />
        <Line
          data={{
            labels: charts.population.labels,
            datasets: charts.population.series.map(s => ({ label: s.name, data: s.data, borderColor: s.color, tension: .3 }))
          }}
          options={{ plugins: { title: { display: true, text: 'Population Trends (2026)', color: '#e2e8f0' } } }}
        />
      </div>
    </>
  )
}
