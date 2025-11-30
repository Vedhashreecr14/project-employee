import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../features/authSlice'

export default function Nav() {
  const auth = useSelector(s => s.auth)
  const dispatch = useDispatch()

  return (
    <nav>
      <Link to="/">Home</Link>
      {auth.user?.role === 'employee' && <>
        <Link to="/employee">Dashboard</Link>
        <Link to="/mark">Mark Attendance</Link>
        <Link to="/my-history">My History</Link>
        <Link to="/profile">Profile</Link>
      </>}
      {auth.user?.role === 'manager' && <>
        <Link to="/manager">Dashboard</Link>
        <Link to="/all">All Attendance</Link>
        <Link to="/calendar">Team Calendar</Link>
        <Link to="/reports">Reports</Link>
      </>}

      {auth.user ? (
        <span style={{ float: 'right' }}>
          <strong style={{ marginRight: 8 }}>{auth.user.name}</strong>
          <button onClick={() => dispatch(logout())}>Logout</button>
        </span>
      ) : (
        <span style={{ float: 'right' }}>
          <Link to="/login" style={{ marginRight: 8 }}>Login</Link>
          <Link to="/register">Register</Link>
        </span>
      )}
    </nav>
  )
}
