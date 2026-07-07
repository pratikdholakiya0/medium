import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Register from './component/util/Register'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/post' element={<Register/>}/>
    </Routes>
  )
}

export default App
