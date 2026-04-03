import { useState } from "react"
import { TaskList } from "./TaskList"

export const TodoApp = () => {
    const [newTask, setNewTask] = useState<string>("")
    const [taskList, setTaskList] = useState<string[]>([])


    const handleAddTask = () => {
        // Si es vacio no hace nada
        if (newTask.trim() === "") return

        // Spread opperator obtenemos las anteriores y agregamos la nueva
        setTaskList((previousTask) => [...previousTask, newTask])
        console.log("Agregando tarea: ", newTask)
        console.log("Lista de tareas: ", taskList)
        setNewTask("")
    }

    const handleDeleteTask = (index: number) => {
        setTaskList(taskList.filter((_, i) => i !== index))
    } 

    return (
        <div>
            <h1>Todo List</h1>
            <div className="flex">
                <input 
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                />
                <button
                    onClick={handleAddTask}>
                    Nueva tarea
                </button>
            </div>
            <TaskList taskList={taskList} deleteTask={handleDeleteTask}></TaskList>
        </div>
    )
}
