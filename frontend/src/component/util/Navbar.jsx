import React from 'react'
import Button from './Button'
import '../../index.css'

const Navbar = ({login, register}) => {
  return (
    <nav className='h-20 border-b border-gray-800 bg-[#F7F4ED]'>
        <div className='h-full max-w-7xl mx-auto max-sm:px-10 flex items-center justify-between'>
            <h1 className='text-4xl font-medium'>Medium</h1>
            <div className='flex items-center gap-8'>
                <a className="font-medium text-sm max-md:hidden" href="#story">Our story</a>
                <a className="font-medium text-sm max-md:hidden" href="#member">Membership</a>
                <a className="font-medium text-sm max-md:hidden" href="#write">Write</a>
                <button className="font-medium text-sm max-md:hidden"  onClick={login}>Sign in</button>
                <Button onClick={register} text="Get started"/>
            </div>
        </div>
    </nav>
  )
}

export default Navbar