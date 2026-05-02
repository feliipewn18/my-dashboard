import { useState } from "react"
import { Task } from "../components/task"
import { Form } from "../components/form"

export function TodoAppPage() {

  const [ task, setTask ] = useState('')
   const [ tasks, setTasks ] = useState([])

   const handleChange = event => {
     setTask(event.target.value)
   }

   const addTask = event => {
    event.preventDefault();
    if(task.trim() === '') {
      alert("Añade una tarea!")
      return;
    }

    const newTask = {
      id: Date.now(),
      task:task,
      completed: false
    }

    const AllTasks = [newTask, ...tasks]
    setTasks(AllTasks)
    setTask('')
  }

  const deleteTask = id => { 
    const uploadedTasks = tasks.filter( task => {
      return task.id !== id
    })
    setTasks(uploadedTasks)
  }

  return (

    <div className="flex flex-col gap-2 p-5 rounded-2xl justify-center items-center flex-wrap">
    <h1 className="">TO DO LIST</h1>

    <div className="flex flex-col flex-wrap justify-center items-center p-4 gap-3 w-full">

    <Form className="w-full bg-amber-50" handleChange={handleChange}
    addTask={addTask}
    task={task}
     />
     {tasks.length>1 && (
      <button className="text-gray-400 transition-colors duration-300 hover:text-red-500 cursor-pointer" onClick={() => setTasks([])}>Clear all tasks</button>
     )}
    {tasks.map ( task => (
      
      <Task key={task.id}
      id={task.id}
      task = {task}
      deleteTask={deleteTask}/>
    ))}
    </div>

    </div>

  )
}