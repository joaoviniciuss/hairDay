import { useState } from 'react'
import './AppointmentForm.css'

interface Props {
  onAdd: (nome: string, servico: string, data: string, horario: string, observacoes: string) => void
}

export function AppointmentForm(props: Props) {
  const [nome, setNome] = useState('')
  const [servico, setServico] = useState('Corte de cabelo')
  const [data, setData] = useState('')
  const [horario, setHorario] = useState('')
  const [observacoes, setObservacoes] = useState('')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    props.onAdd(nome, servico, data, horario, observacoes)
    // limpar os campos depois de enviar
    setNome('')
    setServico('Corte de cabelo')
    setData('')
    setHorario('')
    setObservacoes('')
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h2>Novo agendamento</h2>

      <div>
        <label>Nome do cliente</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Serviço</label>
        <select value={servico} onChange={(e) => setServico(e.target.value)}>
          <option value="Corte de cabelo">Corte de cabelo</option>
          <option value="Barba">Barba</option>
          <option value="Corte + Barba">Corte + Barba</option>
          <option value="Coloração">Coloração</option>
          <option value="Hidratação">Hidratação</option>
          <option value="Escova">Escova</option>
          <option value="Outro">Outro</option>
        </select>
      </div>

      <div>
        <label>Data</label>
        <input
          type="date"
          value={data}
          onChange={(e) => setData(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Horário</label>
        <input
          type="time"
          value={horario}
          onChange={(e) => setHorario(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Observações (opcional)</label>
        <textarea
          value={observacoes}
          onChange={(e) => setObservacoes(e.target.value)}
        />
      </div>

      <button type="submit">Agendar</button>
    </form>
  )
}
