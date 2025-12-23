import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Doctor from './pages/Doctor'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import Myprofil from './pages/Myprofil'
import Myappointemnt from './pages/Myappointemnt'
import Appointemnt from './pages/Appointemnt'
import Navbar from './componant/Navbar'



const App = () => {
   return(
    <div className='mx-4 sm:mx-[10%]' >
       <Navbar />
      <Routes>
         <Route path='/' element={<Home />} />
         <Route path='/doctor' element={< Doctor/>}/>
        <Route path='/doctor/:speciality' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
         <Route path='/myprofil' element={<Myprofil />} />
          <Route path='/myappointemnt' element={<Myappointemnt />} />
         <Route path='/Appointemnt/:docId' element={<Appointemnt/>} />
      </Routes>
    </div>
   )
}
export default App