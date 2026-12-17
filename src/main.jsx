import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { getPokemonInfo } from "./data/pokemon.js";

const pokemonInfo = await getPokemonInfo("charizard");

console.log(pokemonInfo);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
