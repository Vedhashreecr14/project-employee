import React from 'react'
import { useSelector } from 'react-redux'

function monthDays(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

export default function TeamCalendar() {
  const attendance = useSelector(s => s.attendance)
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()
  const days = monthDays(year, month)

  // Build a map date -> list of employee names who had records that date
  const map = {}
  attendance.records.forEach(r => {
    const d = new Date(r.date)
    if (d.getFullYear() === year && d.getMonth() === month) {
      const key = d.getDate()
      const emp = attendance.employees.find(e => e.id === r.userId) || { name: r.userId }
      map[key] = map[key] || []
      map[key].push(`${emp.name} (${r.type})`)
    }
  })

  return (
    <div style={{ padding: 16 }}>
      <h2>Team Calendar — {today.toLocaleString('default', { month: 'long' })} {year}</h2>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Records</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: days }).map((_, i) => (
              <tr key={i+1}>
                <td>{i+1}</td>
                <td>{(map[i+1] || []).join(', ') || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
