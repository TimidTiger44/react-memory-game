import {getAllPokemonNames} from '../data/allPokemon.js';


export async function randomPokemonNameSelector(numberOfNames) {
    const randomGameNames = [];
    const allPokemonNames = await getAllPokemonNames();

    while (randomGameNames.length < numberOfNames) {
        
        const randomPokemon = allPokemonNames[Math.floor(
            Math.random() * allPokemonNames.length
        )];

        if (!randomGameNames.includes(randomPokemon)) {
            randomGameNames.push(randomPokemon);

        }

    }

    return randomGameNames;

}