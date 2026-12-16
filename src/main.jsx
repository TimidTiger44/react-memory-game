import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { getGifInfo } from './api/giphy.js';

const pokemon = [
  'pikachu',
  'charmander',
  'squirtle'
]

getGifInfo(pokemon)
    .then(data => console.log(data))
    .catch(error => console.error(error));



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
