import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import EmployeeDashboard from './components/EmployeeDashboard'
import ManagerDashboard from './components/ManagerDashboard'
import Nav from './components/Nav'
import { useSelector } from 'react-redux'

function App() {
  const auth = useSelector((s) => s.auth)

  const RequireAuth = ({ children, role }) => {
    if (!auth.user) return <Navigate to="/login" replace />
    if (role && auth.user.role !== role) return <Navigate to="/login" replace />
    return children
  }

  return (
    <div>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/employee"
            element={
              <RequireAuth role="employee">
                <EmployeeDashboard />
              </RequireAuth>
            }
          />

          <Route
            path="/manager"
            element={
              <RequireAuth role="manager">
                <ManagerDashboard />
              </RequireAuth>
            }
          />

          <Route path="*" element={<div style={{padding:20}}>Not Found</div>} />
        </Routes>
      </div>
    </div>
  )
}

import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import EmployeeDashboard from './components/EmployeeDashboard'
import MarkAttendance from './components/MarkAttendance'
import MyHistory from './components/MyHistory'
import Profile from './components/Profile'
import ManagerDashboard from './components/ManagerDashboard'
import AllEmployees from './components/AllEmployees'
import TeamCalendar from './components/TeamCalendar'
import Reports from './components/Reports'
import Nav from './components/Nav'
import { useSelector } from 'react-redux'

function App() {
  const auth = useSelector((s) => s.auth)

  const RequireAuth = ({ children, role }) => {
    if (!auth.user) return <Navigate to="/login" replace />
    if (role && auth.user.role !== role) return <Navigate to="/login" replace />
    return children
  }

  return (
    <div>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/employee"
            element={
              <RequireAuth role="employee">
                <EmployeeDashboard />
              </RequireAuth>
            }
          />

          <Route
            path="/mark"
            element={
              <RequireAuth role="employee">
                <MarkAttendance />
              </RequireAuth>
            }
          />

          <Route
            path="/my-history"
            element={
              <RequireAuth role="employee">
                <MyHistory />
              </RequireAuth>
            }
          />

          <Route
            path="/profile"
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }
          />

          <Route
            path="/manager"
            element={
              <RequireAuth role="manager">
                <ManagerDashboard />
              </RequireAuth>
            }
          />

          <Route
            path="/all"
            element={
              <RequireAuth role="manager">
                <AllEmployees />
              </RequireAuth>
            }
          />

          <Route
            path="/calendar"
            element={
              <RequireAuth role="manager">
                <TeamCalendar />
              </RequireAuth>
            }
          />

          <Route
            path="/reports"
            element={
              <RequireAuth role="manager">
                <Reports />
              </RequireAuth>
            }
          />

          <Route path="*" element={<div style={{padding:20}}>Not Found</div>} />
        </Routes>
      </div>
    </div>
  )
}

export default App
