import { useState } from 'react'
import RegistrationForm from '../pages/RigrestarionForm';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes, Route, Link } from "react-router-dom"; 
import './App.css'
import BlogPost from '../pages/BlogPost'
import BlogList from '../pages/BlogList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* -------------------- Router Section -------------------- */}
      <div>
        <nav>
          <Link to="/">Home</Link> |{" "}
        
        </nav>

        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogPost />} />
        </Routes>
      </div>
      
     <div>
      <h1>Welcome to My App</h1>
      {/* Call the RegistrationForm component */}
      <RegistrationForm />
    </div>
      
    </>
  )
}

export default App
