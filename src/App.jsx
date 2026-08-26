import React from 'react'
import { Route, Routes } from 'react-router'
import Layout from './layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Reserve from './pages/Reserve'
import Contact from './pages/Contact'

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Layout/>}>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/reserve' element={<Reserve/>}/>
      <Route path='/contact' element={<Contact/>}/>
      </Route>
    </Routes>
    </>
  )
}

export default App
