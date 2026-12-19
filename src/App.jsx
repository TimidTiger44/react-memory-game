import { useEffect, useState } from 'react'
import { Card } from './components/Card.jsx';
import { getPokemonInfo } from './data/pokemon.js';
import { shuffleCards } from './utilities/shuffle.js';
const pokemon = ['gyarados', 'dragonite', 'lugia', 'alakazam'];

import './App.css'

function App() {
  const [cardsFlipped, setCardsFlipped] = useState(0);
  const [lowScore, setLowScore] = useState(100);

  const [pokemonInfo, setPokemonInfo] = useState([]);

  function onClick() {
    return
  }

  useEffect(() => {
    async function loadPokemon() {
      const cards = [];
      // React expects the effect callback to return either nothing or a cleanup function, not a Promise.
      // that's why you define and invoke a separate asynchronous function inside the effect
      for (const name of pokemon) {
        const info = await getPokemonInfo(name);

        cards.push({
          ...info,
        cardId: crypto.randomUUID()
      });
        // need two iterations so that duplicate cards are generated. 
        // each card will have the same class but unique cardIds
        cards.push({
          ...info,
        cardId: crypto.randomUUID()
      });
      }

      setPokemonInfo(shuffleCards(cards));

    }

    loadPokemon();
    // at this point, you've only defined the function, not called it
  }, []);


  return (
    <div className='board'>
      <div className='card-display'>
        {pokemonInfo.map(pokemon =>( 
          <Card 
            key={pokemon.cardId}
            cardId={pokemon.cardId}
            pokemonId={pokemon.id}
            name={pokemon.name}
            url={pokemon.image}
            type={pokemon.type}
            ability={pokemon.ability}
            onClick={onClick}
          />
          ))
        }
      </div>
    </div>
  )

}

export default App
