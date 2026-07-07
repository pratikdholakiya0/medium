import React, { useState } from 'react'
import Navbar from '../component/util/Navbar'
import hero from '../assets/hero.webp'
import Button from '../component/util/Button'
import Register from '../component/util/Register'
import Login from '../component/util/Login'
import { useNavigate } from 'react-router-dom'
import EmailRegister from '../component/util/EmailRegister'
import EmailLogin from '../component/util/EmailLogin'


const Home = () => {
  const [register, setRegister] = useState(false);
  const [login, setLogin] = useState(false);
  const [emailRegister, setEmailRegister] = useState(false);
  const [emailLogin, setEmailLogin] = useState(false);

  const navigator = useNavigate();
  const [isLogin, setIsLogin] = useState(false);

  const handleClickRegister=()=>{
    if(isLogin) navigator('/feed');

    if(login) setLogin(!login)
    if(register) setRegister(!register)
    if(emailLogin) setEmailLogin(!emailLogin)
    setRegister(!register);
  }
  
  const handleClickLogin=()=>{
    if(isLogin) navigator('/feed');
    
    if(register) setRegister(!register)
    if(emailRegister) setEmailRegister(!emailRegister)
    if(emailLogin) setEmailLogin(!emailLogin)
    setLogin(!login);
  }

  const handleClickEmail=()=>{
  
    if(register) setRegister(!register)
    if(login) setRegister(!login)
    if(emailLogin) setEmailLogin(!emailLogin)
    setEmailRegister(!emailRegister);
  }

  const handleClickEmailLogin=()=>{
  
    if(register) setRegister(!register)
    if(login) setLogin(!login)
    if(emailRegister) setEmailRegister(!emailRegister);
    setEmailLogin(!emailLogin);
  }

  return (
    <div className="min-h-screen flex flex-col">
      {
        emailLogin && <EmailLogin handleClick={handleClickEmailLogin} login={handleClickLogin} register={handleClickRegister}/>
      }
      {
        emailRegister && <EmailRegister handleClick={handleClickEmail} login={handleClickLogin} register={handleClickRegister}/>
      }
      {
        register && <Register handleClick={handleClickRegister} emailRegister={handleClickEmail} login={handleClickLogin}/>
      }
      {
        login && <Login register={handleClickRegister} login={handleClickEmailLogin} handleClick={handleClickLogin} />
      }
      <Navbar login={handleClickLogin} register={handleClickRegister}/>
      <div className='w-full border-b pt-9 flex flex-1 items-center justify-between bg-[#F7F4ED]'>
        <div className='flex flex-col justify-center items-start p-28 gap-8 max-lg:p-10'>
          <h1 className='text-8xl max-md:text-7xl'> Human <br /> stories & ideas</h1>
          <p className='text-2xl'>A place to read, write, and deepen your understanding</p>

          <Button onClick={handleClickRegister} text="Start Reading"/>
        </div>
        <img className='w-full max-w-md max-lg:hidden' src={hero} alt="hero" />
      </div>
      <div className='w-full bg-[#F7F4ED]'>
        <div className='max-w-7xl mx-auto flex justify-center gap-8 items-center max-lg:items-start'>    
          <a className='text-sm font-medium text-gray-800 py-7' href='#s'>About</a>
          <a className='text-sm font-medium text-gray-800 py-7' href='#s'>Help</a>
          <a className='text-sm font-medium text-gray-800 py-7 max-lg:hidden' href='#s'>Status</a>
          <a className='text-sm font-medium text-gray-800 py-7 max-lg:hidden' href='#s'>Careers</a>
          <a className='text-sm font-medium text-gray-800 py-7 max-lg:hidden' href='#s'>Press</a>
          <a className='text-sm font-medium text-gray-800 py-7 max-lg:hidden' href='#s'>Blog</a>
          <a className='text-sm font-medium text-gray-800 py-7 max-lg:hidden' href='#s'>Store</a>
          <a className='text-sm font-medium text-gray-800 py-7' href='#s'>Privacy</a>
          <a className='text-sm font-medium text-gray-800 py-7 max-lg:hidden' href='#s'>Rules</a>
          <a className='text-sm font-medium text-gray-800 py-7' href='#s'>Terms</a>
          <a className='text-sm font-medium text-gray-800 py-7 max-lg:hidden' href='#s'>Text to speech</a>
        </div>
      </div>
    </div>
  )
}

export default Home