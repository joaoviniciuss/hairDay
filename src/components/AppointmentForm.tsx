import { useState } from 'react'
import './AppointmentForm.css'

interface Props {
  onAdd: (name: string, service: string, date: string, time: string, notes: string) => void
}

const SERVICES = [
  'Corte de cabelo',
  'Barba',
  'Corte + Barba',
  'Coloração',
  'Hidratação',
  'Escova',
  'Outro',
]

export function AppointmentForm(props: Props) {
  const [clientName, setClientName] = useState('')
  const [service, setService] = useState(SERVICES[0])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [notes, setNotes] = useState('')
  const [dateError, setDateError] = useState('')
  const [timeError, setTimeError] = useState('')

  const now = new Date()
  const today = now.toISOString().slice(0, 10)
  const minTime =
    String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0')

  function handleDateBlur() {
    if (!date) return
    const todayNow = new Date().toISOString().slice(0, 10)
    if (date < todayNow) {
      setDateError('A data não pode ser anterior a hoje.')
    } else {
      setDateError('')
    }
  }

  function handleTimeBlur() {
    if (!date || !time) return
    const appointmentDateTime = new Date(date + 'T' + time)
    const now = new Date()
    if (appointmentDateTime.getTime() <= now.getTime()) {
      setTimeError('Não é permitido agendar atendimentos para horários anteriores à hora atual.')
    } else {
      setTimeError('')
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const todayStr = new Date().toISOString().slice(0, 10)
    const appointmentDateTime = new Date(date + 'T' + time)
    const nowSubmit = new Date()
    if (date < todayStr) {
      setDateError('A data não pode ser anterior a hoje.')
      return
    }
    if (appointmentDateTime.getTime() <= nowSubmit.getTime()) {
      setTimeError('Não é permitido agendar atendimentos para horários anteriores à hora atual.')
      return
    }
    setDateError('')
    setTimeError('')
    props.onAdd(clientName, service, date, time, notes)
    setClientName('')
    setService(SERVICES[0])
    setDate('')
    setTime('')
    setNotes('')
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Novo agendamento</h2>

      <div>
        <label>Nome do cliente</label>
        <input
          type="text"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Serviço</label>
        <select value={service} onChange={(e) => setService(e.target.value)}>
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Data</label>
        <input
          type="date"
          value={date}
          min={today}
          onChange={(e) => {
            setDate(e.target.value)
            setDateError('')
            setTimeError('')
          }}
          onBlur={handleDateBlur}
          required
        />
        {dateError && <p className="error">{dateError}</p>}
      </div>

      <div>
        <label>Horário</label>
        <input
          type="time"
          value={time}
          min={date === today ? minTime : undefined}
          onChange={(e) => {
            setTime(e.target.value)
            setTimeError('')
          }}
          onBlur={handleTimeBlur}
          required
        />
        {timeError && <p className="error">{timeError}</p>}
      </div>

      <div>
        <label>Observações (opcional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <button type="submit">Agendar</button>
    </form>
  )
}
