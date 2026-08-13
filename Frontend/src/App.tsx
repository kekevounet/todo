<<<<<<< HEAD
import { Route, Routes } from "react-router-dom";
import Todo from "./presentation/components/Todo";

export default function App()
{
  return(
    <Routes>
      <Route path="/" element={<Todo />} />
    </Routes>
  )
}
=======
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { ToastContainer, toast } from "react-toastify";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 className='text-red-500'>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <button onClick={() => toast.success("Succès !")}>Toast</button>
      <ToastContainer />
    </>
  )
}

export default App
>>>>>>> 5f687a8 (backend mis a jour)
