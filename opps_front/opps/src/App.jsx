import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from '../components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Login from '../components/Login/Login'
import Home from '../components/Home/Home'
import AddStudent from '../components/AddStudent/AddStudent'
import UpdateStudent from '../components/UpdateStudent/UpdateStudent'
import DeleteStudent from '../components/DeleteStudent/DeleteStudent'
import ViewDepartment from '../components/ViewDepartment/ViewDepartment'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Login/>}> </Route>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/add' element={<AddStudent/>}></Route>
        <Route path='/update' element={<UpdateStudent/>}></Route>
        <Route path='/delete' element={<DeleteStudent/>}></Route>
        <Route path='/view/department' element={<ViewDepartment/>}></Route>
      </Routes>
      
    </>
  )
}

export default App
