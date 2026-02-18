import { useState } from 'react'
import type { Appointment } from '../types/appointment'
import './AppointmentForm.css'

interface Props {
  appointments: Appointment[]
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

const SERVICE_DURATION_MINUTES: Record<string, number> = {
  'Corte de cabelo': 40,
  Barba: 20,
  'Corte + Barba': 60,
  Coloração: 90,
  Hidratação: 120,
  Escova: 40,
  Outro: 30,
}

function getServiceDurationMinutes(service: string): number {
  return SERVICE_DURATION_MINUTES[service] ?? 30
}

function getServiceLabel(service: string): string {
  if (service === 'Outro') {
    return 'Outro - Sem tempo definido'
  }
  const min = getServiceDurationMinutes(service)
  const duration =
    min === 60 ? '1h' : min === 90 ? '1h30' : min === 120 ? '2h' : min + ' min'
  return service + ' - ' + duration
}

function hasOverlap(
  date: string,
  newTime: string,
  newService: string,
  appointments: Appointment[]
): boolean {
  const newStartMs = new Date(date + 'T' + newTime).getTime()
  const newDurationMs = getServiceDurationMinutes(newService) * 60 * 1000
  const newEndMs = newStartMs + newDurationMs

  const sameDayAppointments = appointments.filter((apt) => apt.date === date)

  for (const apt of sameDayAppointments) {
    const aptStartMs = new Date(apt.date + 'T' + apt.time).getTime()
    const aptDurationMs = getServiceDurationMinutes(apt.service) * 60 * 1000
    const aptEndMs = aptStartMs + aptDurationMs
    if (newStartMs < aptEndMs && aptStartMs < newEndMs) {
      return true
    }
  }
  return false
}

function isWithinBusinessHours(dateStr: string, timeStr: string): boolean {
  const d = new Date(dateStr + 'T12:00:00')
  const day = d.getDay()
  if (day === 0) return false
  if (day >= 1 && day <= 5) {
    return (
      (timeStr >= '08:00' && timeStr <= '11:30') ||
      (timeStr >= '13:00' && timeStr <= '18:30')
    )
  }
  return timeStr >= '09:00' && timeStr <= '12:00'
}

export function AppointmentForm(props: Props) {
  const [clientName, setClientName] = useState('')
  const [service, setService] = useState(SERVICES[0])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [notes, setNotes] = useState('')
  const [dateError, setDateError] = useState('')
  const [timeError, setTimeError] = useState('')
  const [duplicateError, setDuplicateError] = useState('')
  const [businessHoursError, setBusinessHoursError] = useState('')
  const [overlapError, setOverlapError] = useState('')

  const now = new Date()
  const today = now.toISOString().slice(0, 10)
  const minTime =
    String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0')

  function handleDateBlur() {
    if (!date) return
    const todayNow = new Date().toISOString().slice(0, 10)
    if (date < todayNow) {
      setDateError('A data não pode ser anterior a hoje.')
    } else if (new Date(date + 'T12:00:00').getDay() === 0) {
      setDateError('Aos domingos estamos fechados.')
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
      setBusinessHoursError('')
    } else if (!isWithinBusinessHours(date, time)) {
      setTimeError('')
      setBusinessHoursError('O agendamento deve ser dentro do horário de funcionamento.')
      setOverlapError('')
    } else if (hasOverlap(date, time, service, props.appointments)) {
      setTimeError('')
      setBusinessHoursError('')
      setOverlapError(
        'Este horário conflita com outro agendamento. O serviço selecionado tem duração de ' +
          getServiceDurationMinutes(service) +
          ' minutos.'
      )
    } else {
      setTimeError('')
      setBusinessHoursError('')
      setOverlapError('')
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
    if (new Date(date + 'T12:00:00').getDay() === 0) {
      setDateError('Aos domingos estamos fechados.')
      return
    }
    if (appointmentDateTime.getTime() <= nowSubmit.getTime()) {
      setTimeError('Não é permitido agendar atendimentos para horários anteriores à hora atual.')
      return
    }
    if (!isWithinBusinessHours(date, time)) {
      setBusinessHoursError('O agendamento deve ser dentro do horário de funcionamento.')
      return
    }
    const hasDuplicate = props.appointments.some(
      (apt) => apt.date === date && apt.time === time
    )
    if (hasDuplicate) {
      setDuplicateError('Já existe um agendamento para esta data e horário.')
      return
    }
    if (hasOverlap(date, time, service, props.appointments)) {
      setOverlapError(
        'Este horário conflita com outro agendamento. O serviço selecionado tem duração de ' +
          getServiceDurationMinutes(service) +
          ' minutos.'
      )
      return
    }
    setDateError('')
    setTimeError('')
    setDuplicateError('')
    setBusinessHoursError('')
    setOverlapError('')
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

      <div className="business-hours">
        <strong>Horário de funcionamento:</strong>
        <p>Segunda a sexta: 8h às 11:30 e 13h às 18:30</p>
        <p>Sábado: 9h às 12h</p>
        <p>Domingo: fechado</p>
      </div>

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
        <select
          value={service}
          onChange={(e) => {
            setService(e.target.value)
            setOverlapError('')
          }}
        >
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {getServiceLabel(s)}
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
            setDuplicateError('')
            setBusinessHoursError('')
            setOverlapError('')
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
            setDuplicateError('')
            setBusinessHoursError('')
            setOverlapError('')
          }}
          onBlur={handleTimeBlur}
          required
        />
        {timeError && <p className="error">{timeError}</p>}
        {businessHoursError && <p className="error">{businessHoursError}</p>}
        {duplicateError && <p className="error">{duplicateError}</p>}
        {overlapError && <p className="error">{overlapError}</p>}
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
