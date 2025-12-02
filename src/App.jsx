import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Greeting from './compounds/Greeting'

function App() {
 

  return (
    <>

      <div className='p-5'>

        <h1 className='text-3xl text-red-500'>hello world</h1>
        <Greeting name = "Haris" age = "15" />
      </div>

    </>
  )
}

export default App
