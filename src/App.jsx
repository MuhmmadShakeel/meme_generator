import react from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './Components/Home'
import Edit from './Components/Edit'
 function App() {
  return (
    <>
      <div>
        <Routes>
                  <Route path="/" element={<Home/>}/>
                  <Route path="/edit" element={<Edit/>}/>
        </Routes>
        </div>
    </>
  )
}

export default App
