import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get('/api/jokes')
      .then((response) => {
        setJokes(response.data)
      })
      .catch((error) => {
        console.log('Error fetching jokes:', error)
      })
  })

  return (
    <>
    <h1>Full Stack Basics</h1>
    <p>JOKES: {jokes.length}</p>

    {jokes.map((joke, index) => (
      <div key = {joke.id}>
        <h2>{index + 1}</h2>
        <p>{joke.joke}</p>
      </div>
      

    ))}
    </>
  )
}

export default App
