import React from 'react'

const ImageButton = ({image, text, handleClick}) => {
  return (
    <button className='min-w-3xs rounded-full border px-5 py-2 flex items-center justify-center gap-5' onClick={handleClick}>
        <i className={image}/>
        {text}
    </button>
  )
}

export default ImageButton