import '../styles/GameSetup.css';
import { useEffect, useState } from 'react';
import { getPokemonInfo } from '../data/pokemon';

export function GameSetup ({onStartGame, charizardUrl, blastoiseUrl}) {

    const [gameSettings, setGameSettings] = useState({
        pairCount: 4, 
        randomMode: true,
        selectedPokemon: []
    });

    const [imageInfo, setImageInfo] = useState({
        charizardUrl: "",
        blastoiseUrl: ""
    });

    function handleSubmit(e) {
        e.preventDefault();

        onStartGame(gameSettings);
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
                onChange={e => setGameSettings(prev => ({
                    ...prev,
                    pairCount: Number(e.target.value)
                }))}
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

