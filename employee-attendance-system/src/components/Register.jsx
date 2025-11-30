import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../features/authSlice'

export default function Register() {
  const [name, setName] = useState('')
  const [role, setRole] = useState('employee')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name) return alert('Enter name')
    const id = name.toLowerCase().replace(/\s+/g, '_')
    // In a real app you'd call a register API. Here we just login the user.
    dispatch(login({ id, name, role }))
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit} className="card">
        <div style={{ marginBottom: 8 }}>
          <label>Name</label><br />
          <input value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Role</label><br />
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="employee">Employee</option>
            <option value="manager">Manager</option>
          </select>
        </div>
        <button className="primary" type="submit">Register</button>
      </form>
    </div>
  )
}
