import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { getPokemonInfo } from "./data/pokemon.js";
import {getAllPokemonNames} from './data/allPokemon.js';
import {getAllPokemonTypes} from './data/types.js';

const allPokemonNames = await getAllPokemonNames();
console.log(allPokemonNames);

const allPokemonTypes = await getAllPokemonTypes();
console.log(allPokemonTypes);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
