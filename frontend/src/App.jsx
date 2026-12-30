import { useEffect, useState } from 'react'
import { Card } from './components/Card.jsx';
import { VictoryModal } from './components/VictoryModal.jsx';
import {GameSetup} from './components/GameSetup.jsx';
import { getPokemonInfo } from './data/pokemon.js';
import { shuffleCards } from './utilities/shuffle.js';
import { randomPokemonNameSelector } from './utilities/randomPokemonSelection.js';

import './App.css'

function App() {
  const [cardsFlipped, setCardsFlipped] = useState([]);
  const [lowScore, setLowScore] = useState(100);
  const [flips, setFlips] = useState(0);
  // number of flipped cards. total flips is the user's score once the game is won
  const [pokemon, setPokemon] = useState([]);
  // array of pokemon names to be used by the getPokemonInfo function to get API info for each pokemon
  const [pokemonInfo, setPokemonInfo] = useState([]);
  // contains information actually needed by the game
  const [matchedCards, setMatchedCards] = useState([]);
  // array of cardId's that have been matched by the user
  const [gameStarted, setGameStarted] = useState(false);
  // boolean that signifies when a game has been started - user has entered game settings
  const [gameSettings, setGameSettings] = useState(null);

  const gameOver = matchedCards.length === pokemon.length * 2;

  function onClick(e) {
    
    const cardId = e.currentTarget.id;

    if (cardsFlipped.includes(cardId) || matchedCards.includes(cardId)|| cardsFlipped.length === 2) {return};
    
    setCardsFlipped(prev => [...prev, cardId]);
    setFlips(prev => prev + 1);

  }

  function onRestart () {
    setMatchedCards([]);
    setLowScore(prev => Math.min(prev, flips));
    setFlips(0);
    setPokemonInfo(prev => shuffleCards(prev));

  }

  async function handleStartGame(settings) {
    if (settings.randomMode) {
        setPokemon( await randomPokemonNameSelector(settings.pairCount))
      // creates random pokemon name array that can be used to populate cards

      } else {
        setPokemon(settings.selectedPokemon);
      // creates user-supplied pokemon name array to be used to populate cards

    }


    setGameStarted(true);
  }


  useEffect(() => {
    async function loadPokemon() {
      const cards = [];
      // React expects the effect callback to return either nothing or a cleanup function, not a Promise.
      // that's why you define and invoke a separate asynchronous function inside the effect

      for (const name of pokemon) {
        console.log("fetching:", name);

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
  }, [pokemon]);
  // added pokemon as a dependency, but not sure if i needed to or not

  useEffect(() => {
    if (cardsFlipped.length !== 2) {
      return
    } 

    const pokemonChosen = cardsFlipped.map(id => {
      return pokemonInfo.find(pokemon => pokemon.cardId === id);
    });

    if (pokemonChosen[0].id === pokemonChosen[1].id) {
      // add matched set to Matched Cards
      setMatchedCards(prev => [...prev, ...cardsFlipped])     
      // reset cards flipped
      setCardsFlipped([]);

    } else {
      const timer = setTimeout(() => {
        setCardsFlipped([]);
      }, 1000);

      return () => clearTimeout(timer);
    }



  }, [cardsFlipped, pokemonInfo]);


return (
    gameStarted ? (
        <div className="board">
            <div className="card-display">
                {pokemonInfo.map(pokemon => (
                    <Card
                        key={pokemon.cardId}
                        flipped={
                            cardsFlipped.includes(pokemon.cardId) ||
                            matchedCards.includes(pokemon.cardId)
                        }
                        name={pokemon.name}
                        cardId={pokemon.cardId}
                        pokemonId={pokemon.id}
                        type={pokemon.type}
                        url={pokemon.image}
                        ability={pokemon.ability}
                        onClick={onClick}
                    />
                ))}
            </div>

            {gameOver && (
                <VictoryModal
                    flips={flips}
                    lowScore={Math.min(lowScore, flips)}
                    onRestart={onRestart}
                />
            )}
        </div>
    ) : (
        <GameSetup onStartGame={handleStartGame}/>
    )
);
};
export default App
