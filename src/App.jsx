import { useEffect, useState } from 'react'
import { Card } from './components/Card.jsx';
import { getPokemonInfo } from './data/pokemon.js';

import './App.css'

function App() {
  const [cardsFlipped, setCardsFlipped] = useState(0);
  const [lowScore, setLowScore] = useState(100);

  const [pokemonInfo, setPokemonInfo] = useState(null);

  useEffect(() => {
    async function loadPokemon() {
      // React expects the effect callback to return either nothing or a cleanup function, not a Promise.
      // that's why you define and invoke a separate asynchronous function inside the effect
      const info = await getPokemonInfo('blastoise')

      setPokemonInfo(info);

    }

    loadPokemon();
    // at this point, you've only defined the function, not called it
  }, []);


  return (
    <div className='board'>
      <div className='card-display'>
        {pokemonInfo && (
          <Card 
            name={pokemonInfo.name}
            url={pokemonInfo.image}
            type={pokemonInfo.type}
            ability={pokemonInfo.ability}
          />
        )}
      </div>
    </div>
  )

}

export default App
