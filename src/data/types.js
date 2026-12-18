export async function getAllPokemonTypes() {
    const apiUrl = 'https://pokeapi.co/api/v2/type?limit=100';
    let types = [];

    const response = await fetch(apiUrl);
    const data = await response.json();

    for (const type of data.results) {
        types.push(type.name);
    }

    return types
}