import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { checkIn, checkOut } from '../features/attendanceSlice'

export default function EmployeeDashboard() {
  const auth = useSelector(s => s.auth)
  const records = useSelector(s => s.attendance.records.filter(r => r.userId === auth.user.id))
  const dispatch = useDispatch()

  const now = () => new Date().toISOString()

  return (
    <div style={{ padding: 16 }}>
      <h2>Employee Dashboard</h2>
      <div className="card">
        <p>Welcome, <strong>{auth.user.name}</strong></p>
        <button className="primary" onClick={() => dispatch(checkIn({ userId: auth.user.id, time: now() }))}>Check In</button>
        <button style={{ marginLeft: 8 }} className="primary" onClick={() => dispatch(checkOut({ userId: auth.user.id, time: now() }))}>Check Out</button>
      </div>

      <h3>Your Attendance</h3>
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
