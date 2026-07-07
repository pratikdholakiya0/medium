import React from 'react'
import ImageButton from './ImageButton'

const Login = ({handleClick, register, login}) => {
  return (
    <div className='w-full h-screen flex justify-center items-center fixed p-20 bg-black/35'>
        <div className='max-w-2xl p-16 gap-4 mx-auto bg-white flex flex-col justify-center items-center relative'>
            <button
                    onClick={handleClick}
                    className="absolute right-6 top-6 text-gray-500 transition hover:text-black "
                >
                    <i className="fa-solid fa-x text-xl"></i>
                </button>
            <h1 className='text-2xl'>Welcome Back.</h1>
            <ImageButton image="fa-brands fa-google" text="Sign in with Google"/>
            <ImageButton image="fa-brands fa-facebook" text="Sign in with Facebook"/>
            <ImageButton image="fa-brands fa-apple" text="Sign in with Apple"/>
            <ImageButton image="fa-brands fa-x-twitter" text="Sign in with X"/>
            <ImageButton handleClick={login} image="fa-regular fa-envelope" text="Sign in with email"/>
            <div><input type='checkbox'/> Remember me for faster sign in</div>
            <div>No account? <a className='underline' onClick={register} href='#s'>Create one</a></div>
            <h1>Forgot email or trouble signing in? <a className='underline' href='#S'>Get help</a>.</h1>
            <p className='text-sm text-gray-600'>By clicking "Sign in", you accept Medium's Terms of Service and Privacy Policy.</p>
        </div>
    </div>
  )
}

export default Login