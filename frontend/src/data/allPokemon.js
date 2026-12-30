export async function getAllPokemonNames() {
    const apiUrl = "https://pokeapi.co/api/v2/pokemon/?limit=1500&offset=0";
    let availablePokemonNames = [];

    const response = await fetch(apiUrl);
    const data = await response.json();

    for (const pokemon of data.results) {
        availablePokemonNames.push(pokemon.name);
    }

    return availablePokemonNames
}