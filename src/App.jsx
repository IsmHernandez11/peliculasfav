import { useState } from 'react'

import './App.css'

function Pelicula({ titulo }) {
  const [esFavorita, setEsFavorita] = useState(false)

  return (
    <div
      style={{
        border: '3px solid gray',
        padding: '5px',
        margin: '10px auto',
        width: '220px',
        backgroundColor: esFavorita ? '#cbc086' : 'white',
        color: 'black',
        borderRadius: '10px',
        cursor: 'pointer'

      }}
      onClick={() => setEsFavorita(!esFavorita)}
    >
      <p>
        {titulo} {esFavorita ? '⭐' : ''}
      </p>
    </div>
  )
}

function App() {
  const [peliculas, setPeliculas] = useState(['Scary Movie', 'Spider-man', 'Sonic', 'Digimon']);
  const [nuevaPelicula, setNuevaPelicula] = useState('');

  function agregarPelicula() {
    if (nuevaPelicula.trim() === '') {
      return
    } else {
      setPeliculas([...peliculas, nuevaPelicula]);

      setNuevaTarea('');
    }
  }

  return (
    <div style={{
      backgroundColor: 'white',
      minHeight: '100vh'
    }}>
      <h1 style={{
        color: 'black'
      }}>🎬 Mis Películas Favoritas 🍿</h1>
      <div>
        <input
          type='text'
          value={nuevaPelicula}
          onChange={(e) => setNuevaPelicula(e.target.value)}
          style={{
            padding: '8px',
            backgroundColor: '#ffffff',
            color: 'black',
            border: '2px solid #0d0d0d',
            borderRadius: '8px'
          }}

        />
        <button onClick={agregarPelicula}
          style={{
            backgroundColor: '#4d0fac',
          }}>Agregar</button>
      </div>


      {peliculas.map((pelicula, indice) => {
        return <Pelicula key={indice} titulo={pelicula}
        />
      })}
      <p>!!Haz click para marcar tu pelicula favorita!! ⭐</p>
    </div>


  )
}

export default App
