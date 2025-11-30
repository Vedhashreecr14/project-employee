import { createSlice } from '@reduxjs/toolkit'

const saved = JSON.parse(localStorage.getItem('eas_attendance') || 'null')

const initialState = saved || {
  records: [],
  employees: [
    { id: 'e1', name: 'Alice' },
    { id: 'e2', name: 'Bob' },
    { id: 'e3', name: 'Charlie' }
  ]
}

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    checkIn(state, action) {
      const { userId, time } = action.payload
      state.records.push({ id: Date.now().toString(), userId, date: new Date(time).toISOString(), type: 'in', status: 'pending' })
      localStorage.setItem('eas_attendance', JSON.stringify(state))
    },
    checkOut(state, action) {
      const { userId, time } = action.payload
      state.records.push({ id: Date.now().toString(), userId, date: new Date(time).toISOString(), type: 'out', status: 'pending' })
      localStorage.setItem('eas_attendance', JSON.stringify(state))
    },
    approveRecord(state, action) {
      const { id } = action.payload
      const rec = state.records.find(r => r.id === id)
      if (rec) rec.status = 'approved'
      localStorage.setItem('eas_attendance', JSON.stringify(state))
    },
    adjustRecord(state, action) {
      const { id, date } = action.payload
      const rec = state.records.find(r => r.id === id)
      if (rec) rec.date = new Date(date).toISOString()
      localStorage.setItem('eas_attendance', JSON.stringify(state))
    }
  }
})

export const { checkIn, checkOut, approveRecord, adjustRecord } = attendanceSlice.actions
export default attendanceSlice.reducer
