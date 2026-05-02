import { Book, Cloud, Gamepad, House, List, Search } from 'lucide-react';
import { UserSection } from './user-section';
import { Link } from 'react-router';

export const Sidebar = () => {

  return (
    <aside className='lg:min-h-screen lg:w-75 bg-black-95 backdrop-blur-xl bg-black/95 text-amber-50 border-white/10 border-b lg:border-r lg:border-b-0'>
        <div className='flex h-full flex-col px-5 py-6 lg:px-6 max-h-screen'>
            
            <div className=''>
                <UserSection/>
            </div>
            <div className='mt-8'>

        <h2 className='px-3 text-cs font-medium uppercase text-gray-500'>
            Navigation
        </h2>

        <nav className='mt-4 space-y-2 gap-4 flex lg:flex-col'>

            <Link className='flex gap-4 items-center text-gray-400 transition-transform duration-300 hover:translate-x-2 hover:text-white' to="/">
            <House /> Home
            </Link>

            <Link className='flex gap-4 items-center text-gray-400 transition-transform duration-300 hover:translate-x-2 hover:text-white' to="about-me">
             <Search /> About Me
            </Link>

            <Link className='flex gap-4 items-center text-gray-400 transition-transform duration-300 hover:translate-x-2 hover:text-white'  to="todo">
             <List /> Todo App
            </Link>

            <Link className='flex gap-4 items-center text-gray-400 transition-transform duration-300 hover:translate-x-2 hover:text-white' to="zustand-example">
             <Cloud />Zustand Example
            </Link>

            <Link className='flex gap-4 items-center text-gray-400 transition-transform duration-300 hover:translate-x-2 hover:text-white' to="rick-and-morty">
             <Book />Rick and Morty
            </Link>

            <Link className='flex gap-4 items-center text-gray-400 transition-transform duration-300 hover:translate-x-2 hover:text-white' to="poke-api">
            <Gamepad />Poke Api
            </Link>

        </nav>
            </div>

        </div>


    </aside>
  )
}
