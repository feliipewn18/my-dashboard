import { Search } from 'lucide-react'
import React from 'react'

export const FilterCharacters = ({ search, setSearch, setPage }) => {
  return (
    <div className='bg-white/5 rounded-lg px-6 py-2 flex gap-3'>
        <Search/>
        <input value={search} onChange={(e) => {setSearch(e.target.value); setPage(1);}} type='text' placeholder='Search a Character' className='flex-1 focus:outline-none'/>
    </div>
  )
}