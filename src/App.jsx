import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import HeaderComponent from './Component/HeaderComponent'
import FooterComponent from './Component/FooterComponent'
import {BrowserRouter,Route,Link, Routes} from "react-router-dom"
import ListEmployeeComponent from './Component/ListEmployeeComponent'
import EmployeeComponent from './Component/EmployeeComponent'

function App() {
  

  return (
    <>
        <BrowserRouter>
            <HeaderComponent/>
            <Routes>
                // http://localhost:3000
                <Route path='/' element={<ListEmployeeComponent/>}/>

                // http://localhost:3000/employees
                <Route path='/employees' element={<ListEmployeeComponent/>}></Route>

                // http://localhost:3000/add-employee
                <Route path='add-employee' element={<EmployeeComponent/>}/>

                // http://localhost:3000/update-employee
                <Route path='update-employee/:id' element={<EmployeeComponent/>}/>

            </Routes>
            <FooterComponent/>
        </BrowserRouter>
       

  
    
      
    </>
  )
}

export default App
