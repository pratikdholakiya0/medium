import React, { useEffect, useState } from 'react'
import Mail from '../../assets/postemail.png'
import Button from './Button'
import AuthApi from '../../services/AuthApi'
import { useAuth } from '../../context/AuthContext'

const EmailRegister = ({onClick, login, register}) => {
    const { setAccessToken, refresh } = useAuth();

    const [user, setUser] = useState({
        name: '',
        email: '',
        password: '',
        rememberMe: false
    });

    const handleChange=(e)=>{
        const {name, value, type, checked} = e.target;

        setUser({
            ...user,
            [name]: type === "checkbox" ? checked : value
        });
    }

    const registerUser = async (e)=>{
        e.preventDefault();

        try {          
            const res = await AuthApi.register(user);
            const data = await res.json();

            setAccessToken(data.token);            
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(()=>{
        refresh();
    });
  return (    
    <div className='w-full h-screen flex justify-center items-center px-20 fixed bg-black/35'>
        <form method='post' onSubmit={registerUser}  className='max-w-2xl p-12 gap-6 mx-auto bg-white flex flex-col justify-center items-center rounded-sm relative'>
            <button
                    type='button'
                    onClick={onClick}
                    className="absolute right-6 top-6 text-gray-500 transition hover:text-black"
                >
                    <i className="fa-solid fa-x text-xl"></i>
                </button>
            <img className='w-1/8' src={Mail} alt='post'/>
            <h1 className='text-2xl'>Sign up with email</h1>

            <div className='flex flex-col gap-2 justify-center'>
                <label htmlFor="name"  className='text-sm'>Your Full name</label>
                <input id='name' className='bg-gray-100 min-w-sm px-4 py-2 rounded-sm' 
                    type='text' 
                    placeholder='Enter your full name' 
                    name='name' 
                    value={user.name}
                    onChange={handleChange}
                    required/>
            </div>
            <div className='flex flex-col gap-2 justify-center'>
                <label htmlFor="email" className='text-sm'>Your Email</label>
                <input id='email' className='bg-gray-100 min-w-sm px-4 py-2 rounded-sm' 
                    type='email' 
                    placeholder='Enter your email address' 
                    name='email' 
                    value={user.email}
                    onChange={handleChange}
                    required/>
            </div>
            <div className='flex flex-col gap-2 justify-center'>
                <label htmlFor="password" className='text-sm'>Your Password</label>
                <input id='password' className='bg-gray-100 min-w-sm px-4 py-2 rounded-sm' 
                    type='password' 
                    placeholder='Enter your password' 
                    name='password' 
                    value={user.password}
                    onChange={handleChange}
                    required/>
            </div>
            <div className='flex gap-2'>
                <input 
                    type='checkbox' 
                    name='rememberMe'
                    checked={user.rememberMe}
                    onChange={handleChange}/>
                <span>Remember me for faster sign in</span>
            </div>
            <Button type='submit' text="Create Account"/>            
            <div className='flex gap-2'>
                <span>Already have an account?</span>
                <button type='button' onClick={login}> Sign in</button>
            </div>
            <p className='text-sm text-gray-600'>By clicking "Sign in", you accept Medium's Terms of Service and Privacy Policy.</p>
        </form>
    </div>
  )
}

export default EmailRegister