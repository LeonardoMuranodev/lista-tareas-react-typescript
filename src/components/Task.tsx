// Esto simplemente es un tipo que es como un contrato que queremos que se cumpla al pasar las props al componente
type TareaProps = {
  task: string,
  deleteTask: () => void
}

export const Task = ({task, deleteTask}: TareaProps) => {
  return (
    <div className="task">
      <span>{task}</span>
      <button onClick={deleteTask}>Borrar Tarea</button>
    </div>
  )
}