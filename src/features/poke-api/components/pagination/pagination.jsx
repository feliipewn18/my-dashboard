import React from 'react'
import { UseGetPokemon } from '../../hooks/use-get-pokemon'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export const Pagination = ({page, setPage, next, prev}) => {

  const handlePrev = ( ) => {
    setPage(page - 1)
  }
  const handleNext = ( ) => {
    setPage(page + 1)
  }

  return (
    <div className='flex gap-4 justify-center items-center'>

        <button onClick={handlePrev} disabled={!prev} className={`bg-slate-800/50 p-2 text-white rounded-lg cursor-pointer ${!prev && "opacity-50 cursor-not-allowed"}`}>
          <ChevronLeft/>
        </button>

        <p>
            {page}
        </p>
        
        <button onClick={handleNext} disabled={!next} className={`bg-slate-800/50 p-2 text-white rounded-lg cursor-pointer ${!next && "opacity-50 cursor-not-allowed"}`}>
          <ChevronRight/>
        </button>

    </div>
  )
};