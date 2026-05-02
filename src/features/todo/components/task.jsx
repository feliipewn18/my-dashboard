import React, {useState } from 'react'

export const Task = ({ task, deleteTask }) => {

    const [completed, setCompleted] = useState(false)
  return (
    <div className="flex flex-wrap w-full max-w-105 bg-black/70 rounded-lg p-4 gap-4 justify-between">
    <h2 className='text-center'>{task.task}</h2>

    <div className='flex gap-6 justify-center'> 

    <div className={`transition-all duration-300 cursor-pointer ${!completed ? 'text-green-600 hover:text-green-400' : 'text-gray-400 hover:text-red-500'}`} id='complete' onClick={() => setCompleted(!completed)}>{completed?'No completed' : 'Completed'}</div>
    <div className='text-gray-400 transition-colors duration-300 hover:text-red-500 cursor-pointer' onClick={() => deleteTask(task.id)} id='delete'>Eliminar</div>

    </div>

    </div>
  )
}