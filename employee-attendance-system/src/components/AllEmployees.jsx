import React from 'react'
import { useSelector } from 'react-redux'

export default function AllEmployees() {
  const attendance = useSelector(s => s.attendance)

  return (
    <div style={{ padding: 16 }}>
      <h2>All Employees Attendance</h2>
      <table className="table">
        <thead>
          <tr><th>Employee</th><th>Last Record</th><th>Pending</th></tr>
        </thead>
        <tbody>
          {attendance.employees.map(emp => {
            const recs = attendance.records.filter(r => r.userId === emp.id)
            const last = recs[recs.length - 1]
            const pending = recs.filter(r => r.status === 'pending').length
            return (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{last ? new Date(last.date).toLocaleString() + ` (${last.type})` : '—'}</td>
                <td>{pending}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
