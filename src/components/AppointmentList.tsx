import type { Appointment } from '../types/appointment'
import './AppointmentList.css'

interface Props {
  lista: Appointment[]
  onRemove: (id: string) => void
}

export function AppointmentList(props: Props) {
  const lista = props.lista
  const onRemove = props.onRemove

  if (lista.length === 0) {
    return (
      <div className="lista-vazia">
        <p>Nenhum agendamento ainda.</p>
      </div>
    )
  }

  return (
    <div className="lista">
      <h2>Agendamentos</h2>
      <ul>
        {lista.map((item) => {
          // formatar data de yyyy-mm-dd para dd/mm/yyyy
          const partesData = item.date.split('-')
          const dataFormatada = partesData[2] + '/' + partesData[1] + '/' + partesData[0]

          return (
            <li key={item.id} className="item-lista">
              <div>
                <strong>{item.clientName}</strong>
                <p>{item.service}</p>
                <p>
                  {dataFormatada} às {item.time}
                </p>
                {item.notes && <p className="observacoes">{item.notes}</p>}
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
