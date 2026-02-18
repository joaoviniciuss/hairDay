import { useState } from 'react'
import { AppointmentForm } from './components/AppointmentForm'
import { AppointmentList } from './components/AppointmentList'
import type { Appointment } from './types/appointment'
import './App.css'

function App() {
  const [appointments, setAppointments] = useState<Appointment[]>([])

  function handleAddAppointment(name: string, service: string, date: string, time: string, notes: string) {
    const newAppointment: Appointment = {
      id: String(Date.now()),
      clientName: name,
      service,
      date,
      time,
      notes,
    }
    setAppointments([...appointments, newAppointment])
  }

  function handleRemoveAppointment(id: string) {
    const filteredList = appointments.filter(function (item) {
      return item.id !== id
    })
    setAppointments(filteredList)
  }

  return (
    <div className="app">
      <header>
        <h1>HairDay</h1>
        <p>Agendamentos</p>
      </header>

      <main className="main">
        <AppointmentForm appointments={appointments} onAdd={handleAddAppointment} />
        <AppointmentList list={appointments} onRemove={handleRemoveAppointment} />
      </main>
    </div>
  )
}

export default App
