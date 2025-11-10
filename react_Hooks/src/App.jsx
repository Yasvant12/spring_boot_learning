import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='flex   justify-between bg-amber-200 p-6   gap-4'>
      <div>Hello World</div>
      <div className='flex   justify-center   gap-4'>
        <div>Home</div>
        <div>About</div>
      </div>
    </div>
    <Home/>
    </>
  )
}

export default App
