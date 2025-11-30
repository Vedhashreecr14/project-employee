import React from 'react'
import { useSelector } from 'react-redux'

export default function MyHistory() {
  const auth = useSelector(s => s.auth)
  const records = useSelector(s => s.attendance.records.filter(r => r.userId === auth.user?.id))

  if (!auth.user) return <div style={{ padding: 16 }}>Please login to view history.</div>

  return (
    <div style={{ padding: 16 }}>
      <h2>My Attendance History</h2>
      <table className="table">
        <thead>
          <tr><th>Date</th><th>Type</th><th>Status</th></tr>
        </thead>
        <tbody>
          {records.length === 0 && <tr><td colSpan={3}>No records</td></tr>}
          {records.map(r => (
            <tr key={r.id}>
              <td>{new Date(r.date).toLocaleString()}</td>
              <td>{r.type}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
