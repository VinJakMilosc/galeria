import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const zdjecia = [
     {id: 0, alt: "Mak", filename: "obraz1.jpg", category:1, downloads: 35},
    {id: 1, alt:"Bukiet", filename: "obraz2.jpg", category: 1, downloads: 43},
    {id: 2, alt:"Dalmatyńczyk", filename: "obraz3.jpg", category:2, downloads: 2},
    {id: 3, alt:"Świnka morska", filename: "obraz4.jpg", category:2, downloads: 53},
    {id: 4, alt:"Rotwailer", filename: "obraz5.jpg", category:2, downloads: 43},
    {id: 5, alt:"Audi", filename: "obraz6.jpg", category:3, downloads: 11},
    {id: 6, alt:"kotki", filename: "obraz7.jpg", category:2, downloads: 22},
    {id: 7, alt:"Róża", filename: "obraz8.jpg", category:1, downloads: 33},
    {id: 8, alt:"Świnka morska", filename: "obraz9.jpg", category:2, downloads: 123},
    {id: 9, alt:"Foksterier", filename: "obraz10.jpg", category:2, downloads: 22},
    {id: 10, alt:"Szczeniak", filename: "obraz11.jpg", category:2, downloads: 12},
    {id: 11, alt:"Garbus", filename: "obraz12.jpg", category:3, downloads: 321}
  ]
  return (
    <>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
      <h1>Kategorie zdjęć</h1>
      <label htmlFor="kwiaty">Kwaity</label>
      <input type="checkbox" name="Kwiaty" id="kwaity" />
      <label htmlFor="zwierzeta">Zwierzęta</label>
      <input type="checkbox" name="zwierzeta" id="zwierzeta" />
      <label htmlFor="samochody">Samochody</label>
      <input type="checkbox" name="samochody" id="samochody" /><br />

        <div className='flex'>
            <div>
              <img src="obraz10.jpg" alt="10" />
            </div>

            <h4>Ilość pobrań: </h4>
            <input className='pobierz' type="button" value="Pobierz" />
            <div>
              <img src="obraz9.jpg" alt="9" />
            </div>

            <h4>Ilość pobrań: </h4>
            <input className='pobierz' type="button" value="Pobierz" />
            <div>
              <img src="obraz7.jpg" alt="7" />
            </div>

            <h4>Ilość pobrań: </h4>
            <input className='pobierz' type="button" value="Pobierz" />
            <div>
              <img src="obraz11.jpg" alt="11" />
            </div>

            <h4>Ilość pobrań: </h4>
            <input className='pobierz' type="button" value="Pobierz" />
            <div>
              <img src="obraz5.jpg" alt="5" />
            </div>

            <h4>Ilość pobrań: </h4>
            <input className='pobierz' type="button" value="Pobierz" />
            <div>
              <img src="obraz3.jpg" alt="3" />
            </div>

            <h4>Ilość pobrań: </h4>
            <input className='pobierz' type="button" value="Pobierz" />
            <div>
              <img src="obraz4.jpg" alt="4" />
            </div>

            <h4>Ilość pobrań: </h4>
            <input className='pobierz' type="button" value="Pobierz" />
      </div>
      
    </>
  )
}

export default App
