import '../styles/GameSetup.css';
import { useEffect, useState } from 'react';
import { getPokemonInfo } from '../data/pokemon';
import { getAllPokemonNames } from '../data/allPokemon';

export function GameSetup ({ onStartGame }) {

    const [gameSettings, setGameSettings] = useState({
        pairCount: 4, 
        randomMode: true,
        selectedPokemon: []
        // selectedPokemon: Array[4].fill("")
    });

    const [imageInfo, setImageInfo] = useState({
        charizardUrl: null,
        blastoiseUrl: null
        // react will omit the src attributes for the images
        // tags when src value is null
    });

    const [pokemonNames, setPokemonNames] = useState(null);

    function handleSubmit(e) {
        e.preventDefault();

        console.log('form submitted')
        console.log(gameSettings);

        if(!gameSettings.randomMode) {           
            const wrongNames = [];

            for (const name of gameSettings.selectedPokemon) {
                if (!pokemonNames.includes(name.trim().toLowerCase())) {
                    wrongNames.push(name);
                }
            }

            if (wrongNames.length > 0) {
                alert(`Uh oh! The following names do not match any existing pokemon: (${wrongNames}). Check your spelling.`)
                return
            }
        }

        onStartGame(gameSettings);
    }

    function handlePokemonChange(index, value) {
        setGameSettings(prev => {
            const updatedPokemon = [...prev.selectedPokemon];

            updatedPokemon[index] = value;

            return {
                ...prev,
                selectedPokemon: updatedPokemon
            };
        })
    }

    function handlePairCountChange(e) {
        const newCount = Number(e.target.value);

        setGameSettings(prev => ({
            ...prev, 
            pairCount: newCount,
            selectedPokemon: Array.from(
                {length: newCount},
                (_, index) => prev.selectedPokemon[index] ?? ""
            )
        }));
    }

    useEffect(() => {
        async function loadPokemonUrls() {
            const charizardInfo = await getPokemonInfo('charizard');
            const blastoiseInfo = await getPokemonInfo('blastoise');

            setImageInfo(prev => ({
                ...prev,
                charizardUrl: charizardInfo.image,
                blastoiseUrl: blastoiseInfo.image
            }))
        }
        loadPokemonUrls();
    }, []);

    useEffect(() => {
        async function loadAllPokemonNames() {
            const names = await getAllPokemonNames();

            setPokemonNames(names);
        }
        loadAllPokemonNames();
    }, []);

    return (
        <div className='game-settings-container'>
            <div className='game-settings-header'>
                <img src={imageInfo.charizardUrl} alt="charizard-image" className='game-settings-image'/>
                <h2 className='game-settings-header-title'>Pokemon Memory Game</h2>
                <img src={imageInfo.blastoiseUrl} alt="blastoise-image" className='game-settings-image'/>
            </div>
            <form className='game-settings-form' onSubmit={handleSubmit}>
                <label htmlFor="pairs-select">Number of Pokemon Pairs</label>
                <select 
                name="pairs" 
                id="pairs-select"
                value={gameSettings.pairCount}
                onChange={handlePairCountChange}
                >
                    <option value="4">4 sets of Pokemon</option>
                    <option value="6">6 sets of Pokemon</option>
                    <option value="8">8 sets of Pokemon</option>
                </select>
                <div className='settings-random-options'>
                    <p>Would you like to choose your own Pokemon?</p>

                    <input 
                        type="radio" 
                        name="selection-mode" 
                        id="random" 
                        checked={gameSettings.randomMode === true}
                        onChange={() => {setGameSettings(prev => ({
                            ...prev,
                            randomMode: true
                        }))}}
                    />
                    <label htmlFor="random">Random Pokemon</label>

                    <input 
                        type="radio" 
                        name="selection-mode" 
                        id="choose"
                        checked={gameSettings.randomMode === false} 
                        onChange={() => setGameSettings(prev => ({
                            ...prev,
                            randomMode: false
                        }))}
                    />
                    <label htmlFor="choose">Choose my own Pokemon</label>

                </div>
                {!gameSettings.randomMode && (
                    <div className='pokemon-choices-container'>
                      {Array.from({ length: gameSettings.pairCount}, (_, index) => (
                        <div key={index}>
                            <label htmlFor={`pokemon-${index}`}>
                                Pokémon {index + 1}
                            </label>
                            <input 
                                type="text"
                                id={`pokemon-${index}`}
                                value={gameSettings.selectedPokemon[index] ?? ""}
                                onChange={e => handlePokemonChange(index, e.target.value)}
                                required
                            />
                        </div>
                      ))}  
                    </div>
                )}
                <button type='submit'>Start Game!</button>
            </form>
        </div>
    )
}

