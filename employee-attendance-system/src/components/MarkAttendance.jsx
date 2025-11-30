import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { checkIn, checkOut } from '../features/attendanceSlice'

export default function MarkAttendance() {
  const auth = useSelector(s => s.auth)
  const dispatch = useDispatch()

  if (!auth.user) return <div style={{ padding: 16 }}>Please login to mark attendance.</div>

  const now = () => new Date().toISOString()

  return (
    <div style={{ padding: 16 }}>
      <h2>Mark Attendance</h2>
      <div className="card">
        <p>Logged in as <strong>{auth.user.name}</strong></p>
        <button className="primary" onClick={() => dispatch(checkIn({ userId: auth.user.id, time: now() }))}>Check In</button>
        <button style={{ marginLeft: 8 }} onClick={() => dispatch(checkOut({ userId: auth.user.id, time: now() }))}>Check Out</button>
      </div>
    </div>
  )
}
