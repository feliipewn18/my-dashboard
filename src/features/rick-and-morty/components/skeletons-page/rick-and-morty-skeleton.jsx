import { CharacterItemSkeleton } from './character-item'
import React from 'react'

export const RickAndMortySkeletonPage = () => {
  return (
   <div className='flex gap-6 flex-wrap justify-center max-h-screen overflow-y-scroll'>
        {Array.from({ length: 20 }).map((_, key) => (
            <CharacterItemSkeleton key={key}/>
        ))}
    </div>
    )
}