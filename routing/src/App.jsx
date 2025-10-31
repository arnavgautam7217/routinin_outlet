import Home from './Home/Home'
import About from './About/About'
import Collage from './Collage/Collage'
import Collage_home from './Collage/Collage_home'
import { Routes, Route } from 'react-router-dom'
import User from './User'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='about' element={<About />} />

        <Route path='collage' element={<Collage />} />
        <Route path='collage/collagehome' element={<Collage_home />} />
      </Routes>
      
    </>
  )
}

export default App
