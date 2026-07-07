import React from 'react'
import '../../index.css'

const Button = ({ text, onClick, type='button' }) => {
  return (
    <button type={type} onClick={onClick} className='px-5 py-2 bg-black text-white rounded-full'>
        {text}
    </button>
  )
}

export default Button