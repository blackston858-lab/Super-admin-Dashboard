 import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Admin from './components/Admin'
import Plan from './components/Plan'
 
 const App = () => {
   return (
    <div>
      <BrowserRouter>
      
      <Routes>
       <Route path='/' element={<Admin/>}/>
       <Route path='/' element={<Plan/>}/>

      </Routes>

      </BrowserRouter>
    </div>
   )
 }
 
 export default App
 