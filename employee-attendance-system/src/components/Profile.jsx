import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { login } from '../features/authSlice'

export default function Profile() {
  const auth = useSelector(s => s.auth)
  const dispatch = useDispatch()
  const [name, setName] = useState(auth.user?.name || '')

  if (!auth.user) return <div style={{ padding: 16 }}>Please login to view profile.</div>

  const save = () => {
    // For demo we overwrite user via login action
    dispatch(login({ ...auth.user, name }))
    alert('Profile saved')
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Profile</h2>
      <div className="card">
        <div style={{ marginBottom: 8 }}>
          <label>Name</label><br />
          <input value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Role</label><br />
          <input value={auth.user.role} disabled />
        </div>
        <button className="primary" onClick={save}>Save</button>
      </div>
    </div>
  )
}
