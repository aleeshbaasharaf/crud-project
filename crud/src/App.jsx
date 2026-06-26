import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TopBar from './components/TopBar'
import DataTable from './components/DataTable'
import AddFrom from './components/AddFrom'
import { Route, Routes, UNSAFE_DataRouterStateContext } from 'react-router-dom'
import EditForm from './components/EditForm'

function App() {
  const [count, setCount] = useState(0)
 
  return (
    <>
    <TopBar></TopBar>
   
    <Routes>
      <Route path ='/' element={<DataTable></DataTable>}></Route>
      </Routes>
      <Routes>
        <Route path ='/register'  element={<AddFrom></AddFrom>}></Route>
      </Routes>
      <Routes>
        <Route path = '/Edit/:id' element={<EditForm></EditForm>}></Route>
      </Routes>
    </>
  )
}

export default App
