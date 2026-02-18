import { useState } from 'react'
import { AppointmentForm } from './components/AppointmentForm'
import { AppointmentList } from './components/AppointmentList'
import type { Appointment } from './types/appointment'
import './App.css'

function App() {
  const [appointments, setAppointments] = useState<Appointment[]>([])

  function handleAddAppointment(nome: string, servico: string, data: string, horario: string, observacoes: string) {
    const novoAgendamento: Appointment = {
      id: String(Date.now()),
      clientName: nome,
      service: servico,
      date: data,
      time: horario,
      notes: observacoes,
    }
    setAppointments([...appointments, novoAgendamento])
  }

  function handleRemoveAppointment(id: string) {
    const novaLista = appointments.filter(function (item) {
      return item.id !== id
    })
    setAppointments(novaLista)
  }

  return (
    <div className="app">
      <header>
        <h1>HairDay</h1>
        <p>Agendamentos</p>
      </header>

      <main className="main">
        <AppointmentForm onAdd={handleAddAppointment} />
        <AppointmentList lista={appointments} onRemove={handleRemoveAppointment} />
      </main>
    </div>
  )
}

export default App
