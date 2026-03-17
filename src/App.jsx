import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import BookAppointMent from './pages/BookAppointMent'
import AddUser from './pages/AddUser'
import Layout from './layot/Layout'
import GetUser from './pages/GetUser'
import GetAppointment from './pages/GetAppointment'
import MyPriscription from './pages/MyPriscription'
import MyReport from './pages/MyReport'
import AddPrescription from './pages/AddPrescription'
import Queue from './pages/Queue'
import TvDisplay from './pages/TvDisplay'
import AddReport from './pages/AddReport'

function App() {
  const token=localStorage.getItem('token')
  const role=localStorage.getItem('role')
  return (
    <>
      <BrowserRouter>
      <Layout/>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/signup" element={<AddUser/>} />
        <Route  path='/queue' element={ token? <Queue/> : <Navigate to='/'/>} />
        <Route  path='/display' element={ token? <TvDisplay/> : <Navigate to='/'/>} />
        <Route  path='/dashboard' element={ token? <Dashboard/> : <Navigate to='/'/>} />
        <Route path='/appointments' element={token? <BookAppointMent/>:<Navigate to="/"/>}/>
        <Route path='/myAppointmnets' element={token? <GetAppointment/>:<Navigate to="/"/>}/>
        <Route path='/priscription' element={token? <MyPriscription/>:<Navigate to="/"/> }/>
        <Route path='/add/prescription' element={token? <AddPrescription/>:<Navigate to="/"/>}/>
        <Route path='/add/report' element={token? <AddReport/>:<Navigate to="/"/>}/>
        <Route path='/reports' element={token? <MyReport/>:<Navigate to='/'/>}/>
        <Route path="/admin/user" element={token? <AddUser/>:<Navigate to='/'/>}/>
        <Route path='/user' element={token? <GetUser/>:<Navigate to='/'/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
