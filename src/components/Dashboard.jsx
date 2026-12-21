import React from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div className='h-screen grid md:grid-rows-12 grid-rows-12'>
        <Navbar/>
        <div className='md:row-span-11 row-span-11 grid md:grid-cols-12'>
            <Sidebar/>
            <div className='md:col-span-10'>
              <Outlet/>
            </div>
        </div>
        
    </div>
  )
}

export default Dashboard
