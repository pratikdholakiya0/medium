import React from 'react'
import ImageButton from './ImageButton'

const Register = ({handleClick, login, emailRegister}) => {
  return (
    <div className='w-full h-screen flex justify-center items-center px-20 fixed bg-black/35'>
        <div className='max-w-2xl p-20 gap-4 mx-auto bg-white flex flex-col justify-center items-center rounded-sm relative'>
            <button
                    onClick ={handleClick}
                    className="absolute right-6 top-6 text-gray-500 transition hover:text-black"
                >
                    <i className="fa-solid fa-x text-xl"></i>
                </button>
            <h1 className='text-2xl'>Join Medium.</h1>
            <ImageButton image="fa-brands fa-google" text="Sign in with Google"/>
            <ImageButton image="fa-brands fa-facebook" text="Sign in with Facebook"/>
            <ImageButton handleClick={emailRegister} image="fa-regular fa-envelope" text="Sign in with email"/>
            <div><input type='checkbox'/> Remember me for faster sign in</div>
            <div>Already have an account?<a className='underline' onClick={login} href='#s'>Sign in</a></div>
            <p className='text-sm text-gray-600'>By clicking "Sign in", you accept Medium's Terms of Service and Privacy Policy.</p>
        </div>
    </div>
  )
}

export default Register