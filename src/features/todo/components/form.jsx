import React from 'react'

export const Form = ({handleChange, addTask, task}) => {
  return (
   <div className='flex'>
    <form className='flex gap-4' onSubmit={addTask}>
     <input className="py-1 px-12" type="text" value={task} placeholder='Ingresa una tarea' onChange={handleChange} />
     <button className='py-1 px-3 bg-green-400 rounded-xl cursor-pointer' type="submit">Añadir</button>
    </form>
   </div>
  )
}