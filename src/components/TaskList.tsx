import { Task } from "./Task"

// Tipando las props para que cumplan el contrato
// En caso de que mande unas props que no cumlan salta el error
type TaskListProps = {
    taskList: string[]
    deleteTask: (index:number) => void
}

export const TaskList = ({taskList, deleteTask}: TaskListProps) => {
  return (
    <div className="taskList">
        {
          /* CORRECCIÓN: Usamos paréntesis en lugar de llaves después de (task, index) => */
          taskList.map((task, index) => (
            <Task 
                key={index} 
                task={task} 
               /* CORRECCIÓN: Pasamos una función de flecha para que no se ejecute sola */
                deleteTask={() => deleteTask(index)} 
            />
          ))
        }
    </div>
  )
}