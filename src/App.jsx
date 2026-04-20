 import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Admin from './components/Admin'
 
 const App = () => {
   return (
    <div>
      <BrowserRouter>
      
      <Routes>
       <Route path='/' element={<Admin/>}/>
      </Routes>

      </BrowserRouter>
    </div>
   )
 }
 
 export default App
 