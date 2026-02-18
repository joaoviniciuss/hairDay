import type { Appointment } from '../types/appointment'
import './AppointmentList.css'

interface Props {
  list: Appointment[]
  onRemove: (id: string) => void
}

export function AppointmentList(props: Props) {
  const list = props.list
  const onRemove = props.onRemove

  if (list.length === 0) {
    return (
      <div className="list-empty">
        <p>Nenhum agendamento ainda.</p>
      </div>
    )
  }

  return (
    <div className="list">
      <h2>Agendamentos</h2>
      <ul>
        {list.map((item) => {
          const dateParts = item.date.split('-')
          const formattedDate = dateParts[2] + '/' + dateParts[1] + '/' + dateParts[0]

          return (
            <li key={item.id} className="list-item">
              <div>
                <strong>{item.clientName}</strong>
                <p>{item.service}</p>
                <p>
                  {formattedDate} às {item.time}
                </p>
                {item.notes && <p className="notes">{item.notes}</p>}
              </div>
              <button type="button" onClick={() => onRemove(item.id)}>
                Remover
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
