import React from 'react'
import { Nav } from './Nav'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path='/home' element={<p>wlcm to home</p>}/>
            <Route path='/services' element={<p>wlcm to services</p>}/>
              <Route path='/contact' element={<p>wlcm to contact   </p>}/>
              
        </Routes>
      </BrowserRouter>

    </>
  )
}
export default App