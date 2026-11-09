import React from 'react'

const Button = (props) => {
  return (
    <div>
        <button className='bg-orange-700 py-5 px-10 rounded-2xl'>
            {props.text}
        </button>
    </div>
  )
}

export default Button