import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { approveRecord, adjustRecord } from '../features/attendanceSlice'

export default function ManagerDashboard() {
  const dispatch = useDispatch()
  const attendance = useSelector(s => s.attendance)
  const [editing, setEditing] = useState(null)
  const [newDate, setNewDate] = useState('')

  const startEdit = (r) => {
    setEditing(r.id)
    setNewDate(new Date(r.date).toISOString().slice(0,16))
  }

  const saveEdit = (id) => {
    dispatch(adjustRecord({ id, date: newDate }))
    setEditing(null)
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Manager Dashboard</h2>
      <div className="card">
        <p>Manage attendance records for all employees.</p>
      </div>

      <h3>All Records</h3>
      <table className="table">
        <thead>
          <tr><th>Employee</th><th>Date</th><th>Type</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {attendance.records.length === 0 && <tr><td colSpan={5}>No records</td></tr>}
          {attendance.records.map(r => {
            const emp = attendance.employees.find(e => e.id === r.userId) || { name: r.userId }
            return (
              <tr key={r.id}>
                <td>{emp.name}</td>
                <td>{editing === r.id ? (
                  <input type="datetime-local" value={newDate} onChange={e => setNewDate(e.target.value)} />
                ) : new Date(r.date).toLocaleString()}</td>
                <td>{r.type}</td>
                <td>{r.status}</td>
                <td>
                  {r.status !== 'approved' && <button onClick={() => dispatch(approveRecord({ id: r.id }))}>Approve</button>}
                  {editing === r.id ? (
                    <button style={{ marginLeft: 8 }} onClick={() => saveEdit(r.id)}>Save</button>
                  ) : (
                    <button style={{ marginLeft: 8 }} onClick={() => startEdit(r)}>Edit</button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
