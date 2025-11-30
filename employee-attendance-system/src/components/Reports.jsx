import React from 'react'
import { useSelector } from 'react-redux'

export default function Reports() {
  const attendance = useSelector(s => s.attendance)

  const total = attendance.records.length
  const approved = attendance.records.filter(r => r.status === 'approved').length
  const pending = attendance.records.filter(r => r.status === 'pending').length

  return (
    <div style={{ padding: 16 }}>
      <h2>Reports</h2>
      <div className="card">
        <p><strong>Total records:</strong> {total}</p>
        <p><strong>Approved:</strong> {approved}</p>
        <p><strong>Pending:</strong> {pending}</p>
      </div>
    </div>
  )
}
