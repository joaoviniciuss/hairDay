import { useState } from 'react'
import './AppointmentForm.css'

interface Props {
  onAdd: (name: string, service: string, date: string, time: string, notes: string) => void
}

const SERVICES = [
  'Haircut',
  'Beard',
  'Haircut + Beard',
  'Coloring',
  'Hydration',
  'Blow dry',
  'Other',
]

export function AppointmentForm(props: Props) {
  const [clientName, setClientName] = useState('')
  const [service, setService] = useState(SERVICES[0])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [notes, setNotes] = useState('')
  const [dateError, setDateError] = useState('')

  const now = new Date()
  const today = now.toISOString().slice(0, 10)
  const minTime =
    String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const appointmentDateTime = new Date(date + 'T' + time)
    const nowSubmit = new Date()
    if (appointmentDateTime.getTime() <= nowSubmit.getTime()) {
      setDateError('Date and time cannot be in the past.')
      return
    }
    setDateError('')
    props.onAdd(clientName, service, date, time, notes)
    setClientName('')
    setService(SERVICES[0])
    setDate('')
    setTime('')
    setNotes('')
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>New appointment</h2>

      <div>
        <label>Client name</label>
        <input
          type="text"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Service</label>
        <select value={service} onChange={(e) => setService(e.target.value)}>
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Date</label>
        <input
          type="date"
          value={date}
          min={today}
          onChange={(e) => {
            setDate(e.target.value)
            setDateError('')
          }}
          required
        />
        {dateError && <p className="error">{dateError}</p>}
      </div>

      <div>
        <label>Time</label>
        <input
          type="time"
          value={time}
          min={date === today ? minTime : undefined}
          onChange={(e) => {
            setTime(e.target.value)
            setDateError('')
          }}
          required
        />
      </div>

      <div>
        <label>Notes (optional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <button type="submit">Schedule</button>
    </form>
  )
}
